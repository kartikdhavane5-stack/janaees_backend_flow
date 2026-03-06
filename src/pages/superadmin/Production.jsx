import React, { useState } from 'react';
import { Filter, Eye, MoreHorizontal } from 'lucide-react';
import { PageHeader, DataTable, StatusBadge, PriorityBadge, AgingTimer, DetailDrawer } from '../../components/SharedComponents';
import { manufacturingOrders, embroideryOrders, customOrders, allOrders } from '../../data/dummyData';

function ProductionTable({ data, title, subtitle }) {
    const [drawer, setDrawer] = useState(null);
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'items', label: 'Items' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'priority', label: 'Priority', render: r => <PriorityBadge priority={r.priority} /> },
        { key: 'assignedTo', label: 'Team' },
        { key: 'aging', label: 'Aging', render: r => <AgingTimer time={r.aging} level={r.priority === 'Rush' ? 'danger' : 'normal'} /> },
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
            <PageHeader title={title} subtitle={subtitle} />
            <DataTable columns={columns} data={data} onRowClick={r => setDrawer(r)} />
            <DetailDrawer isOpen={!!drawer} onClose={() => setDrawer(null)} title={`Production Detail: ${drawer?.id}`}>
                {drawer && (
                    <div>
                        <div style={{ marginBottom: 20 }}><StatusBadge status={drawer.status} /> <PriorityBadge priority={drawer.priority} /></div>
                        {[['Customer', drawer.customer], ['Type', drawer.type], ['Department', drawer.department], ['Items', drawer.items], ['Team', drawer.assignedTo], ['Created', drawer.created], ['Deadline', drawer.deadline]].map(([l, v], i) => (
                            <div className="detail-row" key={i}><span className="detail-label">{l}</span><span className="detail-value">{v}</span></div>
                        ))}
                        <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
                            <button className="btn btn-primary btn-sm">Start QC</button>
                            <button className="btn btn-secondary btn-sm">Reassign</button>
                        </div>
                    </div>
                )}
            </DetailDrawer>
        </>
    );
}

export function ManufacturingOrders() {
    return <ProductionTable data={manufacturingOrders} title="Manufacturing Orders" subtitle="All manufacturing department orders" />;
}

export function EmbroideryOrders() {
    return <ProductionTable data={embroideryOrders} title="Embroidery Orders" subtitle="All embroidery department orders" />;
}

export function CustomOrders() {
    return <ProductionTable data={customOrders} title="Custom Orders" subtitle="Special custom order requests" />;
}

export function QCReview() {
    const qcOrders = allOrders.filter(o => ['QC', 'QC Failed'].includes(o.status));
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'department', label: 'Department' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'priority', label: 'Priority', render: r => <PriorityBadge priority={r.priority} /> },
        {
            label: 'Actions', render: () => (
                <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-primary btn-sm">Pass QC</button>
                    <button className="btn btn-secondary btn-sm">Fail QC</button>
                </div>
            )
        },
    ];

    return (
        <>
            <PageHeader title="QC Review" subtitle="Quality control review queue" />
            <DataTable columns={columns} data={qcOrders} />
        </>
    );
}
