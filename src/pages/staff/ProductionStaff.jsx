import React, { useState } from 'react';
import { Factory, ClipboardCheck, AlertCircle, CheckCircle, Upload, Eye } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { KPICard, PageHeader, DataTable, StatusBadge, DetailDrawer } from '../../components/SharedComponents';
import { jobStatusData, dailyOutputStaff, productionStaffOrders } from '../../data/dummyData';

export default function ProductionStaffDashboard() {
    return (
        <>
            <PageHeader title="My production Dashboard" subtitle="Track your daily tasks and output" />

            <div className="kpi-grid">
                <KPICard title="Assigned Jobs" value="8" icon={Factory} color="blue" />
                <KPICard title="In Production" value="5" icon={Factory} color="purple" />
                <KPICard title="Pending QC" value="3" icon={ClipboardCheck} color="orange" />
                <KPICard title="Returned" value="1" icon={AlertCircle} color="red" />
                <KPICard title="Due Today" value="4" icon={CheckCircle} color="green" />
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Job Status</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <PieChart>
                            <Pie data={jobStatusData} cx="50%" cy="50%" innerRadius={50} outerRadius={70} dataKey="value" label>
                                {jobStatusData.map((entry, index) => <Cell key={index} fill={['#2563EB', '#16A34A', '#7C3AED', '#FF1F1F', '#F59E0B'][index % 5]} />)}
                            </Pie>
                            <Tooltip />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Daily Output</h3>
                    <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={dailyOutputStaff}>
                            <XAxis dataKey="day" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="output" fill="#7C3AED" radius={[6, 6, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Rework %</h3>
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <div style={{ fontSize: '3rem', fontWeight: 800, color: '#EF4444' }}>4.2%</div>
                        <p style={{ color: 'var(--text-secondary)' }}>Quality Score: 95.8%</p>
                    </div>
                </div>
            </div>
        </>
    );
}

export function ProductionStaffOrders() {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'type', label: 'Type' },
        { key: 'customization', label: 'Customization' },
        { key: 'start', label: 'Start' },
        { key: 'deadline', label: 'Deadline' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { label: 'Action', render: r => <button className="btn btn-secondary btn-sm" onClick={() => setSelectedOrder(r)}><Eye size={14} /> View</button> }
    ];

    return (
        <>
            <PageHeader title="My Assigned Orders" subtitle="Manage your active production tasks" />
            <DataTable columns={columns} data={productionStaffOrders} />

            <DetailDrawer isOpen={!!selectedOrder} onClose={() => setSelectedOrder(null)} title={`Production Detail: ${selectedOrder?.id}`}>
                {selectedOrder && (
                    <div>
                        <div className="card" style={{ marginBottom: 16 }}>
                            <div className="card-header"><h3 style={{ fontSize: '0.9rem' }}>Order Info</h3></div>
                            <div className="card-body">
                                <div className="detail-row"><span className="detail-label">Type</span><span className="detail-value">{selectedOrder.type}</span></div>
                                <div className="detail-row"><span className="detail-label">Deadline</span><span className="detail-value">{selectedOrder.deadline}</span></div>
                            </div>
                        </div>

                        <div className="card" style={{ marginBottom: 16 }}>
                            <div className="card-header"><h3 style={{ fontSize: '0.9rem' }}>Customization Info</h3></div>
                            <div className="card-body">
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{selectedOrder.customization}</p>
                            </div>
                        </div>

                        <div className="card" style={{ marginBottom: 16 }}>
                            <div className="card-header"><h3 style={{ fontSize: '0.9rem' }}>Design Preview</h3></div>
                            <div className="card-body" style={{ height: 150, background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, border: '1px dashed #E2E8F0' }}>
                                <span style={{ color: '#94A3B8' }}>Design Image Preview</span>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 24 }}>
                            <button className="btn btn-primary">Start Production</button>
                            <button className="btn btn-secondary">Pause</button>
                            <button className="btn btn-success">Mark Complete</button>
                        </div>
                    </div>
                )}
            </DetailDrawer>
        </>
    );
}

export function UploadProof() {
    return (
        <>
            <PageHeader title="Upload Proof" subtitle="Upload photos of completed work for QC review" />
            <div className="card">
                <div className="card-body">
                    <div className="form-group">
                        <label className="form-label">Select Order</label>
                        <select className="form-select"><option>ORD-2024-001</option><option>ORD-2024-008</option></select>
                    </div>
                    <div className="upload-zone">
                        <Upload size={32} />
                        <p>Click or drag images here to upload proof</p>
                        <p className="upload-hint">JPG, PNG up to 10MB</p>
                    </div>
                    <div className="form-group" style={{ marginTop: 16 }}>
                        <label className="form-label">Notes</label>
                        <textarea className="form-textarea" placeholder="Add any notes for QC..." />
                    </div>
                </div>
                <div className="card-footer">
                    <button className="btn btn-primary">Submit for QC</button>
                </div>
            </div>
        </>
    );
}

export function UpdateProductionStatus() {
    return (
        <>
            <PageHeader title="Update Production Status" subtitle="Manually update current job status" />
            <div className="card">
                <div className="card-body" style={{ maxWidth: 400 }}>
                    <div className="form-group">
                        <label className="form-label">Status</label>
                        <select className="form-select">
                            <option>Started</option>
                            <option>In Progress</option>
                            <option>Ready for QC</option>
                            <option>Correction</option>
                        </select>
                    </div>
                    <button className="btn btn-primary" style={{ width: '100%' }}>Submit Update</button>
                </div>
            </div>
        </>
    );
}
