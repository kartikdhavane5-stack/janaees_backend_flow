import React, { useState } from 'react';
import { PageHeader, DataTable, DetailDrawer, FulfillmentTag } from '../../../components/SharedComponents';
import { Store, Truck, Anchor, Users, CheckCircle, Signature, Clock, MapPin } from 'lucide-react';

const dummyPickup = [
  { id: 'ORD-1001', customer: 'John Smith', position: 2, status: 'Waiting', arrival: 'Confirmed' },
  { id: 'ORD-1003', customer: 'Maria Johnson', position: 1, status: 'On The Way', arrival: 'Pending' },
];

const dummyDelivery = [
  { id: 'ORD-1002', customer: 'David Brown', window: '2pm - 4pm', driver: 'Mike R.', tracking: 'TRK-98765', contactless: 'Yes' },
];

const dummyMailboat = [
  { id: 'ORD-1004', customer: 'Sarah Wilson', island: 'Bimini', boat: 'Island Express', schedule: 'Fri 8:00 AM', cutoff: 'Fri 6:00 AM', dispatched: 'No' },
];

export default function FulfillmentManagement() {
  const [activeTab, setActiveTab] = useState('pickup');
  const [selectedOrder, setSelectedOrder] = useState<any>(null);

  const renderContent = () => {
    switch (activeTab) {
      case 'pickup':
        return (
          <div className="space-y-6">
            <div className="stats shadow w-full grid grid-cols-2 bg-white rounded-lg border">
              <div className="stat place-items-center">
                <div className="stat-title text-sm uppercase font-bold text-gray-500">Virtual Queue</div>
                <div className="stat-value text-primary flex items-center gap-2">
                  <Users size={28} /> {dummyPickup.length}
                </div>
                <div className="stat-desc">Customers waiting</div>
              </div>
              <div className="stat place-items-center">
                <div className="stat-title text-sm uppercase font-bold text-gray-500">Avg Wait Time</div>
                <div className="stat-value text-secondary flex items-center gap-2">
                  <Clock size={28} /> 12m
                </div>
                <div className="stat-desc">Estimated</div>
              </div>
            </div>
            
            <DataTable 
              columns={[
                { key: 'position', label: 'Queue Pos' },
                { key: 'customer', label: 'Customer' },
                { key: 'status', label: 'Status', render: (row: any) => (
                  <span className={`badge ${row.status === 'On The Way' ? 'badge-info' : 'badge-warning'}`}>{row.status}</span>
                )},
                { key: 'arrival', label: 'Arrival', render: (row: any) => (
                   <span className={`badge ${row.arrival === 'Confirmed' ? 'badge-success' : 'badge-ghost'}`}>{row.arrival}</span>
                )},
                { key: 'actions', label: 'Actions', render: (row: any) => (
                  <button className="btn btn-sm btn-outline" onClick={() => setSelectedOrder({ ...row, type: 'pickup' })}>Process</button>
                )}
              ]} 
              data={dummyPickup} 
              searchPlaceholder="Search pickup orders..." 
            />
          </div>
        );
      case 'delivery':
        return (
          <DataTable 
            columns={[
              { key: 'id', label: 'Order ID', render: (row: any) => (
                <div className="orderid-with-tag">
                  <span style={{ fontWeight: 700 }}>{row.id}</span>
                  <div className="tag-row">
                    <FulfillmentTag type="Delivery" />
                    {row.contactless === 'Yes' && <span className="fulfillment-tag">CONTACTLESS</span>}
                  </div>
                </div>
              )},
              { key: 'customer', label: 'Customer' },
              { key: 'window', label: 'Time Window' },
              { key: 'driver', label: 'Driver' },
              { key: 'tracking', label: 'Tracking #' },
              { key: 'contactless', label: 'Contactless', render: (row: any) => (
                <span className={`badge ${row.contactless === 'Yes' ? 'badge-success' : 'badge-ghost'}`}>{row.contactless}</span>
              )},
              { key: 'actions', label: 'Actions', render: (row: any) => (
                <button className="btn btn-sm btn-primary" onClick={() => setSelectedOrder({ ...row, type: 'delivery' })}>Details</button>
              )}
            ]} 
            data={dummyDelivery} 
            searchPlaceholder="Search delivery orders..." 
          />
        );
      case 'mailboat':
        return (
          <DataTable 
            columns={[
              { key: 'id', label: 'Order ID', render: (row: any) => (
                <div className="orderid-with-tag">
                  <span style={{ fontWeight: 700 }}>{row.id}</span>
                  <div className="tag-row">
                    <FulfillmentTag type="Mailboat Delivery" />
                  </div>
                </div>
              )},
              { key: 'customer', label: 'Customer' },
              { key: 'island', label: 'Island' },
              { key: 'boat', label: 'Boat Service' },
              { key: 'schedule', label: 'Schedule' },
              { key: 'cutoff', label: 'Cutoff Time' },
              { key: 'dispatched', label: 'Dispatched', render: (row: any) => (
                <span className={`badge ${row.dispatched === 'Yes' ? 'badge-success' : 'badge-warning'}`}>{row.dispatched}</span>
              )},
              { key: 'actions', label: 'Actions', render: (row: any) => (
                <button className="btn btn-sm btn-primary" onClick={() => setSelectedOrder({ ...row, type: 'mailboat' })}>Manifest</button>
              )}
            ]} 
            data={dummyMailboat} 
            searchPlaceholder="Search mailboat orders..." 
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="page-container">
      <PageHeader 
        title="Fulfillment Management" 
        subtitle="Manage pickups, deliveries, and mailboat shipments"
      />
      
      <div className="tabs tabs-boxed mb-6 bg-gray-100 p-1 rounded-lg inline-flex">
        <button 
          className={`tab tab-lg ${activeTab === 'pickup' ? 'tab-active bg-white shadow-sm' : ''}`}
          onClick={() => setActiveTab('pickup')}
        >
          <Store className="mr-2" size={18} /> In-Store Pickup
        </button>
        <button 
          className={`tab tab-lg ${activeTab === 'delivery' ? 'tab-active bg-white shadow-sm' : ''}`}
          onClick={() => setActiveTab('delivery')}
        >
          <Truck className="mr-2" size={18} /> Delivery
        </button>
        <button 
          className={`tab tab-lg ${activeTab === 'mailboat' ? 'tab-active bg-white shadow-sm' : ''}`}
          onClick={() => setActiveTab('mailboat')}
        >
          <Anchor className="mr-2" size={18} /> Mailboat
        </button>
      </div>

      <div className="card">
        {renderContent()}
      </div>

      <DetailDrawer 
        isOpen={!!selectedOrder} 
        onClose={() => setSelectedOrder(null)} 
        title="Fulfillment Details"
        subtitle={selectedOrder?.id}
      >
        {selectedOrder && selectedOrder.type === 'pickup' && (
          <div className="space-y-6">
            <div className="section-card">
              <div className="section-title-row">
                <span className="font-medium" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle size={18} /> Customer Arrival
                </span>
                <button className="btn btn-primary btn-sm">Confirm Arrival</button>
              </div>
              <div className="kv">
                <div className="kv-label">Queue Status</div>
                <div className="kv-value">{selectedOrder.status}</div>
              </div>
            </div>
            
            <div className="section-card">
              <div className="section-title-row">
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Signature size={18} /> Signature Capture
                </span>
                <button className="btn btn-outline btn-sm">Save Signature</button>
              </div>
              <div className="h-32 bg-white border-2 border-dashed border-gray-300 rounded flex items-center justify-center text-gray-400">
                Customer Signature Area
              </div>
            </div>
          </div>
        )}

        {selectedOrder && selectedOrder.type === 'delivery' && (
          <div className="space-y-6">
             <div className="section-card">
              <div className="section-title-row">
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Truck size={18} /> Delivery Status
                </span>
              </div>
              <div className="row">
                 <span>Driver Assigned</span>
                 <span className="kv-value">{selectedOrder.driver}</span>
              </div>
              <div className="row">
                 <span>Tracking Number</span>
                 <span className="font-mono bg-white px-2 py-1 rounded border">{selectedOrder.tracking}</span>
              </div>
             </div>
             
             <div className="row" style={{ border: 'none', padding: 0 }}>
               <span className="font-medium">Contactless Delivery</span>
               <label className="flex items-center cursor-pointer" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                 <input type="checkbox" className="toggle toggle-primary" defaultChecked={selectedOrder.contactless === 'Yes'} />
                 <span className="ml-2 text-sm">{selectedOrder.contactless === 'Yes' ? 'Enabled' : 'Disabled'}</span>
               </label>
             </div>
          </div>
        )}

        {selectedOrder && selectedOrder.type === 'mailboat' && (
          <div className="space-y-6">
             <div className="section-card">
              <div className="section-title-row">
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Anchor size={18} /> Shipment Details
                </span>
              </div>
              <div className="section-grid-2">
                <div className="kv"><div className="kv-label">Island</div><div className="kv-value">{selectedOrder.island}</div></div>
                <div className="kv"><div className="kv-label">Service</div><div className="kv-value">{selectedOrder.boat}</div></div>
                <div className="kv"><div className="kv-label">Departure</div><div className="kv-value">{selectedOrder.schedule}</div></div>
                <div className="kv"><div className="kv-label">Cutoff</div><div className="kv-value" style={{ color: '#DC2626' }}>{selectedOrder.cutoff}</div></div>
              </div>
             </div>
             
             <button className="btn btn-primary w-full flex items-center justify-center gap-2 mt-4">
                <CheckCircle size={18} /> Confirm Dispatch
             </button>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
