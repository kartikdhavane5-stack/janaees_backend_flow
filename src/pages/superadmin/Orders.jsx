import React, { useState } from 'react';
import { Download, Filter, Plus, Eye, MoreHorizontal } from 'lucide-react';
import { PageHeader, DataTable, StatusBadge, PriorityBadge, AgingTimer, ConfirmModal, DetailDrawer, Tabs } from '../../components/SharedComponents';
import { allOrders, refundRequests } from '../../data/dummyData';

// ============ ALL ORDERS ============
export function AllOrders() {
    const [drawer, setDrawer] = useState(null);
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'department', label: 'Department' },
        { key: 'items', label: 'Items' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'priority', label: 'Priority', render: r => <PriorityBadge priority={r.priority} /> },
        { key: 'aging', label: 'Aging', render: r => <AgingTimer time={r.aging} level={r.priority === 'Rush' ? 'danger' : r.aging.startsWith('0') ? 'normal' : 'warning'} /> },
        { key: 'amount', label: 'Amount', render: r => `$${r.amount.toLocaleString()}` },
        {
            label: 'Actions', render: r => (
                <div style={{ display: 'flex', gap: 4 }}>
                    <button className="btn-icon" style={{ width: 28, height: 28 }} onClick={(e) => { e.stopPropagation(); setDrawer(r); }}><Eye size={14} /></button>
                    <button className="btn-icon" style={{ width: 28, height: 28 }}><MoreHorizontal size={14} /></button>
                </div>
            )
        },
    ];

    return (
        <>
            <PageHeader title="All Orders" subtitle="Master order table with complete lifecycle view" actions={
                <button className="btn btn-primary"><Plus size={16} /> New Order</button>
            } />
            <DataTable columns={columns} data={allOrders} onRowClick={r => setDrawer(r)} searchPlaceholder="Search orders..." />
            <DetailDrawer isOpen={!!drawer} onClose={() => setDrawer(null)} title={`Order ${drawer?.id}`}>
                {drawer && (
                    <div>
                        <div style={{ marginBottom: 20 }}>
                            <StatusBadge status={drawer.status} /> <PriorityBadge priority={drawer.priority} />
                        </div>
                        {[['Customer', drawer.customer], ['Type', drawer.type], ['Department', drawer.department], ['Items', drawer.items], ['Assigned To', drawer.assignedTo], ['Created', drawer.created], ['Deadline', drawer.deadline], ['Amount', `$${drawer.amount}`]].map(([l, v], i) => (
                            <div className="detail-row" key={i}><span className="detail-label">{l}</span><span className="detail-value">{v}</span></div>
                        ))}
                    </div>
                )}
            </DetailDrawer>
        </>
    );
}

// ============ ASSIGNED ORDERS ============
export function AssignedOrders() {
    const assigned = allOrders.filter(o => o.status !== 'Pending' && o.assignedTo !== 'Unassigned');
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'assignedTo', label: 'Assigned To' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'priority', label: 'Priority', render: r => <PriorityBadge priority={r.priority} /> },
        { key: 'deadline', label: 'Deadline' },
    ];
    return (
        <>
            <PageHeader title="Assigned Orders" subtitle="All orders currently assigned to teams" />
            <DataTable columns={columns} data={assigned} searchPlaceholder="Search assigned orders..." />
        </>
    );
}

// ============ ORDER ASSIGNMENT ============
export function OrderAssignment() {
    const [modal, setModal] = useState(false);
    const pending = allOrders.filter(o => o.status === 'Pending');
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'department', label: 'Department' },
        { key: 'priority', label: 'Priority', render: r => <PriorityBadge priority={r.priority} /> },
        { key: 'deadline', label: 'Deadline' },
        { label: 'Assign', render: () => <button className="btn btn-primary btn-sm" onClick={() => setModal(true)}>Assign →</button> },
    ];
    return (
        <>
            <PageHeader title="Order Assignment" subtitle="Assign pending orders to production teams" />
            <DataTable columns={columns} data={pending} searchPlaceholder="Search pending orders..." />
            <ConfirmModal isOpen={modal} onClose={() => setModal(false)} onConfirm={() => setModal(false)} title="Assign Order" message="Assign this order to Team A? The team will be notified immediately." />
        </>
    );
}

// ============ CANCELLATION APPROVAL ============
export function CancellationApproval() {
    const [modal, setModal] = useState(false);
    const orders = allOrders.filter(o => ['Cancelled'].includes(o.status));
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'amount', label: 'Amount', render: r => `$${r.amount}` },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        {
            label: 'Actions', render: () => (
                <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-primary btn-sm" onClick={() => setModal(true)}>Approve</button>
                    <button className="btn btn-secondary btn-sm">Reject</button>
                </div>
            )
        },
    ];
    return (
        <>
            <PageHeader title="Cancellation Approval" subtitle="Review and approve order cancellation requests" />
            <DataTable columns={columns} data={orders} />
            <ConfirmModal isOpen={modal} onClose={() => setModal(false)} onConfirm={() => setModal(false)} title="Approve Cancellation" message="Are you sure you want to approve this cancellation? This action cannot be undone." />
        </>
    );
}

// ============ REFUND APPROVAL ============
export function RefundApproval() {
    const [modal, setModal] = useState(false);
    const columns = [
        { key: 'id', label: 'Refund #' },
        { key: 'orderId', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'amount', label: 'Amount', render: r => `$${r.amount}` },
        { key: 'reason', label: 'Reason' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        {
            label: 'Actions', render: r => r.status === 'Pending' ? (
                <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-primary btn-sm" onClick={() => setModal(true)}>Approve</button>
                    <button className="btn btn-secondary btn-sm">Reject</button>
                </div>
            ) : <span style={{ color: 'var(--text-tertiary)', fontSize: '0.82rem' }}>Processed</span>
        },
    ];
    return (
        <>
            <PageHeader title="Refund Approval" subtitle="Review and approve customer refund requests" />
            <DataTable columns={columns} data={refundRequests} />
            <ConfirmModal isOpen={modal} onClose={() => setModal(false)} onConfirm={() => setModal(false)} title="Approve Refund" message="Approve this refund of $2,500? The amount will be processed within 3-5 business days." />
        </>
    );
}

// ============ REFUND INITIATION ============
export function RefundInitiation() {
    return (
        <>
            <PageHeader title="Refund Initiation" subtitle="Initiate new refund requests" actions={
                <button className="btn btn-primary"><Plus size={16} /> New Refund</button>
            } />
            <div className="card">
                <div className="card-body">
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
                        <div className="form-group">
                            <label className="form-label">Order Number</label>
                            <input className="form-input" placeholder="Enter order number..." />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Customer</label>
                            <input className="form-input" placeholder="Customer name" disabled value="Auto-populated" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Refund Amount</label>
                            <input className="form-input" type="number" placeholder="0.00" />
                        </div>
                        <div className="form-group">
                            <label className="form-label">Reason</label>
                            <select className="form-select">
                                <option>Select reason...</option>
                                <option>Quality Issue</option>
                                <option>Wrong Size</option>
                                <option>Damaged in Transit</option>
                                <option>Order Cancelled</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div className="form-group" style={{ gridColumn: 'span 2' }}>
                            <label className="form-label">Notes</label>
                            <textarea className="form-textarea" placeholder="Additional details about the refund..." />
                        </div>
                    </div>
                </div>
                <div className="card-footer">
                    <button className="btn btn-secondary">Cancel</button>
                    <button className="btn btn-primary">Submit Refund Request</button>
                </div>
            </div>
        </>
    );
}
