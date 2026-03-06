import React, { useState } from 'react';
import { CheckSquare, Package, Truck, MapPin } from 'lucide-react';
import { PageHeader, DataTable, StatusBadge, ConfirmModal } from '../../components/SharedComponents';
import { packPullData, allOrders, trackingUpdates } from '../../data/dummyData';

// ============ PACK & PULL ============
export function PackPull() {
    const columns = [
        { key: 'orderId', label: 'Order #' },
        { key: 'sku', label: 'SKU' },
        { key: 'product', label: 'Product' },
        { key: 'size', label: 'Size' },
        { key: 'qtyRequired', label: 'Required' },
        { key: 'qtyPicked', label: 'Picked' },
        { label: 'Status', render: r => r.confirmed ? <span className="badge badge-dispatched">✓ Confirmed</span> : <span className="badge badge-pending">Pending</span> },
        { label: 'Action', render: r => !r.confirmed ? <button className="btn btn-primary btn-sm">Confirm Pick</button> : null },
    ];
    return (
        <>
            <PageHeader title="Pack & Pull" subtitle="Order packing and item pulling station" />
            <DataTable columns={columns} data={packPullData} />
        </>
    );
}

// ============ QC APPROVAL ============
export function QCApproval() {
    const [modal, setModal] = useState(false);
    const qcOrders = allOrders.filter(o => o.status === 'QC');
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        {
            label: 'QC Result', render: () => (
                <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-success btn-sm" onClick={() => setModal(true)}>✓ Approve</button>
                    <button className="btn btn-danger btn-sm">✗ Reject</button>
                </div>
            )
        },
    ];
    return (
        <>
            <PageHeader title="Warehouse QC Approval" subtitle="Quality control verification before packaging" />
            <DataTable columns={columns} data={qcOrders} />
            <ConfirmModal isOpen={modal} onClose={() => setModal(false)} onConfirm={() => setModal(false)} title="Approve QC" message="Confirm QC approval? Order will move to packaging stage." />
        </>
    );
}

// ============ PACKAGING CONFIRMATION ============
export function PackagingConfirmation() {
    const packedOrders = allOrders.filter(o => o.status === 'Packed');
    return (
        <>
            <PageHeader title="Packaging Confirmation" subtitle="Verify packaging completion before dispatch" />
            <div className="card" style={{ marginBottom: 20 }}>
                <div className="card-body">
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: 16 }}>Packaging Checklist — {packedOrders[0]?.id || 'ORD-2024-005'}</h3>
                    {['Items verified against order', 'Packing slip inserted', 'Shipping label attached', 'Box properly sealed', 'Fragile items protected'].map((item, i) => (
                        <div key={i} className="checkbox-group" style={{ padding: '10px 0', borderBottom: '1px solid var(--border-light)' }}>
                            <input type="checkbox" id={`check-${i}`} defaultChecked={i < 3} />
                            <label htmlFor={`check-${i}`}>{item}</label>
                        </div>
                    ))}
                    <div style={{ marginTop: 16, display: 'flex', gap: 8 }}>
                        <button className="btn btn-success">Confirm Packaging ✓</button>
                    </div>
                </div>
            </div>
            <DataTable columns={[
                { key: 'id', label: 'Order #' },
                { key: 'customer', label: 'Customer' },
                { key: 'type', label: 'Type' },
                { key: 'items', label: 'Items' },
                { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
            ]} data={packedOrders} />
        </>
    );
}

// ============ DISPATCH APPROVAL ============
export function DispatchApproval() {
    const [modal, setModal] = useState(false);
    const readyOrders = allOrders.filter(o => ['Packed', 'Dispatched'].includes(o.status));
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'priority', label: 'Priority', render: r => r.priority === 'Rush' ? <span className="badge badge-rush">🔥 Rush</span> : <span className="badge badge-pending">Normal</span> },
        { label: 'Action', render: r => r.status === 'Packed' ? <button className="btn btn-primary btn-sm" onClick={() => setModal(true)}>Approve Dispatch</button> : <span style={{ color: 'var(--status-dispatched)', fontWeight: 500 }}>✓ Dispatched</span> },
    ];
    return (
        <>
            <PageHeader title="Dispatch Approval" subtitle="Approve orders for dispatch and shipping" />
            <DataTable columns={columns} data={readyOrders} />
            <ConfirmModal isOpen={modal} onClose={() => setModal(false)} onConfirm={() => setModal(false)} title="Approve Dispatch" message="Approve this order for dispatch? A tracking number will be generated." />
        </>
    );
}

// ============ TRACKING UPDATES ============
export function TrackingUpdates() {
    const columns = [
        { key: 'orderId', label: 'Order #' },
        { key: 'carrier', label: 'Carrier' },
        { key: 'trackingNo', label: 'Tracking #' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'lastUpdate', label: 'Last Update' },
        { key: 'eta', label: 'ETA' },
        { label: 'Actions', render: () => <button className="btn btn-secondary btn-sm"><MapPin size={14} /> Track</button> },
    ];
    return (
        <>
            <PageHeader title="Tracking Updates" subtitle="Shipment tracking and delivery status" />
            <DataTable columns={columns} data={trackingUpdates} />
        </>
    );
}
