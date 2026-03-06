import React, { useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function ProductMaster() {
  const [data] = useState([
    {
      id: 'PRD-001',
      name: 'Boys Blazer',
      type: 'Standard',
      category: 'Uniform',
      gender: 'Boys',
      description: 'Classic boys blazer suitable for winter uniforms with durable fabric.',
      colors: [{ name: 'Navy', hex: '#1F2937' }, { name: 'Black', hex: '#000000' }],
      sizeMap: { 'Grade 1': [12, 13, 14], 'Grade 2': [12, 13], 'Grade 3': [12, 13, 14, 15] },
      status: 'Active',
      created: '2024-01-15'
    },
    {
      id: 'PRD-002',
      name: 'Girls Tunic',
      type: 'Standard',
      category: 'Uniform',
      gender: 'Girls',
      description: 'Comfort-fit tunic designed for school uniforms, breathable material.',
      colors: [{ name: 'Blue', hex: '#2563EB' }, { name: 'White', hex: '#FFFFFF' }],
      sizeMap: { 'Grade 1': [12, 13], 'Grade 2': [12, 13, 14], 'Grade 3': [12, 13, 14, 15] },
      status: 'Active',
      created: '2024-01-20'
    },
    {
      id: 'PRD-003',
      name: 'PE Shirt',
      type: 'Customized',
      category: 'Workwear',
      gender: 'Unisex',
      description: 'Performance PE shirt with moisture-wicking fabric for activities.',
      colors: [{ name: 'White', hex: '#FFFFFF' }, { name: 'Green', hex: '#16A34A' }],
      sizeMap: { 'Grade 1': [12, 13, 14], 'Grade 2': [12, 13, 14, 15, 16] },
      status: 'Inactive',
      created: '2024-02-01'
    },
  ]);

  const [modalOpen, setModalOpen] = useState(false);
  const [mappingOpen, setMappingOpen] = useState(false);
  const [activeRecord, setActiveRecord] = useState(null);
  const [modalMode, setModalMode] = useState('add');

  const handleAdd = (mode, record) => {
    setActiveRecord(record || {});
    if (mode === 'mapping') {
      setMappingOpen(true);
    } else {
      setModalMode(mode);
      setModalOpen(true);
    }
  };

  const handleSave = () => {
    // Simulate save
    setModalOpen(false);
  };

  const columns = [
    { key: 'name', label: 'Product Name', minWidth: 200, render: (row) => <span className="font-medium text-gray-900">{row.name}</span> },
    { key: 'type', label: 'Product Type', minWidth: 150 },
    { key: 'category', label: 'Category', minWidth: 150 },
    { key: 'gender', label: 'Gender', minWidth: 120 },
    { key: 'description', label: 'Description', minWidth: 280, render: (row) => <span className="text-gray-700">{row.description}</span> },
    { key: 'sizeMap', label: 'Sizes', minWidth: 260, render: (row) => (
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {Object.entries(row.sizeMap || {}).map(([grade, sizes]) => (
          <span key={grade} style={{ background: '#F3F4F6', border: '1px solid #E5E7EB', borderRadius: 8, padding: '4px 8px', fontSize: '0.8rem' }}>
            {grade}: {sizes.join(', ')}
          </span>
        ))}
      </div>
    ) },
    { key: 'colors', label: 'Colors', minWidth: 240, render: (row) => (
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
        {(row.colors || []).map((c, i) => (
          <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <span className="color-swatch" style={{ background: c.hex }} />
            <span className="text-sm">{c.name}</span>
          </span>
        ))}
      </div>
    ) },
    { key: 'status', label: 'Status', align: 'center', render: (row) => <StatusBadge status={row.status} /> },
    { key: 'created', label: 'Created Date', align: 'right' },
  ];

  const renderModalContent = (record, mode) => (
    <div className="grid grid-cols-2 gap-6">
      <div className="col-span-2 form-section">
        <div className="form-section-title">Basic Information</div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="mh-label">Product Name *</label>
            <input type="text" className="w-full mh-input" defaultValue={record?.name} disabled={mode === 'view'} />
          </div>
          <div className="col-span-2">
            <label className="mh-label">Product Description</label>
            <textarea className="w-full mh-input" rows="4" placeholder="Enter product description..." defaultValue={record?.description} disabled={mode === 'view'} />
          </div>
          <div>
            <label className="mh-label">SKU Prefix <span style={{ color: '#EF4444' }}>*</span></label>
            <input type="text" className="w-full mh-input" placeholder="e.g., BLZ-" disabled={mode === 'view'} />
            <div style={{ fontSize: 12, color: '#64748B', marginTop: 6 }}>Use 3–4 letters followed by a dash.</div>
          </div>
          <div>
            <label className="mh-label">Category</label>
            <select className="w-full mh-input" defaultValue={record?.category} disabled={mode === 'view'}>
              <option>Uniform</option>
              <option>Workwear</option>
              <option>Seasonal</option>
            </select>
          </div>
          <div>
            <label className="mh-label">Sub Category</label>
            <select className="w-full mh-input" disabled={mode === 'view'}>
              <option>Select...</option>
              <option>Blazers</option>
              <option>Shirts</option>
            </select>
          </div>
          <div className="col-span-2">
            <label className="mh-label">Product Type</label>
            <div className="segment-group" style={{ gap: 10 }}>
              {['Standard', 'Try Before You Buy'].map(type => {
                const selected = (record?.type || 'Standard') === type;
                return (
                  <label
                    key={type}
                    className={`segment ${selected ? 'selected' : ''}`}
                    aria-pressed={selected}
                    style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                  >
                    <input
                      type="checkbox"
                      className="checkbox checkbox-sm"
                      defaultChecked={selected}
                      disabled={mode === 'view'}
                    />
                    <span>{type}</span>
                  </label>
                );
              })}
            </div>
            <div style={{ fontSize: '0.8rem', color: '#64748B', marginTop: 8 }}>Select applicable product types</div>
          </div>
          <div className="col-span-2">
            <label className="mh-label">Gender Type</label>
            <div className="segment-group" style={{ gap: 10 }}>
              {['Boys', 'Girls', 'Unisex'].map(g => {
                const selected = (record?.gender || 'Unisex') === g;
                return (
                  <label
                    key={g}
                    className={`segment ${selected ? 'selected' : ''}`}
                    aria-pressed={selected}
                    style={{ display: 'flex', alignItems: 'center', gap: 8 }}
                  >
                    <input
                      type="radio"
                      name="gender"
                      className="radio radio-sm"
                      defaultChecked={selected}
                      disabled={mode === 'view'}
                    />
                    <span>{g}</span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="col-span-2 form-section">
        <div className="form-section-title">Size & Grade Mapping</div>
        <div className="section-card">
          <div className="grid grid-cols-2 gap-4">
            {['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5'].map(grade => (
              <div key={grade}>
                <div className="text-sm font-medium text-gray-700 mb-2">{grade}</div>
                <div className="multiselect-box">
                  {[12,13,14,15,16,17,18,19,20].map(sz => (
                    <label key={sz} style={{ marginRight: 8 }}>
                      <input type="checkbox" className="rounded text-blue-600" disabled={mode === 'view'} />
                      <span className="text-sm">{sz}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-2 form-section">
        <div className="form-section-title">Product Colors</div>
        <div className="section-card">
          <div className="multiselect-box" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {[
              { name: 'Black', hex: '#000000' },
              { name: 'White', hex: '#FFFFFF' },
              { name: 'Navy', hex: '#1F2937' },
              { name: 'Blue', hex: '#2563EB' },
              { name: 'Red', hex: '#EF4444' },
              { name: 'Green', hex: '#16A34A' },
              { name: 'Gray', hex: '#6B7280' },
            ].map(c => (
              <label key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input type="checkbox" className="rounded text-blue-600" disabled={mode === 'view'} />
                <span className="color-swatch" style={{ background: c.hex }} />
                <span className="text-sm">{c.name}</span>
                <span className="hex-tag">{c.hex}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="col-span-2 form-section">
        <div className="form-section-title">Media</div>
        <div>
          <label className="mh-label">Product Image</label>
          <div className="mh-image-upload">
            <span>Click to upload or drag and drop</span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderMappingContent = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-sm font-bold text-gray-900 mb-2">Linked Schools</h4>
        <div className="bg-gray-50 rounded-lg p-3 border border-gray-200">
          <ul className="list-disc list-inside text-sm text-gray-600">
            <li>Beaconhouse School System</li>
            <li>The City School</li>
            <li>Roots Millennium</li>
          </ul>
        </div>
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 mb-2">Linked Grades</h4>
        <div className="flex flex-wrap gap-2">
          {['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'].map(g => (
            <span key={g} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs border border-gray-200">{g}</span>
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-sm font-bold text-gray-900 mb-2">Linked Assets</h4>
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-3 p-2 border border-gray-200 rounded-lg bg-white">
            <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center text-xs">Logo</div>
            <div className="text-sm">
              <div className="font-medium">School Logo</div>
              <div className="text-gray-500 text-xs">Left Chest</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <MasterLayout
      title="Product Master"
      breadcrumbs="Master / Products"
      columns={columns}
      data={data}
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
      mappingModalOpen={mappingOpen}
      onMappingModalClose={() => setMappingOpen(false)}
      renderMappingContent={renderMappingContent}
    />
  );
}
