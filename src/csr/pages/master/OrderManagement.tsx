import React, { useState } from 'react';
import { PageHeader, DataTable, DetailDrawer, FulfillmentTag, StatusBadge } from '../../../components/SharedComponents';
import { Eye, Edit, MessageSquare, RefreshCcw } from 'lucide-react';

const dummyOrders = [
  { id: 'ORD-1001', customer: 'John Smith', type: 'Standard', payment: 'Paid', status: 'Packed', qc: 'Passed', fulfillment: 'Pickup', assigned: 'CSR-01' },
  { id: 'ORD-1002', customer: 'Maria Johnson', type: 'Embroidery', payment: '50% Paid', status: 'Customization', qc: 'Pending', fulfillment: 'Delivery', assigned: 'CSR-02' },
  { id: 'ORD-1003', customer: 'David Brown', type: 'TBYB', payment: '10% Deposit', status: 'Assigned', qc: 'Pending', fulfillment: 'Pickup', assigned: 'CSR-03' },
  { id: 'ORD-1004', customer: 'Sarah Wilson', type: 'Manufacturing', payment: '50% Paid', status: 'In Production', qc: 'Pending', fulfillment: 'Mailboat', assigned: 'CSR-01' },
  { id: 'ORD-1005', customer: 'Alex Davis', type: 'Standard', payment: 'Paid', status: 'QC Failed', qc: 'Failed', fulfillment: 'Delivery', assigned: 'CSR-02' },
];

export default function OrderManagement() {
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [isEdit, setIsEdit] = useState(false);

  const columns = [
    { key: 'id', label: 'Order ID', render: (row: any) => (
      <div className="orderid-with-tag">
        <span style={{ fontWeight: 700 }}>{row.id}</span>
        <FulfillmentTag type={row.fulfillment} />
      </div>
    ) },
    { key: 'customer', label: 'Customer Name' },
    { key: 'type', label: 'Order Type' },
    { key: 'payment', label: 'Payment Status', render: (row: any) => (
      <span className={`badge ${row.payment === 'Paid' ? 'badge-success' : row.payment.includes('Paid') ? 'badge-warning' : 'badge-danger'}`}>
        {row.payment}
      </span>
    )},
    { key: 'status', label: 'Order Status', render: (row: any) => (
      <span className={`badge ${row.status === 'QC Failed' ? 'badge-danger' : 'badge-primary'}`}>
        {row.status}
      </span>
    )},
    { key: 'qc', label: 'QC Status', render: (row: any) => (
      <span className={`badge ${row.qc === 'Passed' ? 'badge-success' : row.qc === 'Failed' ? 'badge-danger' : 'badge-secondary'}`}>
        {row.qc}
      </span>
    )},
    { key: 'fulfillment', label: 'Fulfillment', render: (row: any) => <FulfillmentTag type={row.fulfillment} /> },
    { key: 'assigned', label: 'Assigned To' },
    { key: 'actions', label: 'Actions', render: (row: any) => (
      <div className="flex gap-2">
        <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedOrder(row); setIsEdit(false); }} title="View">
          <Eye size={16} />
        </button>
        <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedOrder(row); setIsEdit(true); }} title="Edit">
          <Edit size={16} />
        </button>
        <button className="btn btn-ghost btn-sm" title="Notes">
          <MessageSquare size={16} />
        </button>
        <button className="btn btn-ghost btn-sm text-red-500" title="Refund">
          <RefreshCcw size={16} />
        </button>
      </div>
    )}
  ];

  return (
    <div className="page-container">
      <PageHeader 
        title="Order Management" 
        subtitle="Master view of all orders and their lifecycle"
        actions={<button className="btn btn-primary">Create Order</button>}
      />
      
      <div className="card">
        <DataTable 
          columns={columns} 
          data={dummyOrders} 
          searchPlaceholder="Search orders..." 
        />
      </div>

      <DetailDrawer 
        isOpen={!!selectedOrder} 
        onClose={() => setSelectedOrder(null)} 
        title={isEdit ? `Edit Order ${selectedOrder?.id}` : `Order Details ${selectedOrder?.id}`}
      >
        {selectedOrder && (
          <div className="space-y-4">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ fontWeight: 800, fontSize: '1rem', color: 'var(--text-primary)' }}>
                {selectedOrder.id}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <StatusBadge status={selectedOrder.status} />
                <FulfillmentTag type={selectedOrder.fulfillment} size="md" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Customer Name</label>
                <input className="form-input" defaultValue={selectedOrder.customer} readOnly={!isEdit} />
              </div>
              <div className="form-group">
                <label className="form-label">Order Type</label>
                <input className="form-input" defaultValue={selectedOrder.type} readOnly={!isEdit} />
              </div>
              <div className="form-group">
                <label className="form-label">Payment Status</label>
                <select className="form-select" defaultValue={selectedOrder.payment} disabled={!isEdit}>
                  <option>Paid</option>
                  <option>50% Paid</option>
                  <option>Pending</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Order Status</label>
                <select className="form-select" defaultValue={selectedOrder.status} disabled={!isEdit}>
                  <option>Pending</option>
                  <option>Assigned</option>
                  <option>Customization</option>
                  <option>Quality Check</option>
                  <option>Packed</option>
                  <option>Dispatched</option>
                  <option>Delivered</option>
                  <option>QC Failed</option>
                </select>
              </div>
            </div>
            {isEdit && (
              <div className="flex justify-end gap-2 mt-4">
                <button className="btn btn-secondary" onClick={() => setSelectedOrder(null)}>Cancel</button>
                <button className="btn btn-primary">Save Changes</button>
              </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
