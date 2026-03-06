import React, { useMemo, useState } from 'react';
import { Users, Activity, CheckCircle, ClipboardCheck, IdCard } from 'lucide-react';
import { PageHeader, DataTable, DetailDrawer } from '../../components/SharedComponents';
import { orders } from '../data/mockData';

export default function CSRQueue() {
  const [selected, setSelected] = useState<any | null>(null);
  const queue = useMemo(() => {
    // Simulate a queue from orders with statuses not delivered
    return orders
      .filter(o => ['New', 'Assigned', 'Pending'].includes(o.status))
      .map((o, i) => ({
        position: i + 1,
        id: o.id,
        customerName: o.customerName,
        type: o.type,
        onTheWay: Math.random() > 0.5 ? 'Yes' : 'No',
        arrived: Math.random() > 0.5 ? 'Yes' : 'No',
        status: o.status
      }));
  }, []);
  const waitingCount = queue.filter(q => q.arrived === 'No').length;
  const loadLevel = waitingCount > 6 ? 'High' : waitingCount > 3 ? 'Medium' : 'Low';

  const columns = [
    { key: 'position', label: 'Queue Position' },
    { key: 'id', label: 'Order ID' },
    { key: 'customerName', label: 'Customer Name' },
    { key: 'type', label: 'Order Type' },
    { key: 'onTheWay', label: 'On The Way', render: (row: any) => (
      row.onTheWay === 'Yes'
        ? <span className="badge" style={{ background: '#DCFCE7', color: '#166534' }}>Yes</span>
        : <span className="badge" style={{ background: '#E2E8F0', color: '#334155' }}>No</span>
    ) },
    { key: 'arrived', label: 'Arrived', render: (row: any) => (
      row.arrived === 'Yes'
        ? <span className="badge" style={{ background: '#DBEAFE', color: '#1D4ED8' }}>Yes</span>
        : <span className="badge" style={{ background: '#E2E8F0', color: '#334155' }}>No</span>
    ) },
    { key: 'actions', label: 'Actions', render: (_: any, row: any) => (
      <div className="queue-actions">
        <button className="btn btn-primary btn-sm" onClick={() => setSelected(row)}>Confirm Ready</button>
        <button className="btn btn-secondary btn-sm" onClick={() => setSelected(row)}>Mark Picked Up</button>
        <div className="queue-actions-row">
          <button className="btn btn-ghost btn-sm" onClick={() => setSelected(row)}><CheckCircle size={14} /> Signature</button>
          <button className="btn btn-ghost btn-sm" onClick={() => setSelected(row)}><IdCard size={14} /> Gov ID</button>
        </div>
      </div>
    ) }
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Virtual Queue"
        subtitle="Live queue management for pickups"
      />
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="card-body" style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="badge" style={{ background: '#EEF2FF', color: '#4F46E5' }}>
            <Users size={16} /> Customers Waiting: {waitingCount}
          </div>
          <div className="badge" style={{ background: loadLevel === 'High' ? '#FEE2E2' : loadLevel === 'Medium' ? '#FEF3C7' : '#DCFCE7', color: loadLevel === 'High' ? '#EF4444' : loadLevel === 'Medium' ? '#F59E0B' : '#16A34A' }}>
            <Activity size={16} /> Queue Load: {loadLevel}
          </div>
        </div>
      </div>
      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <div className="queue-table">
            <DataTable
              columns={columns}
              data={queue}
              searchPlaceholder="Search queue..."
              showFilters={false}
            />
          </div>
        </div>
      </div>
      <DetailDrawer isOpen={!!selected} onClose={() => setSelected(null)} title={selected ? `Order ${selected.id}` : 'Order Detail'}>
        {selected && (
          <div style={{ display: 'grid', gap: 8 }}>
            <div className="detail-row"><span className="detail-label">Customer</span><span className="detail-value">{selected.customerName}</span></div>
            <div className="detail-row"><span className="detail-label">Order Type</span><span className="detail-value">{selected.type}</span></div>
            <div className="detail-row"><span className="detail-label">On The Way</span><span className="detail-value">{selected.onTheWay}</span></div>
            <div className="detail-row"><span className="detail-label">Arrived</span><span className="detail-value">{selected.arrived}</span></div>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button className="btn btn-secondary btn-sm">Confirm Ready</button>
              <button className="btn btn-primary btn-sm">Mark Picked Up</button>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
