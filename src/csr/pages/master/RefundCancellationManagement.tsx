import React, { useState } from 'react';
import { PageHeader, DataTable, DetailDrawer } from '../../../components/SharedComponents';
import { RefreshCcw, MessageSquare, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

const dummyRefunds = [
  { id: 'RF-2001', orderId: 'ORD-1005', customer: 'Alex Davis', reason: 'Size Issue', status: 'Awaiting Approval', amount: '$85.00' },
  { id: 'RF-2002', orderId: 'ORD-1008', customer: 'Emma Stone', reason: 'Defective', status: 'Approved', amount: '$120.00' },
];

export default function RefundCancellationManagement() {
  const [selectedRefund, setSelectedRefund] = useState<any>(null);
  const [notesOpen, setNotesOpen] = useState(false);

  const columns = [
    { key: 'id', label: 'Refund ID' },
    { key: 'orderId', label: 'Order ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'reason', label: 'Reason' },
    { key: 'amount', label: 'Amount' },
    { key: 'status', label: 'Status', render: (row: any) => (
      <span className={`badge ${
        row.status === 'Approved' ? 'badge-success' : 
        row.status === 'Rejected' ? 'badge-danger' : 'badge-warning'
      }`}>
        {row.status}
      </span>
    )},
    { key: 'actions', label: 'Actions', render: (row: any) => (
      <button className="btn btn-primary btn-sm" onClick={() => setSelectedRefund(row)}>Review</button>
    )}
  ];

  return (
    <div className="page-container">
      <PageHeader 
        title="Refund & Cancellation" 
        subtitle="Process refund requests and manage cancellations"
      />
      
      <div className="card">
        <DataTable columns={columns} data={dummyRefunds} searchPlaceholder="Search refund requests..." />
      </div>

      <DetailDrawer 
        isOpen={!!selectedRefund} 
        onClose={() => setSelectedRefund(null)} 
        title="Refund Request"
        subtitle={selectedRefund ? selectedRefund.orderId : undefined}
      >
        {selectedRefund && (
          <div className="space-y-6">
            <div className="section-card">
              <div className="section-title-row">
                <span className="font-semibold">Request Details</span>
              </div>
              <div className="section-grid-2">
                <div className="kv"><div className="kv-label">Order ID</div><div className="kv-value">{selectedRefund.orderId}</div></div>
                <div className="kv"><div className="kv-label">Customer</div><div className="kv-value">{selectedRefund.customer}</div></div>
                <div className="kv"><div className="kv-label">Amount</div><div className="kv-value">{selectedRefund.amount}</div></div>
                <div className="kv"><div className="kv-label">Reason</div><div className="kv-value">{selectedRefund.reason}</div></div>
              </div>
            </div>

            <div className="section-card" style={{ background: '#FFFBEB', borderColor: '#FDE68A' }}>
              <div className="flex items-center gap-2 text-yellow-800 text-sm">
                <AlertTriangle size={18} />
                <span>Refund requires manager approval before processing.</span>
              </div>
            </div>

            <div className="form-control">
              <label className="label">
                <span className="label-text flex items-center gap-2"><MessageSquare size={16} /> Internal Notes</span>
              </label>
              <textarea className="textarea textarea-bordered h-24" placeholder="Add notes for the finance team..."></textarea>
            </div>

            <div className="flex gap-2 pt-4 border-t">
               <button 
                 className="btn btn-success flex-1 text-white" 
                 disabled={selectedRefund.status !== 'Approved'}
               >
                 <CheckCircle size={18} className="mr-2" /> Process Refund
               </button>
               <button className="btn btn-outline btn-error flex-1">
                 <XCircle size={18} className="mr-2" /> Reject
               </button>
            </div>
            
            {selectedRefund.status !== 'Approved' && (
               <div className="text-center text-xs text-gray-500 mt-2">
                 * 'Process Refund' is disabled until status is 'Approved'
               </div>
            )}
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
