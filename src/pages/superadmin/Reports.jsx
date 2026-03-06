import React from 'react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { PageHeader } from '../../components/SharedComponents';
import { weeklyThroughput, ordersByDepartment, refundTrends } from '../../data/dummyData';
import { Download, FileText, Calendar } from 'lucide-react';

export function OrderReports() {
    return (
        <>
            <PageHeader title="Order Reports" subtitle="Detailed analytics of order lifecycle and volumes" actions={
                <button className="btn btn-secondary"><Download size={16} /> Export CSV</button>
            } />
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Order Volume Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={weeklyThroughput}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="week" />
                            <YAxis />
                            <Tooltip />
                            <Area type="monotone" dataKey="orders" stroke="#4F46E5" fill="#EEF2FF" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                <div className="chart-card">
                    <h3>Completion Rate</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={weeklyThroughput}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="week" />
                            <YAxis />
                            <Tooltip />
                            <Bar dataKey="completed" fill="#22C55E" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    );
}

export function DepartmentReports() {
    return (
        <>
            <PageHeader title="Department Reports" subtitle="Efficiency and throughput by department" />
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Department Throughput</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={ordersByDepartment}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="completed" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="pending" fill="#94A3B8" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    );
}

export function RefundReports() {
    return (
        <>
            <PageHeader title="Refund Reports" subtitle="Financial analytics for refunds and returns" />
            <div className="charts-grid">
                <div className="chart-card">
                    <h3>Refund Value Trend</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={refundTrends}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line type="monotone" dataKey="amount" stroke="#EF4444" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    );
}
