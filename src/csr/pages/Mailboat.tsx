import React, { useMemo, useState } from 'react';
import { Ship, CalendarDays, MapPin, Info, ClipboardCheck, Pencil, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PageHeader, DetailDrawer, DataTable } from '../../components/SharedComponents';

type SailState = 'sailing'|'nosail'|'in';
type DayCell = { state: SailState; freightStart?: string; freightEnd?: string; depart?: string; notice?: string };
type BoatMeta = { captain: string; routes: string[]; islands: string[]; freightStart: string; freightEnd: string; depart: string; days: string[] };

const islandsMap: Record<string, { settlements: string[]; boats: string[] }> = {
  Abaco: { settlements: ['Hope Town', 'Marsh Harbour'], boats: ['Sea Breeze'] },
  Eleuthera: { settlements: ['Governor’s Harbour', 'Rock Sound'], boats: ['Island Runner'] },
  Exuma: { settlements: ['George Town'], boats: ['Harbour Queen'] }
};

const boatMeta: Record<string, BoatMeta> = {
  'Sea Breeze': { captain: 'Capt. Miller', routes: ['Abaco ↔ Nassau'], islands: ['Abaco'], freightStart: '08:00', freightEnd: '12:00', depart: '14:00', days: ['Mon','Wed','Fri'] },
  'Island Runner': { captain: 'Capt. Davis', routes: ['Eleuthera ↔ Nassau'], islands: ['Eleuthera'], freightStart: '09:00', freightEnd: '13:00', depart: '15:00', days: ['Tue','Thu','Sat'] },
  'Harbour Queen': { captain: 'Capt. Brown', routes: ['Exuma ↔ Nassau'], islands: ['Exuma'], freightStart: '07:30', freightEnd: '11:00', depart: '13:00', days: ['Mon','Thu'] }
};

function statusBadge(s: string) {
  const map: Record<string, string> = {
    Scheduled: '#3B82F6',
    'Freight Open': '#22C55E',
    'Freight Closed': '#EF4444',
    Dispatched: '#0EA5E9',
    Delivered: '#065F46',
    'No Sail': '#CBD5E1'
  };
  const bg = map[s] || '#CBD5E1';
  return <span className="badge" style={{ background: bg, color: '#fff' }}>{s}</span>;
}

function cutoffBorder(dateStr: string, timeStr: string) {
  const dt = new Date(`${dateStr}T${timeStr}:00`);
  const cutoff = new Date(dt.getTime() - 24 * 60 * 60 * 1000);
  return new Date() > cutoff ? '1px solid #EF4444' : '1px solid #E2E8F0';
}

function weeklyForBoat(boat: string, weekStart: Date): Record<string, DayCell> {
  const meta = boatMeta[boat];
  const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const res: Record<string, DayCell> = {};
  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    const dayName = days[i];
    if (meta.days.includes(dayName)) {
      res[dayName] = { state: 'sailing', freightStart: meta.freightStart, freightEnd: meta.freightEnd, depart: meta.depart };
    } else if (i === 0) {
      res[dayName] = { state: 'in' };
    } else {
      res[dayName] = { state: 'nosail' };
    }
  }
  return res;
}

