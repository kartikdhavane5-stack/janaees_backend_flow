import React, { useMemo, useState } from 'react';
import MasterLayout from './components/MasterLayout';
import { StatusBadge } from '../../../components/SharedComponents';

export default function SettlementMaster() {
  const [rows] = useState([
    { id: 'STL-001', boat: 'Island Queen', day: 'Mon', island: 'Eleuthera', settlement: 'Governor Harbour', timeIn: '11:00', timeOut: '13:00', type: 'Arrival', routeType: 'Inter-Island', status: 'Active' },
    { id: 'STL-002', boat: 'Island Queen', day: 'Mon', island: 'Eleuthera', settlement: 'Rock Sound', timeIn: '15:00', timeOut: '16:00', type: 'Departure', routeType: 'Inter-Island', status: 'Active' },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('add');
  const [activeRecord, setActiveRecord] = useState(null);

  const boats = useMemo(() => ['Island Queen', 'Sea Breeze'], []);

  const handleAdd = (mode, record) => {
    setModalMode(mode);
    setActiveRecord(record || {});
    setModalOpen(true);
  };
  const handleSave = () => {
    setModalOpen(false);
  };

  const columns = [
    { key: 'boat', label: 'Boat', minWidth: 160, render: (row) => <span className="font-medium text-gray-900">{row.boat}</span> },
    { key: 'day', label: 'Day', minWidth: 100 },
    { key: 'island', label: 'Island', minWidth: 160 },
    { key: 'settlement', label: 'Settlement', minWidth: 200 },
    { key: 'timeIn', label: 'Time In', minWidth: 120 },
    { key: 'timeOut', label: 'Time Out', minWidth: 120 },
    { key: 'type', label: 'Type', minWidth: 140 },
    { key: 'status', label: 'Status', align: 'center', minWidth: 120, render: (row) => <StatusBadge status={row.status} /> },
  ];

  const renderModalContent = (record, mode) => {
    return (
      <div className="grid grid-cols-2 gap-6">
        <div className="form-section col-span-2">
          <div className="form-section-title">Basic Info</div>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <label className="mh-label">Select Boat</label>
              <select className="mh-input w-full" defaultValue={record?.boat || boats[0]} disabled={mode === 'view'}>
                {boats.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label className="mh-label">Day</label>
              <select className="mh-input w-full" defaultValue={record?.day || 'Mon'} disabled={mode === 'view'}>
                {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="mh-label">Route Type</label>
              <select className="mh-input w-full" defaultValue={record?.routeType || 'Inter-Island'} disabled={mode === 'view'}>
                {['Inter-Island','Freight','Passenger'].map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
          </div>
        </div>
        <div className="form-section col-span-2">
          <div className="form-section-title">Route Stops</div>
          <div className="space-y-3">
            {[record?.stop || { island: '', settlement: '', timeIn: '', timeOut: '', type: 'Arrival' }].map((s, i) => (
              <div key={i} className="grid grid-cols-6 gap-3 items-end">
                <div>
                  <label className="mh-label">Stop Order</label>
                  <input type="number" className="mh-input w-full" value={i + 1} disabled />
                </div>
                <div>
                  <label className="mh-label">Island</label>
                  <input type="text" className="mh-input w-full" defaultValue={s.island} disabled={mode === 'view'} />
                </div>
                <div>
                  <label className="mh-label">Settlement</label>
                  <input type="text" className="mh-input w-full" defaultValue={s.settlement} disabled={mode === 'view'} />
                </div>
                <div>
                  <label className="mh-label">Time In</label>
                  <input type="time" className="mh-input w-full" defaultValue={s.timeIn} disabled={mode === 'view'} />
                </div>
                <div>
                  <label className="mh-label">Time Out</label>
                  <input type="time" className="mh-input w-full" defaultValue={s.timeOut} disabled={mode === 'view'} />
                </div>
                <div>
                  <label className="mh-label">Type</label>
                  <select className="mh-input w-full" defaultValue={s.type} disabled={mode === 'view'}>
                    {['Arrival','Departure','Transit'].map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
            ))}
            <div className="flex justify-end">
              <button type="button" className="btn btn-ghost" disabled>Add Stop</button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderBeforeTable = (
    <div className="flex flex-wrap gap-4 justify-end">
      <select className="mh-input">
        <option>All Boats</option>
        {boats.map(b => <option key={b}>{b}</option>)}
      </select>
      <select className="mh-input">
        {['All Days','Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <option key={d}>{d}</option>)}
      </select>
    </div>
  );

  return (
    <MasterLayout
      title="Settlement Master"
      breadcrumbs="Master / Settlement"
      columns={columns}
      data={rows}
      onAdd={handleAdd}
      onSave={handleSave}
      isModalOpen={modalOpen}
      onModalClose={() => setModalOpen(false)}
      activeRecord={activeRecord}
      modalMode={modalMode}
      renderModalContent={renderModalContent}
      renderBeforeTable={renderBeforeTable}
      saveButtonLabel="Save Settlement"
      showSelect={false}
    />
  );
}
