import React from 'react';
import { ShoppingCart, Activity, ClipboardCheck, Truck, RotateCcw, Zap } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { KPICard, PageHeader } from '../../components/SharedComponents';
import { departmentPerformance, dailyOrders, rushBreakdown } from '../../data/dummyData';

export default function AdminDashboard() {
    return (
        <>
            <PageHeader title="Operations Dashboard" subtitle="Daily operations and department throughput" />

            <div className="kpi-grid">
                <KPICard title="Department KPIs" value="92%" icon={Activity} color="blue" change="+2.4% vs target" changeType="positive" />
                <KPICard title="Order Throughput" value="184" icon={ShoppingCart} color="indigo" change="+12" changeType="positive" />
                <KPICard title="QC Delays" value="8" icon={ClipboardCheck} color="orange" change="+3" changeType="negative" />
                <KPICard title="Dispatch Volume" value="42" icon={Truck} color="green" change="-5" changeType="negative" />
            </div>

            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Department Performance</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <BarChart data={departmentPerformance}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="efficiency" fill="#2563EB" radius={[8, 8, 0, 0]} />
                            <Bar dataKey="quality" fill="#16A34A" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Daily Orders (Line)</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <LineChart data={dailyOrders}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="day" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="orders" stroke="#2563EB" strokeWidth={2} />
                            <Line type="monotone" dataKey="completed" stroke="#16A34A" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <h3>Rush Breakdown (Pie)</h3>
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie data={rushBreakdown} cx="50%" cy="50%" innerRadius={60} outerRadius={80} dataKey="value" label>
                                {rushBreakdown.map((entry, index) => <Cell key={index} fill={['#FF1F1F', '#2563EB', '#16A34A', '#7C3AED', '#F59E0B'][index % 5]} />)}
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
