import React from 'react';
import { Package, ClipboardCheck, Truck, AlertTriangle, Zap, ShoppingCart } from 'lucide-react';
import { PieChart, Pie, Cell, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { KPICard, PageHeader, AgingTimer, DataTable, StatusBadge } from '../../components/SharedComponents';
import { warehouseStatus, dailyOrders, processingTimeTrend, rushVsNormal, allOrders } from '../../data/dummyData';

export default function WarehouseManagerDashboard() {
    return (
        <>
            <PageHeader title="Warehouse Logistics" subtitle="Packing, QC, and dispatch management" />

            <div className="kpi-grid">
                <KPICard title="Assigned Orders" value="64" icon={ShoppingCart} color="indigo" />
                <KPICard title="Awaiting Pack" value="32" icon={Package} color="orange" />
                <KPICard title="Pending QC" value="12" icon={ClipboardCheck} color="blue" />
                <KPICard title="Ready Dispatch" value="24" icon={Truck} color="green" />
                <KPICard title="Delayed" value="6" icon={AlertTriangle} color="red" />
                <KPICard title="Rush" value="15" icon={Zap} color="red" />
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Order Status Donut</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie data={warehouseStatus} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value" label>
                                {warehouseStatus.map((entry, index) => <Cell key={index} fill={['#FFC100', '#FF3333', '#D10000', '#DDA300', '#313237'][index % 5]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Daily Throughput</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={dailyOrders}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="completed" fill="#D10000" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Processing Time Trend</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <LineChart data={processingTimeTrend}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="week" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="avgHours" stroke="#FFC100" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Rush vs Normal Pie</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie data={rushVsNormal} cx="50%" cy="50%" outerRadius={80} dataKey="value" label>
                                {rushVsNormal.map((entry, index) => <Cell key={index} fill={['#D10000', '#FFC100'][index % 2]} />)}
                            </Pie>
                            <Tooltip />
                            <Legend />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    );
}

export function WarehouseOrdersScreen() {
    const columns = [
        { key: 'id', label: 'Order #' },
        { key: 'customer', label: 'Customer' },
        { key: 'status', label: 'Status', render: r => <StatusBadge status={r.status} /> },
        { key: 'priority', label: 'Priority' },
        { key: 'aging', label: 'Aging', render: r => <AgingTimer time={r.aging} /> },
        { label: 'Actions', render: () => <button className="btn btn-secondary btn-sm">View</button> }
    ];
    return (
        <>
            <PageHeader title="Warehouse Orders" subtitle="Monitor packing and dispatch progress" />
            <DataTable columns={columns} data={allOrders} />
        </>
    );
}
