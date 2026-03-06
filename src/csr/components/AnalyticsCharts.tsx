import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { monthlyOrdersRefunds, orderTypeDistribution } from '../data/mockData';

const tooltipStyle: React.CSSProperties = {
  backgroundColor: '#FFFFFF',
  borderRadius: 8,
  border: '1px solid #E6E8EC',
  boxShadow: '0 8px 18px rgba(0,0,0,0.08)',
  padding: 12,
};

const OrdersRefundsTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload || !payload.length) return null;
  const orders = payload.find((p: any) => p.dataKey === 'orders')?.value ?? 0;
  const refunds = payload.find((p: any) => p.dataKey === 'refunds')?.value ?? 0;
  const pct = orders ? Math.round((refunds / orders) * 100) : 0;
  return (
    <div style={tooltipStyle}>
      <div style={{ fontWeight: 700, marginBottom: 6 }}>{label}</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'auto auto', gap: 8 }}>
        <div>Orders</div><div style={{ fontWeight: 600 }}>{orders}</div>
        <div style={{ color: '#EF4444' }}>Refunds</div><div style={{ fontWeight: 600 }}>{refunds}</div>
        <div style={{ color: '#6B7280' }}>Refund %</div><div style={{ fontWeight: 600 }}>{pct}%</div>
      </div>
    </div>
  );
};

export default function AnalyticsCharts() {
  return (
    <div className="charts-grid">
      <div className="chart-card overflow-hidden flex flex-col">
        <h3>Monthly Order Summary</h3>
        <div className="h-[320px] overflow-x-auto md:overflow-visible flex-1">
          <div className="min-w-full md:min-w-0 h-full" style={{ background: '#FFFFFF', borderRadius: 16, padding: 16 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyOrdersRefunds} margin={{ top: 12, right: 16, left: 8, bottom: 8 }} barCategoryGap="20%" barGap={2}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF2F7" />
                <XAxis dataKey="name" fontSize={12} tick={{ fill: '#718096' }} />
                <YAxis fontSize={12} tick={{ fill: '#718096' }} />
                <Tooltip content={<OrdersRefundsTooltip />} wrapperStyle={{ pointerEvents: 'none' }} />
                <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: 8 }} iconType="circle" />
                <Bar dataKey="orders" fill="#2563EB" name="Total Orders" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={600} />
                <Bar dataKey="refunds" fill="#FF1F1F" name="Refund Orders" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={600} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="chart-card overflow-hidden flex flex-col">
        <h3>Order Type Distribution</h3>
        <div className="h-[320px] overflow-x-auto md:overflow-visible flex-1">
          <div className="min-w-full md:min-w-0 h-full" style={{ background: '#FFFFFF', borderRadius: 16, padding: 16 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={orderTypeDistribution} margin={{ top: 12, right: 16, left: 8, bottom: 8 }} barCategoryGap="20%" barGap={2}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDF2F7" />
                <XAxis dataKey="name" fontSize={12} tick={{ fill: '#718096' }} />
                <YAxis fontSize={12} tick={{ fill: '#718096' }} />
                <Tooltip contentStyle={tooltipStyle} wrapperStyle={{ pointerEvents: 'none' }} />
                <Legend verticalAlign="top" align="right" wrapperStyle={{ paddingBottom: 8 }} iconType="circle" />
                <Bar dataKey="Direct" stackId="a" fill="#2563EB" name="Direct" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={600} />
                <Bar dataKey="TBB" stackId="a" fill="#16A34A" name="Try Before Buy" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={600} />
                <Bar dataKey="Custom" stackId="a" fill="#FF1F1F" name="Customized" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={600} />
                <Bar dataKey="Bulk" stackId="a" fill="#7C3AED" name="Bulk" radius={[6, 6, 0, 0]} isAnimationActive animationDuration={600} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
