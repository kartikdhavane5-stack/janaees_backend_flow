import React, { useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function AssetCategoryMaster() {
  const [data] = useState([
    { sr: 1, id: 'AC-001', name: 'Logos', visibility: 'Private', status: 'Active', created: '2024-02-01' },
    { sr: 2, id: 'AC-002', name: 'Brand Guides', visibility: 'Public', status: 'Inactive', created: '2024-02-05' },
    { sr: 3, id: 'AC-003', name: 'Embroidery Patterns', visibility: 'Private', status: 'Active', created: '2024-02-10' },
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
    setModalOpen(false);
  };

  const columns = [
    { key: 'sr', label: 'Sr No', minWidth: 80, align: 'center' },
    { key: 'name', label: 'Category Name', minWidth: 220, render: (row) => <span className="font-medium text-gray-900">{row.name}</span> },
    { key: 'status', label: 'Status', minWidth: 140, align: 'center', render: (row) => <StatusBadge status={row.status} /> },
    { key: 'created', label: 'Created Date', minWidth: 160, align: 'right' },
  ];

  const renderModalContent = (record, mode) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="col-span-2 form-section">
        <div className="form-section-title">Add Category</div>
        <div className="grid grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="mh-label">Category Name *</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.name} disabled={mode === 'view'} placeholder="e.g., Embroidery Patterns" />
            {!record?.name && mode !== 'view' && <div className="form-error">Category name is required</div>}
          </div>

          <div>
            <label className="mh-label">Visibility</label>
            <select className="w-full mh-input" defaultValue={record?.visibility || 'Private'} disabled={mode === 'view'}>
              <option>Private</option>
              <option>Public</option>
            </select>
          </div>

          <div>
            <label className="mh-label">Status</label>
            <div className="status-wrapper">
              <input type="checkbox" defaultChecked={(record?.status || 'Active') === 'Active'} disabled={mode === 'view'} />
              <span className={`status-text ${(record?.status || 'Active') === 'Active' ? 'active' : 'inactive'}`}>{(record?.status || 'Active')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <MasterLayout
      title="Genaees Asset Category"
      breadcrumbs="Master / Genaees Asset Category"
      columns={columns}
      data={data}
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
      saveButtonLabel="Save Category"
      showSelect={false}
    />
  );
}
