import React from 'react';
import { Factory, ClipboardCheck, Users, TrendingUp, AlertCircle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { KPICard, PageHeader, DataTable, StatusBadge, ConfirmModal } from '../../components/SharedComponents';
import { productionProgress, outputPerDay, reworkPercentage, manufacturingOrders } from '../../data/dummyData';

export default function ManufacturingManagerDashboard() {
    return (
        <>
            <PageHeader title="Manufacturing Overview" subtitle="Department performance and resource allocation" />

            <div className="kpi-grid">
                <KPICard title="Assigned Orders" value="125" icon={Factory} color="blue" />
                <KPICard title="In Production" value="84" icon={TrendingUp} color="purple" />
                <KPICard title="Pending QC" value="12" icon={ClipboardCheck} color="orange" />
                <KPICard title="Fitting Required" value="6" icon={Users} color="green" />
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Production Progress</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={productionProgress}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="completed" fill="#D10000" stackId="a" radius={[8,8,0,0]} />
                            <Bar dataKey="inProgress" fill="#FFC100" stackId="a" radius={[8,8,0,0]} />
                            <Bar dataKey="pending" fill="#FF3333" stackId="a" radius={[8,8,0,0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Output per Day</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <LineChart data={outputPerDay}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="output" stroke="#D10000" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Rework %</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={reworkPercentage}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Area type="monotone" dataKey="rework" stroke="#FF3333" fill="#FFE5E5" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    );
}

export function ManufacturingOrdersScreen() {
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'type', label: 'Type' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'deadline', label: 'Deadline' },
        { label: 'Actions', render: () => <button className="btn btn-secondary btn-sm">View</button> }
    ];
    return (
        <>
            <PageHeader title="Manufacturing Orders" subtitle="Manage department-specific production queue" />
            <DataTable columns={columns} data={manufacturingOrders} />
        </>
    );
}

export function MeasurementConfirmation() {
    return (
        <>
            <PageHeader title="Measurement Confirmation" subtitle="Verify dimensions before starting production" />
            <div className="card">
                <div className="card-body">
                    <p style={{ color: 'var(--text-secondary)' }}>Pending measurement verifications will appear here.</p>
                </div>
            </div>
        </>
    );
}
