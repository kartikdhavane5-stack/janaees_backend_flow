import React, { useMemo, useState } from 'react';
import { Truck, Image as ImageIcon, Signature } from 'lucide-react';
import { PageHeader, DataTable, DetailDrawer } from '../../components/SharedComponents';
import { orders } from '../data/mockData';

export default function CSRDelivery() {
  const [tab, setTab] = useState<'active'|'pod'>('active');
  const [selected, setSelected] = useState<any | null>(null);
  const [orderIdQuery, setOrderIdQuery] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('');

  const activeDeliveries = useMemo(() => {
    return orders
      .filter(o => ['Pending','Shipped'].includes(o.status))
      .map(o => ({
        id: o.id,
        customerName: o.customerName,
        address: '123 Bay St, Nassau',
        type: Math.random() > 0.5 ? 'Contactless' : 'Signature Required',
        window: '10:00–14:00',
        driver: ['Ahmed','Rashid','Karen'][Math.floor(Math.random()*3)],
        status: o.status,
        date: o.date
      }));
  }, []);

  const podCards = useMemo(() => {
    return orders
      .filter(o => o.status === 'Delivered')
      .map(o => ({
        id: o.id,
        photo: 'https://via.placeholder.com/280x140?text=Delivery+Photo',
        signature: Math.random() > 0.5 ? 'Signature Captured' : null,
        timestamp: `${o.date} 14:${Math.floor(Math.random()*60).toString().padStart(2,'0')}`,
        date: o.date,
        driver: ['Ahmed','Rashid','Karen'][Math.floor(Math.random()*3)],
        status: 'Delivered'
      }));
  }, []);

  const activeFiltered = useMemo(() => {
    return activeDeliveries.filter(d =>
      d.id.toLowerCase().includes(orderIdQuery.toLowerCase()) &&
      (dateFilter ? d.date === dateFilter : true)
    );
  }, [activeDeliveries, orderIdQuery, dateFilter]);

  const podFiltered = useMemo(() => {
    return podCards.filter(c =>
      c.id.toLowerCase().includes(orderIdQuery.toLowerCase()) &&
      (dateFilter ? c.date === dateFilter : true)
    );
  }, [podCards, orderIdQuery, dateFilter]);

  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'customerName', label: 'Customer Name' },
    { key: 'address', label: 'Delivery Address', render: (row: any) => <span>📍 {row.address}</span> },
    { key: 'type', label: 'Delivery Type' },
    { key: 'window', label: 'Delivery Window' },
    { key: 'driver', label: 'Driver Assigned' },
    { key: 'status', label: 'Status', render: (row: any) => <span className={`badge ${row.status === 'Shipped' ? 'badge-assigned' : 'badge-pending'}`}>{row.status}</span> },
    { key: 'action', label: 'Action', render: (row: any) => <button className="btn btn-ghost btn-sm" onClick={() => setSelected(row)}>View</button> },
  ];

  return (
    <div className="page-container">
      <PageHeader
        title="Delivery Management"
        subtitle="Track active deliveries and verify proof of delivery"
      />
      <div className="card" style={{ marginBottom: 12 }}>
        <div className="card-header" style={{ display: 'flex', gap: 8 }}>
          <button className={`btn btn-sm ${tab === 'active' ? 'btn-primary' : ''}`} onClick={() => setTab('active')}>Active Deliveries</button>
          <button className={`btn btn-sm ${tab === 'pod' ? 'btn-primary' : ''}`} onClick={() => setTab('pod')}>Proof of Delivery</button>
        </div>
        <div style={{ padding: '8px 12px', display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'nowrap', justifyContent: 'space-between', overflowX: 'auto' }}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'nowrap', flex: 1, minWidth: 0 }}>
            <div className="search-input" style={{ width: 220, flex: '0 0 220px' }}>
              <input
                placeholder="Filter by Order ID..."
                value={orderIdQuery}
                onChange={e => setOrderIdQuery(e.target.value)}
                style={{ width: '100%' }}
              />
            </div>
            <input
              className="form-input"
              type="date"
              value={dateFilter}
              onChange={e => setDateFilter(e.target.value)}
              style={{ width: 160, flex: '0 0 auto' }}
            />
          </div>
          <div style={{ flex: '0 0 auto' }}>
            {(orderIdQuery || dateFilter) && (
              <button className="btn btn-ghost btn-sm" onClick={() => { setOrderIdQuery(''); setDateFilter(''); }}>
                Clear
              </button>
            )}
          </div>
        </div>
        {tab === 'active' ? (
          <div className="card-body" style={{ padding: 0 }}>
            <DataTable
              columns={columns}
              data={activeFiltered}
              searchPlaceholder="Search deliveries..."
              showFilters={false}
            />
          </div>
        ) : (
          <div className="card-body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12 }}>
            {podFiltered.map(card => (
              <div key={card.id} style={{ border: '1px solid #E2E8F0', borderRadius: 12, overflow: 'hidden', background: '#FFFFFF' }}>
                <img src={card.photo} alt="Proof" style={{ width: '100%', height: 140, objectFit: 'cover' }} />
                <div style={{ padding: 10, display: 'grid', gap: 6 }}>
                  <div style={{ fontWeight: 700 }}>{card.id}</div>
                  <div style={{ fontSize: 12, color: '#64748B' }}>Timestamp • {card.timestamp}</div>
                  <div style={{ fontSize: 12, color: '#64748B' }}>Driver • {card.driver}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="badge" style={{ background: '#22C55E', color: '#fff' }}>{card.status}</span>
                    {card.signature ? <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}><Signature size={14} /> Signature</span> : <span style={{ color: '#EF4444' }}>No Signature</span>}
                  </div>
                </div>
              </div>
            ))}
            {podFiltered.length === 0 && <div style={{ color: '#64748B' }}>No deliveries to show.</div>}
          </div>
        )}
      </div>
      <DetailDrawer isOpen={!!selected} onClose={() => setSelected(null)} title={selected ? `Delivery ${selected.id}` : 'Delivery Detail'}>
        {selected && (
          <div style={{ display: 'grid', gap: 8 }}>
            <div className="detail-row"><span className="detail-label">Customer</span><span className="detail-value">{selected.customerName}</span></div>
            <div className="detail-row"><span className="detail-label">Address</span><span className="detail-value">{selected.address}</span></div>
            <div className="detail-row"><span className="detail-label">Window</span><span className="detail-value">{selected.window}</span></div>
            <div className="detail-row"><span className="detail-label">Driver</span><span className="detail-value">{selected.driver}</span></div>
            <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
              <button className="btn btn-secondary btn-sm">Reassign Driver</button>
              <button className="btn btn-primary btn-sm">Mark Delivered</button>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
