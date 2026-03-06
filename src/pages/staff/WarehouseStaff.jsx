import React, { useState } from 'react';
import { Package, ClipboardCheck, AlertCircle, CheckCircle, Zap, Eye } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { KPICard, PageHeader, DataTable, StatusBadge, DetailDrawer } from '../../components/SharedComponents';
import { taskDistribution, completedToday, qcReturnTrend, warehouseStaffOrders, packPullData } from '../../data/dummyData';

export default function WarehouseStaffDashboard() {
    return (
        <>
            <PageHeader title="My Warehouse Dashboard" subtitle="Manage your daily packing and warehouse tasks" />

            <div className="kpi-grid">
                <KPICard title="Assigned Orders" value="12" icon={Package} color="blue" />
                <KPICard title="In Packing" value="5" icon={Package} color="purple" />
                <KPICard title="QC Returned" value="2" icon={AlertCircle} color="red" />
                <KPICard title="Packaging Pending" value="8" icon={ClipboardCheck} color="orange" />
                <KPICard title="Rush Orders" value="4" icon={Zap} color="red" />
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Task Distribution</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={taskDistribution} cx="50%" cy="50%" innerRadius={50} outerRadius={70} dataKey="value" label>
                                {taskDistribution.map((entry, index) => <Cell key={index} fill={['#2563EB', '#16A34A', '#7C3AED', '#FF1F1F', '#F59E0B'][index % 5]} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Completed Today (Hourly)</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={completedToday}>
                            <XAxis dataKey="hour" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="completed" fill="#2563EB" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>QC Return Trend</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={qcReturnTrend}>
                            <XAxis dataKey="week" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="returns" fill="#F59E0B" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    );
}

export function WarehouseStaffOrders() {
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'type', label: 'Type' },
        { key: 'items', label: 'Items' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'priority', label: 'Priority', render: r => r.priority === 'Rush' ? <span className="badge badge-rush">Rush</span> : <span>Normal</span> },
        { key: 'time', label: 'Elapsed Time' },
        { label: 'Action', render: () => <button className="btn btn-secondary btn-sm">Start Task</button> }
    ];

    return (
        <>
            <PageHeader title="Assigned Warehouse Tasks" subtitle="Active orders awaiting warehouse action" />
            <DataTable columns={columns} data={warehouseStaffOrders} />
        </>
    );
}

export function PackPullStaff() {
    const [items, setItems] = useState(packPullData);
    const togglePick = (id) => {
        setItems(items.map(item => item.id === id ? { ...item, confirmed: !item.confirmed, qtyPicked: item.confirmed ? 0 : item.qtyRequired } : item));
    };

    return (
        <>
            <PageHeader title="Pack & Pull Execution" subtitle="Piking list for current order" />
            <div className="card" style={{ marginBottom: 16 }}>
                <div className="card-header">
                    <h3 style={{ fontSize: '0.95rem' }}>Current Order: ORD-2024-005</h3>
                    <button className="btn btn-primary btn-sm">Complete Task</button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table className="data-table">
                        <thead>
                            <tr>
                                <th>SKU</th>
                                <th>Product</th>
                                <th>Size</th>
                                <th>Required</th>
                                <th>Picked</th>
                                <th>Confirm</th>
                            </tr>
                        </thead>
                        <tbody>
                            {items.map(item => (
                                <tr key={item.id}>
                                    <td>{item.sku}</td>
                                    <td>{item.product}</td>
                                    <td>{item.size}</td>
                                    <td>{item.qtyRequired}</td>
                                    <td>{item.qtyPicked}</td>
                                    <td>
                                        <button className={`btn btn-sm ${item.confirmed ? 'btn-primary' : 'btn-secondary'}`} onClick={() => togglePick(item.id)}>
                                            {item.confirmed ? '✓ Confirmed' : 'Pick Item'}
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="card-footer">
                    <button className="btn btn-secondary">Save Progress</button>
                    <button className="btn btn-primary">Complete Picking</button>
                </div>
            </div>
        </>
    );
}

export function UpdateWarehouseStatus() {
    return (
        <>
            <PageHeader title="Update Order Status" subtitle="Mark order progress in warehouse" />
            <div className="card" style={{ maxWidth: 400 }}>
                <div className="card-body">
                    <div className="form-group">
                        <label className="form-label">Order Number</label>
                        <input className="form-input" placeholder="Scan barcode or enter ID" />
                    </div>
                    <div className="form-group">
                        <label className="form-label">Status</label>
                        <select className="form-select">
                            <option>In Packing</option>
                            <option>Ready for QC</option>
                            <option>Packaging In Progress</option>
                            <option>Packaging Completed</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label className="form-label">Notes</label>
                        <textarea className="form-textarea" placeholder="Add any warehouse notes..." />
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }}>Update Status</button>
                </div>
            </div>
        </>
    );
}

export function PackagingConfirmationStaff() {
    return (
        <>
            <PageHeader title="Packaging Confirmation" subtitle="Final verification checklist" />
            <div className="card" style={{ maxWidth: 600 }}>
                <div className="card-body">
                    <h3 style={{ fontSize: '0.95rem', marginBottom: 16 }}>Checklist for ORD-2024-005</h3>
                    <div className="checkbox-group" style={{ padding: '8px 0' }}><input type="checkbox" id="c1" /><label htmlFor="c1">Items Verified</label></div>
                    <div className="checkbox-group" style={{ padding: '8px 0' }}><input type="checkbox" id="c2" /><label htmlFor="c2">Slip Inserted</label></div>
                    <div className="checkbox-group" style={{ padding: '8px 0' }}><input type="checkbox" id="c3" /><label htmlFor="c3">Label Attached</label></div>
                    <div className="checkbox-group" style={{ padding: '8px 0' }}><input type="checkbox" id="c4" /><label htmlFor="c4">Box Sealed</label></div>

                    <div style={{ marginTop: 16 }}>
                        <label className="form-label">Upload Packaging Photo (Optional)</label>
                        <div className="upload-zone" style={{ padding: '20px' }}>
                            <Package size={24} />
                            <p style={{ fontSize: '0.8rem' }}>Click to upload photo</p>
                        </div>
                    </div>
                </div>
                <div className="card-footer">
                    <button className="btn btn-primary">Confirm Packaging</button>
                </div>
            </div>
        </>
    );
}
