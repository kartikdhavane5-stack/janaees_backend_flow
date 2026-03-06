import React, { useState } from 'react';
import { PageHeader, DataTable, DetailDrawer } from '../../../components/SharedComponents';
import { CheckCircle, Upload, Palette, Image as ImageIcon } from 'lucide-react';

const dummyEmbroidery = [
  { id: 'ORD-1002', design: 'School Logo', digitized: 'Yes', sampleRun: '1 Approved', qc: 'Pending', threadColor: 'Navy Blue #000080', status: 'In Progress' },
];

export default function EmbroideryManagement() {
  const [selectedEmbroidery, setSelectedEmbroidery] = useState<any>(null);

  const columns = [
    { key: 'id', label: 'Order ID' },
    { key: 'design', label: 'Design Name' },
    { key: 'digitized', label: 'Digitized' },
    { key: 'sampleRun', label: 'Sample Run' },
    { key: 'threadColor', label: 'Thread Color' },
    { key: 'qc', label: 'QC Status' },
    { key: 'actions', label: 'Actions', render: (row: any) => (
      <button className="btn btn-primary btn-sm" onClick={() => setSelectedEmbroidery(row)}>Manage</button>
    )}
  ];

  return (
    <div className="page-container">
      <PageHeader 
        title="Embroidery Management" 
        subtitle="Manage embroidery designs, digitization, and sample runs"
      />
      
      <div className="card">
        <DataTable columns={columns} data={dummyEmbroidery} searchPlaceholder="Search embroidery orders..." />
      </div>

      <DetailDrawer 
        isOpen={!!selectedEmbroidery} 
        onClose={() => setSelectedEmbroidery(null)} 
        title="Embroidery Details"
        subtitle={selectedEmbroidery?.id}
      >
        {selectedEmbroidery && (
          <div className="space-y-6">
            <div className="section-card">
              <div className="section-title-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <ImageIcon size={18} /> <span>Digitization Status</span>
                </div>
                <button className="btn btn-outline btn-sm"><Upload size={14} /> Upload File</button>
              </div>
              <div className="kv">
                <div className="kv-label">Status</div>
                <div className="kv-value">{selectedEmbroidery.digitized}</div>
              </div>
            </div>

            <div className="section-card">
              <div className="section-title-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <CheckCircle size={18} /> <span>Sample Run Tracker</span>
                </div>
              </div>
              <div>
                <div className="row">
                  <span>Run 1</span>
                  <span className="pill pill-success">Approved</span>
                </div>
                <div className="row">
                  <span>Run 2</span>
                  <span className="pill pill-ghost">Not Started</span>
                </div>
              </div>
            </div>

            <div className="section-card">
              <div className="section-title-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700 }}>
                  <Palette size={18} /> <span>Thread Specifications</span>
                </div>
              </div>
              <div className="section-grid-2">
                <div className="kv">
                  <div className="kv-label">Primary Color</div>
                  <div className="kv-value">{selectedEmbroidery.threadColor}</div>
                </div>
                <div className="kv">
                  <div className="kv-label">Backing</div>
                  <div className="kv-value">Standard Cutaway</div>
                </div>
              </div>
            </div>

            <div className="row" style={{ border: 'none', padding: 0 }}>
              <span style={{ fontWeight: 700 }}>Customer Approval</span>
              <label className="flex items-center cursor-pointer" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <input type="checkbox" className="toggle toggle-primary" defaultChecked />
                <span className="ml-2 text-sm">Approved</span>
              </label>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}