export default function CSRMailboat() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'schedule'|'manage'>('schedule');
  const [addOpen, setAddOpen] = useState<boolean>(false);
  const [errorSummary, setErrorSummary] = useState<string[]>([]);
  const [form, setForm] = useState<any>({
    name: '',
    code: '',
    captain: '',
    phone: '',
    email: '',
    active: true,
    image: null,
    routeIsland: '',
    routeSettlement: '',
    routes: [],
    schedule: {
      Mon: { start: '', end: '', depart: '', arrive: '', active: false },
      Tue: { start: '', end: '', depart: '', arrive: '', active: false },
      Wed: { start: '', end: '', depart: '', arrive: '', active: false },
      Thu: { start: '', end: '', depart: '', arrive: '', active: false },
      Fri: { start: '', end: '', depart: '', arrive: '', active: false },
      Sat: { start: '', end: '', depart: '', arrive: '', active: false },
      Sun: { start: '', end: '', depart: '', arrive: '', active: false }
    },
    rules: { cutoff: 24, buffer: '', sameDay: false, autoDisable: true }
  });
  const [island, setIsland] = useState<string>('');
  const [settlement, setSettlement] = useState<string>('');
  const [boat, setBoat] = useState<string>('');
  const [date, setDate] = useState<string>(new Date().toISOString().slice(0,10));
  const [detail, setDetail] = useState<string | null>(null);
  const [assignOpen, setAssignOpen] = useState<boolean>(false);
  const [assignPayload, setAssignPayload] = useState<any | null>(null);
  const [editOpen, setEditOpen] = useState<boolean>(false);
  const [editRow, setEditRow] = useState<any | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const availableSettlements = island ? islandsMap[island].settlements : [];
  const availableBoats = island && settlement ? islandsMap[island].boats : [];

  const weekStart = useMemo(() => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = (day + 6) % 7;
    const start = new Date(d);
    start.setDate(d.getDate() - diff);
    return start;
  }, [date]);

  const boatsToShow = useMemo(() => {
    if (boat) return [boat];
    if (island) return islandsMap[island].boats;
    return Object.keys(boatMeta);
  }, [island, boat]);

  const scheduleRows = useMemo(() => {
    return boatsToShow.map(b => {
      const cells = weeklyForBoat(b, weekStart);
      return { boat: b, destination: island && settlement ? `${island} • ${settlement}` : '—', cells };
    });
  }, [boatsToShow, island, settlement, weekStart]);

  const manageRows = useMemo(() => {
    return Object.entries(boatMeta).map(([name, meta]) => ({
      boat: name,
      island: meta.islands[0],
      settlement: name === 'Sea Breeze' ? 'Hope Town' : name === 'Island Runner' ? 'Governor’s Harbour' : 'George Town',
      freightWindow: `${meta.freightStart}–${meta.freightEnd}`,
      departure: meta.depart,
      status: 'On Time'
    }));
  }, []);

  function addRoute() {
    if (!form.routeIsland || !form.routeSettlement) return;
    const exists = form.routes.some((r: any) => r.island === form.routeIsland && r.settlement === form.routeSettlement);
    if (exists) return;
    setForm({ ...form, routes: [...form.routes, { island: form.routeIsland, settlement: form.routeSettlement }] });
  }

  function removeRoute(i: number) {
    const next = [...form.routes];
    next.splice(i, 1);
    setForm({ ...form, routes: next });
  }

  function estimateNextDeparture(schedule: any) {
    const order = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const todayIdx = new Date().getDay();
    for (let offset = 0; offset < 7; offset++) {
      const idx = (todayIdx + offset) % 7;
      const key = order[idx === 0 ? 6 : idx - 1];
      if (schedule[key]?.active && schedule[key]?.depart) return `${key} ${schedule[key].depart}`;
    }
    return '';
  }

  function validateAndSave(mode: 'draft'|'publish') {
    const errs: string[] = [];
    if (!form.name.trim()) errs.push('Mailboat Name is required');
    if (!form.code.trim()) errs.push('Boat Code is required');
    if (form.routes.length < 1) errs.push('Add at least one route');
    const activeDays = Object.values(form.schedule).filter((v: any) => v.active).length;
    if (activeDays < 1) errs.push('Select at least one active schedule day');
    if (form.rules.cutoff < 0) errs.push('Cut-Off hours cannot be negative');
    Object.entries(form.schedule).forEach(([day, v]: any) => {
      if (v.active) {
        if (v.start && v.end && v.end <= v.start) errs.push(`${day}: End must be after Start`);
        if (v.end && v.depart && v.depart <= v.end) errs.push(`${day}: Depart must be after Freight End`);
      }
    });
    setErrorSummary(errs);
    if (errs.length === 0) setAddOpen(false);
  }
  return (
    <div className="page-container">
      <PageHeader
        title="Mailboat Delivery Management"
        subtitle="Plan and dispatch mailboat deliveries"
        actions={
          <button className="btn btn-primary" style={{ height: 44 }} onClick={() => setAddOpen(true)}>
            <Plus size={18} />
            Add mailboat
          </button>
        }
      />

      <div className="card" style={{ position: 'sticky', top: 60, zIndex: 10, marginBottom: 12 }}>
        <div
          className="card-body"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
            padding: 24
          }}
        >
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, flexWrap: 'wrap', flex: '1 1 auto' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 200, flex: '1 1 220px' }}>
              <div style={{ fontSize: 12, color: '#64748B' }}>Family Island</div>
              <select className="form-select" value={island} onChange={e => { setIsland(e.target.value); setSettlement(''); setBoat(''); }} style={{ height: 44 }}>
                <option value="">Select</option>
                {Object.keys(islandsMap).map(i => <option key={i}>{i}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 200, flex: '1 1 220px' }}>
              <div style={{ fontSize: 12, color: '#64748B' }}>Settlement</div>
              <select className="form-select" value={settlement} onChange={e => { setSettlement(e.target.value); setBoat(''); }} disabled={!island} style={{ height: 44 }}>
                <option value="">Select</option>
                {availableSettlements.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 200, flex: '1 1 220px' }}>
              <div style={{ fontSize: 12, color: '#64748B' }}>Mailboat</div>
              <select className="form-select" value={boat} onChange={e => setBoat(e.target.value)} disabled={!settlement} style={{ height: 44 }}>
                <option value="">Select</option>
                {availableBoats.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, minWidth: 180, flex: '1 1 200px' }}>
              <div style={{ fontSize: 12, color: '#64748B' }}>Date</div>
              <input className="form-input" type="date" value={date} onChange={e => setDate(e.target.value)} style={{ height: 44 }} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 44 }}>
              <span className="badge" style={{ background: '#EEF2FF', color: '#4F46E5', display: 'inline-flex', alignItems: 'center', gap: 6, lineHeight: 1 }}>
                <Info size={14} /> Book ≥ 24h before freight window
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginLeft: 24 }}>
            <button className={`btn ${tab === 'schedule' ? 'btn-primary' : 'btn-primary'}`} style={{ height: 44 }} onClick={() => setTab('schedule')}>View Schedule</button>
            <button className={`btn ${tab === 'manage' ? 'btn-secondary' : 'btn-secondary'}`} style={{ height: 44 }} onClick={() => setTab('manage')}>Manage Schedule</button>
            <button className="btn btn-ghost" style={{ height: 44 }} onClick={() => navigate('/csr-agent/mailboat/schedule')}>Mailboat Schedule</button>
          </div>
        </div>
      </div>

      {tab === 'schedule' && (
        <div className="card" style={{ marginBottom: 12 }}>
          <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarDays size={18} />
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Weekly Schedule</h3>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <div className="badge" style={{ background: '#DCFCE7', color: '#166534' }}>Freight Window</div>
              <div className="badge" style={{ background: '#E0F2FE', color: '#075985' }}>Departure</div>
              <div className="badge" style={{ background: '#E2E8F0', color: '#334155' }}>No Sail</div>
            </div>
          </div>
          <div className="card-body" style={{ overflowX: 'auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '220px 180px repeat(7, 1fr)', gap: 6, alignItems: 'stretch', minWidth: 900 }}>
              <div style={{ fontWeight: 700 }}>Boat Name</div>
              <div style={{ fontWeight: 700 }}>Destination</div>
              {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => <div key={d} style={{ fontWeight: 700, textAlign: 'center' }}>{d}</div>)}
              {scheduleRows.map((r, i) => {
                return (
                  <React.Fragment key={i}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Ship size={16} />
                      <button className="btn btn-ghost btn-sm" onClick={() => setDetail(r.boat)}>{r.boat}</button>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#334155' }}>
                      <MapPin size={14} /> {r.destination}
                    </div>
                    {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => {
                      const cell = r.cells[day];
                      if (cell.state === 'sailing') {
                        const dateStr = new Date(weekStart.getTime() + ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(day) * 86400000).toISOString().slice(0,10);
                        return (
                          <div key={day} style={{ border: cutoffBorder(dateStr, cell.freightStart || '08:00'), borderRadius: 8, padding: 8, background: '#F0FDF4' }}>
                            <div style={{ fontSize: 12, color: '#166534' }}>Take Freight: {cell.freightStart} – {cell.freightEnd}</div>
                            <div className="badge" style={{ background: '#E0F2FE', color: '#075985', marginTop: 6, display: 'inline-flex' }}>Leave: {cell.depart}</div>
                            <div style={{ marginTop: 8 }}>
                              <button className="btn btn-primary btn-sm" onClick={() => { setAssignPayload({ boat: r.boat, island, settlement, date: dateStr, freight: `${cell.freightStart}–${cell.freightEnd}`, depart: cell.depart }); setAssignOpen(true); }}>Assign to Mailboat</button>
                            </div>
                          </div>
                        );
                      }
                      if (cell.state === 'in') return <div key={day} style={{ textAlign: 'center', padding: 8 }}><span className="badge" style={{ background: '#DBEAFE', color: '#1D4ED8' }}>IN</span></div>;
                      return <div key={day} style={{ textAlign: 'center', padding: 8 }}><span className="badge" style={{ background: '#E5E7EB', color: '#475569' }}>No Sail</span></div>;
                    })}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'manage' && (
        <div className="card">
          <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Pencil size={18} />
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Manage Schedule</h3>
            </div>
            <div className="badge" style={{ background: '#FEF3C7', color: '#B45309' }}>Sailing Time Subject to Change Without Notice</div>
          </div>
          <div className="card-body" style={{ padding: 0 }}>
            <DataTable
              columns={[
                { key: 'boat', label: 'Boat Name' },
                { key: 'island', label: 'Island' },
                { key: 'settlement', label: 'Settlement' },
                { key: 'freightWindow', label: 'Freight Window' },
                { key: 'departure', label: 'Departure Time' },
                { key: 'status', label: 'Status', render: (r: any) => statusBadge(r.status === 'On Time' ? 'Scheduled' : r.status) },
                { key: 'actions', label: 'Edit', render: (_: any, r: any) => <button className="btn btn-ghost btn-sm" onClick={() => { setEditRow(r); setEditOpen(true); }}>Edit</button> }
              ]}
              data={manageRows}
              searchPlaceholder="Search schedules..."
              showFilters={false}
            />
          </div>
        </div>
      )}

      <DetailDrawer isOpen={!!detail} onClose={() => setDetail(null)} title={detail ? `Boat • ${detail}` : 'Boat Detail'}>
        {detail && (
          <div style={{ display: 'grid', gap: 12 }}>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Summary</div>
            <div className="detail-row"><span className="detail-label">Boat Name</span><span className="detail-value">{detail}</span></div>
            <div className="detail-row"><span className="detail-label">Captain</span><span className="detail-value">{boatMeta[detail].captain}</span></div>
            <div className="detail-row"><span className="detail-label">Routes</span><span className="detail-value">{boatMeta[detail].routes.join(', ')}</span></div>
            <div className="detail-row"><span className="detail-label">Islands</span><span className="detail-value">{boatMeta[detail].islands.join(', ')}</span></div>
            <div className="detail-row"><span className="detail-label">Weekly Days</span><span className="detail-value">{boatMeta[detail].days.join(', ')}</span></div>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginTop: 8 }}>Freight Window</div>
            <div className="detail-row"><span className="detail-label">Start</span><span className="detail-value">{boatMeta[detail].freightStart}</span></div>
            <div className="detail-row"><span className="detail-label">End</span><span className="detail-value">{boatMeta[detail].freightEnd}</span></div>
            <div className="detail-row"><span className="detail-label">Departure</span><span className="detail-value">{boatMeta[detail].depart}</span></div>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginTop: 8 }}>Cutoff</div>
            <div className="detail-row">
              <span className="detail-label">Rule</span>
              <span className="detail-value">Orders must be placed ≥ 24h before freight start</span>
            </div>
            {new Date() > new Date(new Date().toISOString().slice(0,10) + 'T' + boatMeta[detail].freightStart + ':00') ? (
              <div className="badge" style={{ background: '#FEE2E2', color: '#B91C1C' }}>Past cutoff for today</div>
            ) : (
              <div className="badge" style={{ background: '#DCFCE7', color: '#166534' }}>Freight Open</div>
            )}
          </div>
        )}
      </DetailDrawer>

      <DetailDrawer
        isOpen={addOpen}
        onClose={() => { setAddOpen(false); setErrorSummary([]); }}
        title="Add Mailboat"
        subtitle="Create and publish mailboat service"
        footer={
          <div className="drawer-footer-row">
            <div>
              <button className="mh-btn mh-btn-outline" onClick={() => { setAddOpen(false); setErrorSummary([]); }}>Cancel</button>
            </div>
            <div className="drawer-footer-actions">
              <button className="mh-btn mh-btn-secondary" onClick={() => validateAndSave('draft')}>Save Draft</button>
              <button className="mh-btn mh-btn-primary" onClick={() => validateAndSave('publish')}>Save & Publish</button>
            </div>
          </div>
        }
      >
        <div style={{ display: 'grid', gap: 16 }}>
          {errorSummary.length > 0 && (
            <div className="card" style={{ borderColor: '#EF4444' }}>
              <div className="card-body" style={{ color: '#EF4444', display: 'grid', gap: 6 }}>
                {errorSummary.map((e, i) => <div key={i}>{e}</div>)}
              </div>
            </div>
          )}
          <div className="card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Mailboat Details</h3>
            </div>
            <div className="card-body" style={{ padding: 24 }}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="mh-label">Mailboat Name *</label>
                  <input className="mh-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                </div>
                <div>
                  <label className="mh-label">Boat Code *</label>
                  <input className="mh-input" value={form.code} onChange={e => setForm({ ...form, code: e.target.value })} />
                </div>
                <div>
                  <label className="mh-label">Captain Name</label>
                  <input className="mh-input" value={form.captain} onChange={e => setForm({ ...form, captain: e.target.value })} />
                </div>
                <div>
                  <label className="mh-label">Contact Number</label>
                  <input className="mh-input" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div>
                  <label className="mh-label">Email Address</label>
                  <input className="mh-input" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <label className="mh-label" style={{ margin: 0 }}>Active Status</label>
                  <input type="checkbox" checked={form.active} onChange={e => setForm({ ...form, active: e.target.checked })} />
                </div>
                <div className="col-span-2">
                  <label className="mh-label">Upload Mailboat Image</label>
                  <div className="mh-image-upload">
                    <span>Click to upload or drag and drop</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Island & Settlement Mapping</h3>
              <div className="badge" style={{ background: '#EEF2FF', color: '#4F46E5' }}>Active Routes: {form.routes.length}</div>
            </div>
            <div className="card-body" style={{ padding: 24, display: 'grid', gap: 16 }}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="mh-label">Select Island *</label>
                  <select className="mh-input" value={form.routeIsland} onChange={e => setForm({ ...form, routeIsland: e.target.value, routeSettlement: '' })}>
                    <option value="">Select</option>
                    {Object.keys(islandsMap).map(i => <option key={i}>{i}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mh-label">Select Settlement *</label>
                  <select className="mh-input" value={form.routeSettlement} onChange={e => setForm({ ...form, routeSettlement: e.target.value })} disabled={!form.routeIsland}>
                    <option value="">Select</option>
                    {(form.routeIsland ? islandsMap[form.routeIsland].settlements : []).map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <button className="mh-btn mh-btn-secondary" onClick={() => addRoute()}>+ Add Route</button>
                </div>
              </div>
              <div className="table-container">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Island</th>
                      <th>Settlement</th>
                      <th style={{ textAlign: 'center' }}>Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {form.routes.length === 0 ? (
                      <tr><td colSpan={3} style={{ textAlign: 'center', color: '#64748B' }}>No routes added</td></tr>
                    ) : form.routes.map((r: any, i: number) => (
                      <tr key={`${r.island}-${r.settlement}-${i}`}>
                        <td style={{ padding: 12 }}>{r.island}</td>
                        <td style={{ padding: 12 }}>{r.settlement}</td>
                        <td style={{ textAlign: 'center' }}>
                          <button className="btn btn-ghost btn-sm" onClick={() => removeRoute(i)}>Remove</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Weekly Schedule</h3>
            </div>
            <div className="card-body" style={{ padding: 24, overflowX: 'auto' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '150px repeat(5, 1fr) 80px', gap: 8, minWidth: 900 }}>
                <div style={{ fontWeight: 700 }}>Day</div>
                <div style={{ fontWeight: 700 }}>Freight Start</div>
                <div style={{ fontWeight: 700 }}>Freight End</div>
                <div style={{ fontWeight: 700 }}>Departure</div>
                <div style={{ fontWeight: 700 }}>Arrival</div>
                <div style={{ fontWeight: 700, textAlign: 'center' }}>Active</div>
                {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d => (
                  <React.Fragment key={d}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>{d}</div>
                    <input className="mh-input" type="time" value={form.schedule[d].start} onChange={e => setForm({ ...form, schedule: { ...form.schedule, [d]: { ...form.schedule[d], start: e.target.value } } })} />
                    <input className="mh-input" type="time" value={form.schedule[d].end} onChange={e => setForm({ ...form, schedule: { ...form.schedule, [d]: { ...form.schedule[d], end: e.target.value } } })} />
                    <input className="mh-input" type="time" value={form.schedule[d].depart} onChange={e => setForm({ ...form, schedule: { ...form.schedule, [d]: { ...form.schedule[d], depart: e.target.value } } })} />
                    <input className="mh-input" type="time" value={form.schedule[d].arrive} onChange={e => setForm({ ...form, schedule: { ...form.schedule, [d]: { ...form.schedule[d], arrive: e.target.value } } })} />
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <input type="checkbox" checked={form.schedule[d].active} onChange={e => setForm({ ...form, schedule: { ...form.schedule, [d]: { ...form.schedule[d], active: e.target.checked } } })} />
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Cut-Off & Validation Rules</h3>
              <div className="badge" style={{ background: '#F1F5F9', color: '#334155' }}>Rules apply to customer freight selection</div>
            </div>
            <div className="card-body" style={{ padding: 24 }}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="mh-label">Minimum Order Cut-Off (Hours Before Freight Window)</label>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input className="mh-input" type="number" min={0} value={form.rules.cutoff} onChange={e => setForm({ ...form, rules: { ...form.rules, cutoff: Number(e.target.value) } })} />
                    <Info size={16} />
                  </div>
                </div>
                <div>
                  <label className="mh-label">Buffer Time (Hours)</label>
                  <input className="mh-input" type="number" min={0} value={form.rules.buffer} onChange={e => setForm({ ...form, rules: { ...form.rules, buffer: e.target.value } })} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <label className="mh-label" style={{ margin: 0 }}>Allow Same Day Freight?</label>
                  <input type="checkbox" checked={form.rules.sameDay} onChange={e => setForm({ ...form, rules: { ...form.rules, sameDay: e.target.checked } })} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <label className="mh-label" style={{ margin: 0 }}>Auto Disable Invalid Dates</label>
                  <input type="checkbox" checked={form.rules.autoDisable} onChange={e => setForm({ ...form, rules: { ...form.rules, autoDisable: e.target.checked } })} />
                </div>
                <div className="col-span-2" style={{ fontSize: 12, color: '#64748B' }}>
                  Customer cannot select freight date less than defined cut-off hours before freight acceptance window.
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Preview</h3>
            </div>
            <div className="card-body" style={{ padding: 24 }}>
              <div style={{ display: 'grid', gap: 8 }}>
                <div style={{ fontWeight: 700 }}>{form.name || '—'}</div>
                <div>Total Routes Added: {form.routes.length}</div>
                <div>Active Days: {Object.entries(form.schedule).filter(([_, v]) => v.active).map(([k]) => k).join(', ') || '—'}</div>
                <div>Next Departure: {estimateNextDeparture(form.schedule) || '—'}</div>
                <div>Cut-Off Rule: {form.rules.cutoff}h</div>
              </div>
            </div>
          </div>
        </div>
      </DetailDrawer>

      <DetailDrawer isOpen={assignOpen} onClose={() => setAssignOpen(false)} title="Assign to Mailboat">
        {assignPayload && (
          <div style={{ display: 'grid', gap: 12 }}>
            <div className="detail-row"><span className="detail-label">Order ID</span><span className="detail-value">ORD-XXXX</span></div>
            <div className="detail-row"><span className="detail-label">Customer</span><span className="detail-value">Customer Name</span></div>
            <div className="detail-row"><span className="detail-label">Island</span><span className="detail-value">{island || '—'}</span></div>
            <div className="detail-row"><span className="detail-label">Settlement</span><span className="detail-value">{settlement || '—'}</span></div>
            <div className="detail-row"><span className="detail-label">Boat</span><span className="detail-value">{assignPayload.boat}</span></div>
            <div className="detail-row"><span className="detail-label">Freight Window</span><span className="detail-value">{assignPayload.freight}</span></div>
            <div className="detail-row"><span className="detail-label">Departure</span><span className="detail-value">{assignPayload.depart}</span></div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
              <button className="btn btn-secondary btn-sm" onClick={() => { setAssignOpen(false); }}>Cancel</button>
              <button className="btn btn-ghost btn-sm" onClick={() => { setAssignOpen(false); setEditOpen(true); setEditRow({ boat: assignPayload.boat }); }}>Edit Schedule</button>
              <button className="btn btn-primary btn-sm" onClick={() => { setAssignOpen(false); setStatusMsg('Scheduled for Mailboat Dispatch'); setTimeout(() => setStatusMsg(null), 4000); }}>Confirm Freight Booking</button>
            </div>
            {statusMsg && <div className="badge" style={{ background: '#DBEAFE', color: '#1D4ED8' }}>{statusMsg}</div>}
          </div>
        )}
      </DetailDrawer>

      <DetailDrawer isOpen={editOpen} onClose={() => setEditOpen(false)} title={editRow ? 'Edit Schedule' : 'New Schedule'}>
        <div style={{ display: 'grid', gap: 12 }}>
          <input className="form-input" placeholder="Boat Name" defaultValue={editRow?.boat || ''} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <input className="form-input" placeholder="Island" defaultValue={editRow?.island || island || ''} />
            <input className="form-input" placeholder="Settlement" defaultValue={editRow?.settlement || settlement || ''} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <input className="form-input" placeholder="Freight Window" defaultValue={editRow?.freightWindow || ''} />
            <input className="form-input" placeholder="Departure Time" defaultValue={editRow?.departure || ''} />
          </div>
          <select className="form-select" defaultValue="Scheduled">
            <option>Scheduled</option>
            <option>No Sail</option>
            <option>Freight Open</option>
            <option>Freight Closed</option>
            <option>Dispatched</option>
            <option>Delivered</option>
          </select>
          <textarea className="form-textarea" rows={2} placeholder="Special Notice"></textarea>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setEditOpen(false)}>Cancel</button>
            <button className="btn btn-primary btn-sm" onClick={() => setEditOpen(false)}>Save</button>
          </div>
        </div>
      </DetailDrawer>
    </div>
  );
}
