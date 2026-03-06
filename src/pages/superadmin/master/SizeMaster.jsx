import React, { useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function SizeMaster() {
  const [data] = useState([
    { id: 'SZ-001', name: '2', type: 'Numeric', status: 'Active' },
    { id: 'SZ-002', name: '4', type: 'Numeric', status: 'Active' },
    { id: 'SZ-003', name: '6', type: 'Numeric', status: 'Active' },
    { id: 'SZ-004', name: '8', type: 'Numeric', status: 'Active' },
    { id: 'SZ-005', name: '10', type: 'Numeric', status: 'Active' },
    { id: 'SZ-006', name: '12', type: 'Numeric', status: 'Active' },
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
    { key: 'name', label: 'Size Label', render: (row) => <span className="font-medium text-gray-900">{row.name}</span> },
    { key: 'type', label: 'Size Type' },
    { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  ];

  const renderModalContent = (record, mode) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="form-section col-span-2">
        <div className="form-section-title">Basic Information</div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mh-label">Size Name *</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.name} disabled={mode === 'view'} />
          </div>
          <div>
            <label className="mh-label">Size Type</label>
            <select className="w-full mh-input" defaultValue={record?.type} disabled={mode === 'view'}>
              <option>Numeric</option>
            </select>
          </div>
          <div>
            <label className="mh-label">Status</label>
            <select className="w-full mh-input" defaultValue={record?.status || 'Active'} disabled={mode === 'view'}>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <MasterLayout
      title="Size Master"
      breadcrumbs="Master / Sizes"
      columns={columns}
      data={data}
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
    />
  );
}
