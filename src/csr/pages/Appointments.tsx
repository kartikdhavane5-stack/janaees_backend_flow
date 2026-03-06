import React, { useMemo, useState } from 'react';
import { Calendar as CalendarIcon, SlidersHorizontal, ListChecks, ChevronDown, ChevronRight, Edit } from 'lucide-react';
import { PageHeader, DetailDrawer } from '../../components/SharedComponents';
import { orders } from '../data/mockData';

export default function CSRAppointments() {
  const [masterSetting, setMasterSetting] = useState<'Standard'|'Back to School'|'Winter Wonderland'>('Standard');
  const [orderType, setOrderType] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>(new Date().toISOString().slice(0,10));
  const [calendarView, setCalendarView] = useState<'month'|'week'>('month');
  const [selectedDate, setSelectedDate] = useState<string>(dateFilter);
  const [selectedAppointment, setSelectedAppointment] = useState<any | null>(null);
  const [rescheduleOpen, setRescheduleOpen] = useState<boolean>(false);
  const [cancelOpen, setCancelOpen] = useState<boolean>(false);
  const [panelOpacity, setPanelOpacity] = useState<number>(1);
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});

  const appointments = useMemo(() => {
    const addDays = (d: string, n: number) => {
      const dt = new Date(d);
      dt.setDate(dt.getDate() + n);
      return dt.toISOString().slice(0,10);
    };
    const times = ['09:00','10:00','11:00','12:00','14:00','15:00','16:00'];
    const result: Array<{
      id: string,
      customerName: string,
      type: string,
      sla: string,
      pickupTime: string,
      assignedCsr: string,
      status: string,
    }> = [];
    orders
      .filter(o => (orderType === 'all' ? true : o.type === orderType))
      .forEach((o, i) => {
        const csr = o.assignedCsr === '—' ? 'Unassigned' : o.assignedCsr;
        const baseTime = times[i % times.length];
        if (o.type === 'Try Before Buy') {
          // Trial session
          result.push({
            id: `${o.id}-TRIAL`,
            customerName: o.customerName,
            type: o.type,
            sla: o.date,
            pickupTime: baseTime,
            assignedCsr: csr,
            status: 'Assigned',
          });
          // Follow-up fitting
          result.push({
            id: `${o.id}-FOLLOWUP`,
            customerName: o.customerName,
            type: o.type,
            sla: addDays(o.date, 2),
            pickupTime: times[(i + 3) % times.length],
            assignedCsr: csr,
            status: 'Pending',
          });
        } else if (o.type === 'Customized') {
          // Fitting 1
          result.push({
            id: `${o.id}-FIT1`,
            customerName: o.customerName,
            type: o.type,
            sla: addDays(o.date, 1),
            pickupTime: baseTime,
            assignedCsr: csr,
            status: 'Assigned',
          });
          // Fitting 2
          result.push({
            id: `${o.id}-FIT2`,
            customerName: o.customerName,
            type: o.type,
            sla: addDays(o.date, 3),
            pickupTime: times[(i + 2) % times.length],
            assignedCsr: csr,
            status: 'Pending',
          });
        } else if (o.type === 'Bulk') {
          // Delivery scheduling
          result.push({
            id: `${o.id}-SLOT`,
            customerName: o.customerName,
            type: o.type,
            sla: addDays(o.date, 2),
            pickupTime: times[(i + 1) % times.length],
            assignedCsr: csr,
            status: o.status,
          });
        } else {
          // Direct: pickup or confirmation
          result.push({
            id: `${o.id}-PICKUP`,
            customerName: o.customerName,
            type: o.type,
            sla: addDays(o.date, 1),
            pickupTime: baseTime,
            assignedCsr: csr,
            status: o.status,
          });
        }
      });
    return result;
  }, [orderType]);

  const dayAppointments = appointments.filter(a => a.sla === selectedDate);

  React.useEffect(() => {
    setPanelOpacity(0);
    const t = setTimeout(() => setPanelOpacity(1), 150);
    return () => clearTimeout(t);
  }, [selectedDate]);

  const products = useMemo(() => {
    const base = selectedAppointment?.id || '';
    const rand = (min: number, max: number) => (Math.floor(Math.random() * (max - min + 1)) + min).toFixed(2);
    return [
      {
        name: 'Boys School Uniform Shirt',
        imageUrl: 'https://via.placeholder.com/72x72?text=IMG',
        size: 'M',
        color: 'Blue',
        basePrice: '$' + rand(20, 40),
        qty: 1,
        deliveryDate: selectedAppointment?.sla || '',
        appointmentDate: selectedAppointment?.sla || '',
        status: 'In Production',
        customizations: [
          { label: 'Text Embroidery', description: 'Chest • “Beaconhouse”', price: '$' + rand(5, 10) },
          { label: 'Image Embroidery', description: 'Left Sleeve • School Crest', price: '$' + rand(8, 15) },
          { label: 'Alteration', description: 'Sleeve Shortening', price: '$' + rand(6, 12) },
          { label: 'Manufacturing Type', description: 'Standard', price: '$' + rand(0, 5) },
        ],
      },
      {
        name: 'Girls Skirt',
        imageUrl: 'https://via.placeholder.com/72x72?text=IMG',
        size: 'S',
        color: 'Gray',
        basePrice: '$' + rand(25, 45),
        qty: 2,
        deliveryDate: selectedAppointment?.sla || '',
        appointmentDate: selectedAppointment?.sla || '',
        status: 'Customization',
        customizations: [
          { label: 'Text Embroidery', description: 'Waistband • “Class VII”', price: '$' + rand(5, 10) },
          { label: 'Image Embroidery', description: 'Hem • School Monogram', price: '$' + rand(8, 15) },
          { label: 'Alteration', description: 'Length Adjustment', price: '$' + rand(6, 12) },
          { label: 'Manufacturing Type', description: 'Premium', price: '$' + rand(10, 18) },
        ],
      },
    ];
  }, [selectedAppointment]);

  return (
    <div className="page-container">
      <PageHeader
        title="Appointment Scheduler"
        subtitle="Manage customer appointments and pickups"
        actions={
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <select className="btn btn-sm" value={masterSetting} onChange={e => setMasterSetting(e.target.value as any)}>
              <option>Standard</option>
              <option>Back to School</option>
              <option>Winter Wonderland</option>
            </select>
            <select className="btn btn-sm" value={orderType} onChange={e => setOrderType(e.target.value)}>
              <option value="all">All Types</option>
              <option value="Direct">Direct</option>
              <option value="Try Before Buy">Try Before Buy</option>
              <option value="Customized">Customized</option>
              <option value="Bulk">Bulk</option>
            </select>
            <input className="btn btn-sm" type="date" value={dateFilter} onChange={e => { setDateFilter(e.target.value); setSelectedDate(e.target.value); }} />
          </div>
        }
      />

      <div className="appointments-grid">
        <div className="card appointments-card">
          <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarIcon size={18} />
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Calendar</h3>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button className={`btn btn-sm ${calendarView === 'month' ? 'btn-primary' : ''}`} onClick={() => setCalendarView('month')}>Month</button>
              <button className={`btn btn-sm ${calendarView === 'week' ? 'btn-primary' : ''}`} onClick={() => setCalendarView('week')}>Week</button>
            </div>
          </div>
          <div className="card-body appointments-body">
            <Calendar view={calendarView} selectedDate={selectedDate} onSelectDate={setSelectedDate} />
          </div>
        </div>
        <div className="card appointments-card">
          <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ListChecks size={18} />
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Appointments for {selectedDate}</h3>
            </div>
            <div className="btn btn-ghost btn-sm" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <SlidersHorizontal size={14} /> Filters
            </div>
          </div>
          <div className="card-body appointments-body" style={{ display: 'grid', gap: 8, transition: 'opacity 200ms', opacity: panelOpacity }}>
            {dayAppointments.map(a => (
              <div key={a.id} className="appointment-item">
                <div className="appointment-col" style={{ lineHeight: 1.2 }}>
                  <div><div className="appointment-text">Order</div><div className="appointment-value">{a.id}</div></div>
                  <div><div className="appointment-text">SLA Date</div><div className="appointment-value">{a.sla}</div></div>
                </div>
                <div className="appointment-col" style={{ lineHeight: 1.2 }}>
                  <div><div className="appointment-text">Customer</div><div className="appointment-value">{a.customerName}</div></div>
                  <div><div className="appointment-text">Pickup Time</div><div className="appointment-value">{a.pickupTime}</div></div>
                </div>
                <div className="appointment-col" style={{ lineHeight: 1.2 }}>
                  <div><div className="appointment-text">Type</div><div className="appointment-value">{a.type}</div></div>
                  <div><div className="appointment-text">CSR</div><div className="appointment-value">{a.assignedCsr}</div></div>
                </div>
                <div className="appointment-actions">
                  <button className="btn btn-ghost btn-sm" onClick={() => setSelectedAppointment(a)}>View</button>
                  <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedAppointment(a); setRescheduleOpen(true); }}>Reschedule</button>
                  <button className="btn btn-danger btn-sm" onClick={() => { setSelectedAppointment(a); setCancelOpen(true); }}>Cancel</button>
                </div>
              </div>
            ))}
            {dayAppointments.length === 0 && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#64748B' }}>
                No appointments scheduled for selected date.
              </div>
            )}
          </div>
        </div>
      </div>

      <DetailDrawer isOpen={!!selectedAppointment} onClose={() => setSelectedAppointment(null)} title={selectedAppointment ? `Order ${selectedAppointment.id}` : 'Order Detail'}>
        {selectedAppointment && (
          <div style={{ display: 'grid', gap: 16 }}>
            <div className="detail-row"><span className="detail-label">Customer</span><span className="detail-value">{selectedAppointment.customerName}</span></div>
            <div className="detail-row"><span className="detail-label">Order Type</span><span className="detail-value">{selectedAppointment.type}</span></div>
            <div className="detail-row"><span className="detail-label">SLA Date</span><span className="detail-value">{selectedAppointment.sla}</span></div>
            <div className="detail-row"><span className="detail-label">Pickup Time</span><span className="detail-value">{selectedAppointment.pickupTime}</span></div>
            <div className="detail-row"><span className="detail-label">Assigned CSR</span><span className="detail-value">{selectedAppointment.assignedCsr}</span></div>
            <div className="product-section-title">Product & Customization Details</div>
            <div style={{ display: 'grid', gap: 12 }}>
              {products.map((p, i) => {
                const isOpen = !!expanded[i];
                const toggle = () => setExpanded(prev => ({ ...prev, [i]: !isOpen }));
                return (
                  <div key={i} className="product-card">
                    <div className="product-header">
                      <div className="product-left">
                        <img src={p.imageUrl} alt={p.name} className="product-thumb" />
                        <div className="product-title-row">
                          <button className="product-toggle" onClick={toggle}>
                            {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                            <span className="product-name">{p.name}</span>
                          </button>
                          <div className="product-badges">
                            <span className="badge" style={{ background: '#DBEAFE', color: '#1D4ED8' }}>{p.status}</span>
                          </div>
                        </div>
                      </div>
                      <div className="product-meta-grid">
                        <div><div className="appointment-text">Size</div><div className="appointment-value">{p.size}</div></div>
                        <div><div className="appointment-text">Color</div><div className="appointment-value">{p.color}</div></div>
                        <div><div className="appointment-text">Base Price</div><div className="appointment-value">{p.basePrice}</div></div>
                        <div><div className="appointment-text">Quantity</div><div className="appointment-value">{p.qty}</div></div>
                        <div><div className="appointment-text">Delivery Date</div><div className="appointment-value">{p.deliveryDate || '—'}</div></div>
                        <div><div className="appointment-text">Appointment Date</div><div className="appointment-value">{p.appointmentDate || '—'}</div></div>
                      </div>
                    </div>
                    <div className="product-divider" />
                    {isOpen && (
                      <div className="customization-list">
                        {p.customizations.map((c, idx) => (
                          <div key={idx} className="customization-row">
                            <div className="customization-label">{c.label}</div>
                            <div className="customization-desc">{c.description}</div>
                            <div className="customization-price">{c.price}</div>
                            <button className="btn btn-ghost btn-sm customization-edit"><Edit size={14} /> Edit</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </DetailDrawer>
      <DetailDrawer isOpen={rescheduleOpen} onClose={() => setRescheduleOpen(false)} title="Reschedule Appointment">
        <div style={{ display: 'grid', gap: 12 }}>
          <input className="form-input" type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
          <select className="form-select" defaultValue="10:00">
            {['09:00','10:00','11:00','12:00','14:00','15:00','16:00'].map(t => <option key={t}>{t}</option>)}
          </select>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setRescheduleOpen(false)}>Cancel</button>
            <button className="btn btn-primary btn-sm" onClick={() => setRescheduleOpen(false)}>Save</button>
          </div>
        </div>
      </DetailDrawer>
      <DetailDrawer isOpen={cancelOpen} onClose={() => setCancelOpen(false)} title="Cancel Appointment">
        <div style={{ display: 'grid', gap: 12 }}>
          <textarea className="form-textarea" rows={3} placeholder="Reason (optional)"></textarea>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setCancelOpen(false)}>Close</button>
            <button className="btn btn-danger btn-sm" onClick={() => setCancelOpen(false)}>Confirm Cancel</button>
          </div>
        </div>
      </DetailDrawer>
    </div>
  );
}

function Calendar({ view, selectedDate, onSelectDate }: { view: 'month'|'week', selectedDate: string, onSelectDate: (d: string) => void }) {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const firstOfMonth = new Date(year, month, 1);
  const startDay = firstOfMonth.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = new Date().toISOString().slice(0,10);
  const dates: string[] = [];
  for (let i = 0; i < startDay; i++) dates.push('');
  for (let d = 1; d <= daysInMonth; d++) dates.push(new Date(year, month, d).toISOString().slice(0,10));
  const rows: string[][] = [];
  for (let i = 0; i < dates.length; i += 7) rows.push(dates.slice(i, i + 7));
  if (view === 'week') {
    const base = selectedDate ? new Date(selectedDate) : today;
    const day = base.getDay();
    const weekStart = new Date(base);
    weekStart.setDate(base.getDate() - day);
    const weekDates = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + i);
      return d.toISOString().slice(0,10);
    });
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(s => <div key={s} style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'center' }}>{s}</div>)}
        {weekDates.map(d => (
          <div key={d} onClick={() => onSelectDate(d)} style={{ padding: 10, border: '1px solid #E2E8F0', borderRadius: 10, minHeight: 64, cursor: 'pointer', background: d === todayStr ? '#EEF2FF' : '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 700, color: '#0F172A' }}>{parseInt(d.split('-')[2], 10)}</span>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
      {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(s => <div key={s} style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'center' }}>{s}</div>)}
      {rows.flat().map((d, i) => {
        const isEmpty = d === '';
        const dateNum = !isEmpty ? parseInt(d.split('-')[2], 10) : '';
        return (
          <div key={i} onClick={() => !isEmpty && onSelectDate(d)} style={{ padding: 10, border: '1px solid #E2E8F0', borderRadius: 10, minHeight: 64, background: d === todayStr ? '#EEF2FF' : '#FFFFFF', cursor: isEmpty ? 'default' : 'pointer', opacity: isEmpty ? 0.4 : 1 }}>
            {!isEmpty && <span style={{ fontWeight: 700, color: '#0F172A' }}>{dateNum}</span>}
          </div>
        );
      })}
    </div>
  );
}
