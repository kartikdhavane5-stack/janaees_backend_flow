import React, { useState } from 'react';
import { PageHeader, DataTable, DetailDrawer } from '../../../components/SharedComponents';
import { Ruler, Scissors, Box, ClipboardCheck, Activity } from 'lucide-react';

const dummyManufacturing = [
  { id: 'ORD-1004', status: 'In Production', assignedTailor: 'Michael T.', qc: 'Pending', fitting: 'Not Started' },
];

export default function ManufacturingManagement() {
  const [selectedManufacturing, setSelectedManufacturing] = useState<any>(null);

  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'status', label: 'Status', render: (row: any) => <span className="badge badge-warning">{row.status}</span> },
    { key: 'assignedTailor', label: 'Assigned Tailor' },
    { key: 'qc', label: 'QC Approval' },
    { key: 'fitting', label: 'Final Fitting' },
    { key: 'actions', label: 'Actions', render: (row: any) => (
      <button className="btn btn-primary btn-sm" onClick={() => setSelectedManufacturing(row)}>Track</button>
    )}
  ];

  const steps = ['Pattern', 'Cutting', 'Stitching', 'Finishing', 'QC'];
  const currentStep = 2; // Stitching

  return (
    <div className="page-container">
      <PageHeader 
        title="Manufacturing Management" 
        subtitle="Track production, measurements, and materials"
      />
      
      <div className="card">
        <DataTable columns={columns} data={dummyManufacturing} searchPlaceholder="Search manufacturing orders..." />
      </div>

      <DetailDrawer 
        isOpen={!!selectedManufacturing} 
        onClose={() => setSelectedManufacturing(null)} 
        title="Production Details"
        subtitle={selectedManufacturing?.id}
      >
        {selectedManufacturing && (
          <div className="space-y-6">
            <div className="section-card">
              <div className="section-title-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Ruler size={18} /> <span>Measurement Sheet</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex justify-between border-b pb-1"><span>Chest</span> <span className="font-bold">42"</span></div>
                <div className="flex justify-between border-b pb-1"><span>Waist</span> <span className="font-bold">34"</span></div>
                <div className="flex justify-between border-b pb-1"><span>Sleeve</span> <span className="font-bold">25"</span></div>
                <div className="flex justify-between border-b pb-1"><span>Shoulder</span> <span className="font-bold">18"</span></div>
              </div>
            </div>

            <div className="section-card">
              <div className="section-title-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Activity size={18} /> <span>Production Progress</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-4">
                {steps.map((step, idx) => (
                  <div key={idx} className="flex flex-col items-center flex-1 relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold z-10 
                      ${idx <= currentStep ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                      {idx + 1}
                    </div>
                    <span className="text-xs mt-1 text-center font-medium">{step}</span>
                    {idx < steps.length - 1 && (
                      <div className={`absolute top-4 left-1/2 w-full h-1 -z-0 
                        ${idx < currentStep ? 'bg-indigo-600' : 'bg-gray-200'}`} />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="section-card">
              <div className="section-title-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Box size={18} /> <span>Material Requests</span>
                </div>
              </div>
              <div className="space-y-2">
                <div className="row">
                  <span>Cotton Fabric (Blue)</span>
                  <span className="pill pill-success">Available</span>
                </div>
                <div className="row">
                  <span>Buttons (Gold)</span>
                  <span className="pill pill-warning">Requested</span>
                </div>
              </div>
            </div>

            <div className="row" style={{ border: 'none', padding: 0 }}>
              <span className="font-medium" style={{ display: 'flex', alignItems: 'center', gap: 8 }}><ClipboardCheck size={18} /> QC Approval</span>
              <label className="flex items-center cursor-pointer" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <input type="checkbox" className="toggle toggle-success" />
                <span className="ml-2 text-sm">Approve</span>
              </label>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
