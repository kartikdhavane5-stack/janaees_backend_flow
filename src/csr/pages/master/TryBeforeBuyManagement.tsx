import React, { useState } from 'react';
import { PageHeader, DataTable, DetailDrawer } from '../../../components/SharedComponents';
import { Calendar, Ruler, CheckCircle, Truck } from 'lucide-react';

const dummyTBYB = [
  { id: 'ORD-1003', customer: 'David Brown', appointment: '2026-02-25 15:00', alteration: 'Waist +2cm', qc: 'Approved', status: 'Pending Dispatch' },
];

export default function TryBeforeBuyManagement() {
  const [selectedTBYB, setSelectedTBYB] = useState<any>(null);

  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'customer', label: 'Customer' },
    { key: 'appointment', label: 'Appointment' },
    { key: 'alteration', label: 'Alterations' },
    { key: 'qc', label: 'QC Status', render: (row: any) => <span className="badge badge-success">{row.qc}</span> },
    { key: 'actions', label: 'Actions', render: (row: any) => (
      <button className="btn btn-primary btn-sm" onClick={() => setSelectedTBYB(row)}>Manage</button>
    )}
  ];

  return (
    <div className="page-container">
      <PageHeader 
        title="Try Before You Buy" 
        subtitle="Manage appointments, fittings, and alterations"
      />
      
      <div className="card">
        <DataTable columns={columns} data={dummyTBYB} searchPlaceholder="Search TBYB orders..." />
      </div>

      <DetailDrawer 
        isOpen={!!selectedTBYB} 
        onClose={() => setSelectedTBYB(null)} 
        title="TBYB Session"
        subtitle={selectedTBYB?.id}
      >
        {selectedTBYB && (
          <div className="space-y-6">
            <div className="section-card">
              <div className="section-title-row">
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Calendar size={18} /> Appointment Details
                </span>
              </div>
              <div className="row">
                <span>Date & Time</span>
                <span className="kv-value">{selectedTBYB.appointment}</span>
              </div>
            </div>

            <div className="section-card">
              <div className="section-title-row">
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Ruler size={18} /> Alteration Form
                </span>
              </div>
              <div className="space-y-2">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text">Measurement Notes</span>
                  </label>
                  <textarea className="textarea textarea-bordered h-24 w-full" defaultValue={selectedTBYB.alteration}></textarea>
                </div>
              </div>
            </div>

            <div className="row" style={{ border: 'none', padding: 0 }}>
              <span className="font-medium" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <CheckCircle size={18} /> Final Fitting Approval
              </span>
              <button className="btn btn-success btn-sm text-white">Approve Fitting</button>
            </div>

            <div className="flex justify-end pt-4 border-t">
              <button className="btn btn-primary w-full flex items-center justify-center gap-2">
                <Truck size={18} /> Dispatch to Customer
              </button>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
