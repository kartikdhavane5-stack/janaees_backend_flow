import React, { useState } from 'react';
import { PageHeader } from '../../components/SharedComponents';

export default function CSRMailboatSchedule() {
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

  const islandsMap: Record<string, { settlements: string[] }> = {
    Abaco: { settlements: ['Hope Town', 'Marsh Harbour'] },
    Eleuthera: { settlements: ['Governor’s Harbour', 'Rock Sound'] },
    Exuma: { settlements: ['George Town'] }
  };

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

  return (
    <div className="page-container">
      <PageHeader
        title="Mailboat Schedule"
        subtitle="Create and publish mailboat service"
        actions={null}
      />

      <div style={{ display: 'grid', gap: 16 }}>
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
          <div className="card-header">
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600 }}>Rules & Cutoffs</h3>
          </div>
          <div className="card-body" style={{ padding: 24 }}>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="mh-label">Cut-Off Hours</label>
                <input className="mh-input" type="number" value={form.rules.cutoff} onChange={e => setForm({ ...form, rules: { ...form.rules, cutoff: Number(e.target.value) } })} />
              </div>
              <div>
                <label className="mh-label">Buffer Note</label>
                <input className="mh-input" value={form.rules.buffer} onChange={e => setForm({ ...form, rules: { ...form.rules, buffer: e.target.value } })} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <label className="mh-label" style={{ margin: 0 }}>Same Day Allowed</label>
                <input type="checkbox" checked={form.rules.sameDay} onChange={e => setForm({ ...form, rules: { ...form.rules, sameDay: e.target.checked } })} />
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <label className="mh-label" style={{ margin: 0 }}>Auto Disable After Departure</label>
                <input type="checkbox" checked={form.rules.autoDisable} onChange={e => setForm({ ...form, rules: { ...form.rules, autoDisable: e.target.checked } })} />
              </div>
            </div>
            <div style={{ marginTop: 12, display: 'flex', gap: 8, color: '#64748B', fontSize: 12 }}>
              <div>Next Departure: {estimateNextDeparture(form.schedule) || '—'}</div>
              <div>Cut-Off Rule: {form.rules.cutoff}h</div>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-body" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button className="mh-btn mh-btn-outline">Cancel</button>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className="mh-btn mh-btn-secondary">Save Draft</button>
              <button className="mh-btn mh-btn-primary">Save & Publish</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
