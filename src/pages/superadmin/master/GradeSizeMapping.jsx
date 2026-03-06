import React, { useMemo, useState } from 'react';
import { PageHeader, DataTable, DetailDrawer, StatusBadge } from '../../../components/SharedComponents';
import { Edit2, Trash2 } from 'lucide-react';

export default function GradeSizeMapping() {
  const sizes = useMemo(() => ['12', '14', '16', '18', '20', '22', '24', '26'], []);
  const [filters, setFilters] = useState({ school: 'All', grade: 'All' });
  const [data] = useState([
    { sr: 1, id: 'GSM-001', school: 'Springfield High', grade: 'Grade 1', sizes: ['12', '14', '16'], status: 'Active', created: '2024-02-10' },
    { sr: 2, id: 'GSM-002', school: 'Springfield High', grade: 'Grade 2', sizes: ['12', '14', '16', '18'], status: 'Inactive', created: '2024-02-11' },
    { sr: 3, id: 'GSM-003', school: 'Shelbyville School', grade: 'Grade 1', sizes: ['12', '14'], status: 'Active', created: '2024-02-12' },
  ]);
  const schools = useMemo(() => ['Springfield High', 'Shelbyville School'], []);
  const grades = useMemo(() => ['Grade 1', 'Grade 2', 'Grade 3', 'Grade 4', 'Grade 5'], []);

  const filteredData = useMemo(() => {
    return data.filter(r => {
      const sm = filters.school === 'All' || r.school === filters.school;
      const gm = filters.grade === 'All' || r.grade === filters.grade;
      return sm && gm;
    });
  }, [data, filters]);

  const [modalOpen, setModalOpen] = useState(false);
  const [activeRecord, setActiveRecord] = useState(null);
  const [modalMode, setModalMode] = useState('add');
  const [saving, setSaving] = useState(false);
  const [formState, setFormState] = useState({ school: '', grade: '', sizes: [], active: true });

  const handleAdd = (mode, record) => {
    setModalMode(mode);
    setActiveRecord(record || {});
    setFormState({
      school: record?.school || schools[0],
      grade: record?.grade || grades[0],
      sizes: record?.sizes || [],
      active: (record?.status || 'Active') === 'Active'
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    setSaving(true);
    await new Promise(r => setTimeout(r, 600));
    setSaving(false);
    setModalOpen(false);
  };

  const columns = [
    { key: 'sr', label: 'Sr No', minWidth: 70, align: 'center' },
    { key: 'school', label: 'School', minWidth: 200 },
    { key: 'grade', label: 'Grade', minWidth: 140 },
    { key: 'sizes', label: 'Sizes', minWidth: 220, render: (row) => (
      <div className="flex flex-wrap gap-2">
        {(row.sizes || []).map(s => (
          <span key={s} style={{ background: '#EEF2FF', color: '#1E3A8A' }} className="px-2 py-1 rounded-full text-xs font-medium">{s}</span>
        ))}
      </div>
    ) },
    { key: 'status', label: 'Status', minWidth: 140, align: 'center', render: (row) => <StatusBadge status={row.status} /> },
    { key: 'created', label: 'Created Date', minWidth: 160, align: 'right' },
  ];

  const headerActions = (
    <button className="btn btn-primary" onClick={() => handleAdd('add')}>
      Add Mapping
    </button>
  );

  const renderModalContent = (record, mode) => {
    const toggleSize = (s) => {
      setFormState(prev => ({
        ...prev,
        sizes: prev.sizes.includes(s) ? prev.sizes.filter(x => x !== s) : [...prev.sizes, s]
      }));
    };
    return (
      <div className="space-y-6">
        <div>
          <label className="form-label">School</label>
          <select className="form-input" value={formState.school} onChange={(e) => setFormState(s => ({ ...s, school: e.target.value }))} disabled={mode === 'view'}>
            {schools.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">Grade</label>
          <select className="form-input" value={formState.grade} onChange={(e) => setFormState(s => ({ ...s, grade: e.target.value }))} disabled={mode === 'view'}>
            {grades.map(g => <option key={g}>{g}</option>)}
          </select>
        </div>
        <div>
          <div className="text-sm font-semibold text-gray-900 mb-2">Select Sizes</div>
          <div className="grid grid-cols-4 gap-3">
            {sizes.map(s => {
              const checked = formState.sizes.includes(s);
              return (
                <button
                  type="button"
                  key={s}
                  onClick={() => toggleSize(s)}
                  disabled={mode === 'view'}
                  className={`text-sm px-3 py-2 rounded-md border transition ${checked ? 'font-semibold' : ''}`}
                  style={{
                    borderColor: checked ? '#4F46E5' : '#D1D5DB',
                    background: checked ? '#EEF2FF' : '#FFFFFF',
                    color: checked ? '#1E3A8A' : '#0F172A'
                  }}
                >
                  {checked ? '✓ ' : ''}{s}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-gray-700">Status</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className={`toggle ${formState.active ? 'active' : ''}`}
              onClick={() => setFormState(s => ({ ...s, active: !s.active }))}
              disabled={mode === 'view'}
            />
            <span className="text-sm">{formState.active ? 'Active' : 'Inactive'}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="page-container" style={{ background: '#F8F9FA' }}>
      <PageHeader
        title="Grade & Size Mapping – School Wise"
        subtitle="Define size availability per school and grade"
        actions={headerActions}
      />

      <div className="card" style={{ borderRadius: 12 }}>
        <div className="card-body" style={{ padding: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
            <div>
              <label className="form-label" style={{ fontSize: 13 }}>School</label>
              <select
                className="form-input"
                style={{ height: 42, borderRadius: 8, border: '1px solid #E5E7EB' }}
                value={filters.school}
                onChange={(e) => setFilters(f => ({ ...f, school: e.target.value }))}
              >
                <option>All</option>
                {schools.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label" style={{ fontSize: 13 }}>Grade</label>
              <select
                className="form-input"
                style={{ height: 42, borderRadius: 8, border: '1px solid #E5E7EB' }}
                value={filters.grade}
                onChange={(e) => setFilters(f => ({ ...f, grade: e.target.value }))}
              >
                <option>All</option>
                {grades.map(g => <option key={g}>{g}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary" style={{ borderRadius: 8, padding: '10px 18px' }}>View</button>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={columns}
            data={filteredData}
            searchPlaceholder="Search mappings..."
            showFilters={false}
          />
        </div>
      </div>

      <DetailDrawer
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={modalMode === 'add' ? 'Add Mapping' : modalMode === 'edit' ? 'Edit Mapping' : 'View Mapping'}
        subtitle={activeRecord ? `${activeRecord.school} • ${activeRecord.grade}` : 'New Record'}
        footer={
          <div className="drawer-footer-row">
            <div>
              <button onClick={() => setModalOpen(false)} className="btn btn-secondary">Cancel</button>
            </div>
            <div className="drawer-footer-actions">
              {modalMode !== 'view' && (
                <button onClick={handleSave} className="btn btn-primary">{saving ? 'Saving...' : 'Save Mapping'}</button>
              )}
            </div>
          </div>
        }
      >
        {renderModalContent(activeRecord, modalMode)}
      </DetailDrawer>
    </div>
  );
}
