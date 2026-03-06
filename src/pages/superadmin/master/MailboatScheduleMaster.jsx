import React, { useMemo, useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

const typeColors = {
  'No Sail': 'badge-gray',
  'IN': 'badge-info',
  'Leave': 'badge-warning',
  'Take Freight': 'badge-success'
};

export default function MailboatScheduleMaster() {
  const [schedules] = useState([
    { id: 'SCH-001', boat: 'Island Queen', weekStart: '2026-03-01', weekEnd: '2026-03-07', day: 'Mon', date: '2026-03-01', inTime: '07:00', outTime: '08:00', type: 'IN', status: 'Active' },
    { id: 'SCH-002', boat: 'Island Queen', weekStart: '2026-03-01', weekEnd: '2026-03-07', day: 'Mon', date: '2026-03-01', inTime: '11:00', outTime: '11:30', type: 'Take Freight', status: 'Active' },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [activeRecord, setActiveRecord] = useState(null);

  const [filters, setFilters] = useState({ boat: 'All', week: 'All' });
  const boats = useMemo(() => ['All', ...Array.from(new Set(schedules.map(s => s.boat)))], [schedules]);
  const weeks = useMemo(() => ['All', ...Array.from(new Set(schedules.map(s => `${s.weekStart} → ${s.weekEnd}`)))], [schedules]);

  const handleAdd = (mode, record) => {
    setModalMode(mode);
    setActiveRecord(record || {});
    setModalOpen(true);
  };
  const handleSave = () => {
    setModalOpen(false);
  };

  const columns = [
    { key: 'boat', label: 'Boat', minWidth: 180, render: (row) => <span className="font-medium text-gray-900">{row.boat}</span> },
    { key: 'weekPeriod', label: 'Week Period', minWidth: 220, render: (row) => `${row.weekStart} → ${row.weekEnd}` },
    { key: 'day', label: 'Day', minWidth: 100 },
    { key: 'date', label: 'Date', minWidth: 140 },
    { key: 'inTime', label: 'In Time', minWidth: 120 },
    { key: 'outTime', label: 'Out Time', minWidth: 120 },
    { key: 'type', label: 'Type', minWidth: 140, render: (row) => <span className={`badge ${typeColors[row.type] || ''}`}>{row.type}</span> },
    { key: 'status', label: 'Status', minWidth: 120, align: 'center', render: (row) => <StatusBadge status={row.status} /> },
  ];

  const renderBeforeTable = (
    <div className="grid grid-cols-3 gap-4">
      <div>
        <label className="mh-label">Boat</label>
        <select className="mh-input w-full" value={filters.boat} onChange={(e) => setFilters(f => ({ ...f, boat: e.target.value }))}>
          {boats.map(b => <option key={b}>{b}</option>)}
        </select>
      </div>
      <div>
        <label className="mh-label">Week</label>
        <select className="mh-input w-full" value={filters.week} onChange={(e) => setFilters(f => ({ ...f, week: e.target.value }))}>
          {weeks.map(w => <option key={w}>{w}</option>)}
        </select>
      </div>
      <div className="flex items-end justify-end">
        <button className="btn btn-primary">Filter</button>
      </div>
    </div>
  );

  const renderModalContent = (record, mode) => {
    return (
      <div className="grid grid-cols-2 gap-6">
        <div className="form-section col-span-2">
          <div className="form-section-title">Boat Info</div>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="mh-label">Select Boat</label>
              <select className="mh-input w-full" defaultValue={record?.boat || boats.find(b => b !== 'All')} disabled={mode === 'view'}>
                {boats.filter(b => b !== 'All').map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="mh-label">Week Start Date</label>
              <input type="date" className="mh-input w-full" defaultValue={record?.weekStart} disabled={mode === 'view'} />
            </div>
            <div>
              <label className="mh-label">Week End Date</label>
              <input type="date" className="mh-input w-full" defaultValue={record?.weekEnd} disabled={mode === 'view'} />
            </div>
          </div>
        </div>
        <div className="form-section col-span-2">
          <div className="form-section-title">Schedule Entry</div>
          <div className="space-y-3">
            {[record?.row || { day: 'Mon', date: '', inTime: '', outTime: '', type: 'IN', status: 'Active' }].map((r, i) => (
              <div key={i} className="grid grid-cols-6 gap-3 items-end">
                <div>
                  <label className="mh-label">Day</label>
                  <select className="mh-input w-full" defaultValue={r.day} disabled={mode === 'view'}>
                    {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <option key={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mh-label">Date</label>
                  <input type="date" className="mh-input w-full" defaultValue={r.date} disabled={mode === 'view'} />
                </div>
                <div>
                  <label className="mh-label">In Time</label>
                  <input type="time" className="mh-input w-full" defaultValue={r.inTime} disabled={mode === 'view' || r.type === 'No Sail'} />
                </div>
                <div>
                  <label className="mh-label">Out Time</label>
                  <input type="time" className="mh-input w-full" defaultValue={r.outTime} disabled={mode === 'view' || r.type === 'IN' || r.type === 'No Sail'} />
                </div>
                <div>
                  <label className="mh-label">Type</label>
                  <select className="mh-input w-full" defaultValue={r.type} disabled={mode === 'view'}>
                    {['Take Freight','Leave','IN','No Sail'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mh-label">Status</label>
                  <select className="mh-input w-full" defaultValue={r.status} disabled={mode === 'view'}>
                    {['Active','Inactive'].map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            ))}
            <div className="flex justify-end">
              <button type="button" className="btn btn-ghost" disabled>Add Day Schedule</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const filtered = schedules.filter(s => {
    const boatOk = filters.boat === 'All' || s.boat === filters.boat;
    const weekOk = filters.week === 'All' || `${s.weekStart} → ${s.weekEnd}` === filters.week;
    return boatOk && weekOk;
  });

  return (
    <MasterLayout
      title="Mailboat Schedule Master"
      breadcrumbs="Master / Mailboat Schedule"
      columns={columns}
      data={filtered}
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
      renderBeforeTable={renderBeforeTable}
      saveButtonLabel="Save Schedule"
      showSelect={false}
    />
  );
}
