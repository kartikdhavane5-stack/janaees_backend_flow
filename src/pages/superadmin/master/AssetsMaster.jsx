import React, { useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function AssetsMaster() {
  const [data] = useState([
    { id: 'AST-001', name: 'School Logo', type: 'Logo', digitized: 'Yes', products: '5 Products', status: 'Active' },
    { id: 'AST-002', name: 'Mascot Tiger', type: 'Mascot', digitized: 'Pending', products: '2 Products', status: 'Active' },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [activeRecord, setActiveRecord] = useState(null);
  const [modalMode, setModalMode] = useState('add');

  const handleAdd = (mode, record) => {
    setModalMode(mode);
    setActiveRecord(record || {});
    setModalOpen(true);
  };

  const handleSave = () => {
    // Simulate save
    setModalOpen(false);
  };

  const columns = [
    { key: 'name', label: 'Asset Name', render: (row) => <span className="font-medium text-gray-900">{row.name}</span> },
    { key: 'type', label: 'Asset Category' },
    { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  ];

  const renderModalContent = (record, mode) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="form-section col-span-2">
        <div className="form-section-title">Asset Details</div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mh-label">Asset Name *</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.name} disabled={mode === 'view'} />
          </div>
          <div>
            <label className="mh-label">Asset Category</label>
            <select className="w-full mh-input" defaultValue={record?.type} disabled={mode === 'view'}>
              <option>Logo</option>
              <option>Mascot</option>
              <option>Pattern</option>
            </select>
          </div>
        </div>
      </div>
      <div className="form-section col-span-2">
        <div className="form-section-title">Upload Photo</div>
        <div>
          <label className="mh-label">Preview Image</label>
          <div className="mh-image-upload" style={{ minHeight: 220 }}>
            <span>No Preview</span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <MasterLayout
      title="Janaees Assets Master"
      breadcrumbs="Master / Assets"
      columns={columns}
      data={data}
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
      showSelect={false}
    />
  );
}
