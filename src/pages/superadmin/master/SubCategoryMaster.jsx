import React, { useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function SubCategoryMaster() {
  const [data] = useState([
    { id: 'SUB-001', name: 'Blazers', category: 'Uniforms', gender: 'Unisex', seasonal: 'Winter Wonderland', status: 'Active' },
    { id: 'SUB-002', name: 'Skirts', category: 'Uniforms', gender: 'Female', seasonal: 'Standard', status: 'Active' },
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
    { key: 'name', label: 'Sub Category Name', render: (row) => <span className="font-medium text-gray-900">{row.name}</span> },
    { key: 'status', label: 'Status', render: (row) => <StatusBadge status={row.status} /> },
  ];

  const renderModalContent = (record, mode) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="form-section col-span-2">
        <div className="form-section-title">Basic Information</div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mh-label">Sub Category Name *</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.name} disabled={mode === 'view'} />
          </div>
          <div>
            <label className="mh-label">Category</label>
            <select className="w-full mh-input" defaultValue={record?.category || 'Uniforms'} disabled={mode === 'view'}>
              <option>Uniforms</option>
              <option>Sports</option>
              <option>Accessories</option>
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
      title="Sub Category Master"
      breadcrumbs="Master / Sub Categories"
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
