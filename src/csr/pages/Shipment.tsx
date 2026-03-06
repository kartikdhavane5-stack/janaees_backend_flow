import React from 'react';
import { Truck } from 'lucide-react';
import { PageHeader, DataTable } from '../../components/SharedComponents';
import { orders } from '../data/mockData';

export default function CSRShipment() {
  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'trackingId', label: 'Tracking ID', render: (row: any) => `TRK-${row.id.slice(-4)}` },
    { key: 'courier', label: 'Courier Name', render: () => 'DHL' },
    { key: 'status', label: 'Delivery Status', render: (row: any) => <span className={`badge ${row.status === 'Delivered' ? 'badge-dispatched' : 'badge-pending'}`}>{row.status}</span> },
    { key: 'timeline', label: 'Timeline', render: () => 'Picked → Shipped → Delivered' },
  ];

  const data = orders.filter(o => ['Pending', 'Shipped', 'Delivered'].includes(o.status));

  return (
    <div className="page-container">
      <PageHeader
        title="Shipment"
        subtitle="Shipment tracking and delivery status"
        actions={
          <button className="btn btn-primary">
            <Truck size={18} />
            Create Shipment
          </button>
        }
      />
      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={columns}
            data={data}
            searchPlaceholder="Search by Order or Tracking ID..."
            showFilters={false}
          />
        </div>
      </div>
    </div>
  );
}
