import React, { useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function MailboatMaster() {
  const [data] = useState([
    { id: 'MB-001', name: 'Island Queen', captain: 'John Miller', routeType: 'Inter-Island', basePort: 'Nassau', status: 'Active', remarks: '' },
    { id: 'MB-002', name: 'Sea Breeze', captain: 'Anna Smith', routeType: 'Freight', basePort: 'Freeport', status: 'Inactive', remarks: 'Under maintenance' },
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
    { key: 'name', label: 'Boat Name', minWidth: 220, render: (row) => <span className="font-medium text-gray-900">{row.name}</span> },
    { key: 'captain', label: 'Captain', minWidth: 180 },
    { key: 'routeType', label: 'Route Type', minWidth: 160 },
    { key: 'basePort', label: 'Base Port', minWidth: 160 },
    { key: 'status', label: 'Status', align: 'center', minWidth: 120, render: (row) => <StatusBadge status={row.status} /> },
  ];

  const renderModalContent = (record, mode) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="form-section col-span-2">
        <div className="form-section-title">Boat Details</div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mh-label">Boat Name *</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.name} disabled={mode === 'view'} placeholder="e.g., Island Queen" />
          </div>
          <div>
            <label className="mh-label">Captain Name *</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.captain} disabled={mode === 'view'} placeholder="e.g., John Miller" />
          </div>
          <div>
            <label className="mh-label">Route Type</label>
            <select className="w-full mh-input" defaultValue={record?.routeType || 'Inter-Island'} disabled={mode === 'view'}>
              <option>Inter-Island</option>
              <option>Freight</option>
              <option>Passenger</option>
            </select>
          </div>
          <div>
            <label className="mh-label">Base Port</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.basePort} disabled={mode === 'view'} placeholder="e.g., Nassau" />
          </div>
          <div>
            <label className="mh-label">Status</label>
            <div className="flex items-center gap-3">
              <input type="checkbox" defaultChecked={(record?.status || 'Active') === 'Active'} disabled={mode === 'view'} />
              <span className={(record?.status || 'Active') === 'Active' ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                {(record?.status || 'Active')}
              </span>
            </div>
          </div>
          <div>
            <label className="mh-label">Remarks</label>
            <textarea rows={3} className="w-full mh-input" defaultValue={record?.remarks} disabled={mode === 'view'} placeholder="Optional notes" />
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <MasterLayout
      title="Mailboat Master"
      breadcrumbs="Master / Mailboat"
      columns={columns}
      data={data}
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
      saveButtonLabel="Save Mailboat"
      showSelect={false}
    />
  );
}
