import React, { useMemo, useState } from 'react';
import { ShoppingBag, UserCheck, CheckCircle, AlertOctagon, Calendar as CalendarIcon, Plus, Truck } from 'lucide-react';
import { PageHeader, KPICard, DataTable, DetailDrawer, FulfillmentTag } from '../../components/SharedComponents';
import { orders } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function CSRDashboard() {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [newOrderOpen, setNewOrderOpen] = useState<boolean>(false);
  const [selectedRow, setSelectedRow] = useState<any | null>(null);
  const assignedList = useMemo(() => orders.filter(o => o.status === 'Assigned'), []);
  const [showAssignedReminder, setShowAssignedReminder] = useState<boolean>(false);
  React.useEffect(() => {
    const handler = () => setShowAssignedReminder(s => !s);
    window.addEventListener('csr:toggleAssignedReminder', handler as any);
    return () => window.removeEventListener('csr:toggleAssignedReminder', handler as any);
  }, []);
  const [calendarView, setCalendarView] = useState<'month'|'week'>('month');
  const [calendarMonth, setCalendarMonth] = useState<number>(new Date().getMonth());
  const [calendarYear, setCalendarYear] = useState<number>(new Date().getFullYear());
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [tasks, setTasks] = useState<any[]>([
    { id: 1, title: 'Call customer for TBYB', priority: 'High', due: '2026-02-18', assignee: 'Jane', status: 'Pending' },
    { id: 2, title: 'Confirm delivery slot', priority: 'Medium', due: '2026-02-19', assignee: 'John', status: 'In Progress' },
    { id: 3, title: 'Close escalation ORD-1005', priority: 'High', due: '2026-02-16', assignee: 'Sara', status: 'Pending' },
  ]);

  const today = new Date().toISOString().slice(0,10);
  const counts = useMemo(() => {
    const newOrders = orders.filter(o => o.status === 'New').length;
    const todaysPickups = orders.filter(o => o.status === 'Assigned' && o.date === today).length;
    const activeDeliveries = orders.filter(o => ['Pending','Shipped'].includes(o.status)).length;
    const escalations = orders.filter(o => o.status === 'Escalated').length;
    return { new: newOrders, pickups: todaysPickups, activeDeliveries, escalated: escalations };
  }, [today]);

  const filtered = useMemo(() => orders.filter(o => {
    const statusOk = statusFilter === 'all' ? true : o.status === statusFilter;
    const typeOk = typeFilter === 'all' ? true : o.type === typeFilter;
    return statusOk && typeOk;
  }), [statusFilter, typeFilter]);

  const monthlyPerformance = [
    { month: 'Jan', total: 400, refunds: 25 },
    { month: 'Feb', total: 320, refunds: 12 },
    { month: 'Mar', total: 280, refunds: 48 },
    { month: 'Apr', total: 310, refunds: 22 },
    { month: 'May', total: 270, refunds: 30 },
    { month: 'Jun', total: 330, refunds: 18 },
  ];
  const orderMix = [
    { month: 'Jan', direct: 110, tbyb: 120, customized: 90, bulk: 60 },
    { month: 'Feb', direct: 90, tbyb: 110, customized: 80, bulk: 40 },
    { month: 'Mar', direct: 130, tbyb: 160, customized: 100, bulk: 80 },
    { month: 'Apr', direct: 120, tbyb: 140, customized: 90, bulk: 60 },
    { month: 'May', direct: 100, tbyb: 150, customized: 90, bulk: 50 },
  ];
  const columns = [
    { key: 'id', label: 'Order ID', render: (row: any) => {
      const fulfillment = row.fulfillment ||
        (row.deliveryDate || row.trackingNo || row.status === 'Shipped' ? 'Delivery' : 'In-Store Pick-Up');
      const subTags: string[] = [];
      if (typeof row.type === 'string' && row.type.toLowerCase().includes('try before')) subTags.push('TBYB');
      if (row.contactless === 'Yes' || row.contactless === true) subTags.push('CONTACTLESS');
      if (row.specialServices === 'Yes' || row.specialServices === true) subTags.push('SPECIAL SERVICES');
      return (
        <div className="orderid-with-tag">
          <span style={{ fontWeight: 700 }}>{row.id}</span>
          <div className="tag-row">
            <FulfillmentTag type={fulfillment} />
            {subTags.map((t, i) => <span key={i} className="fulfillment-tag">{t}</span>)}
          </div>
        </div>
      );
    }},
    { key: 'customerName', label: 'Customer Name' },
    { key: 'type', label: 'Order Type' },
    { key: 'status', label: 'Status',
      render: (row: any) => <span className={`badge ${row.status === 'Delivered' ? 'badge-dispatched' : row.status === 'Escalated' ? 'badge-failed' : 'badge-pending'}`}>{row.status}</span>
    },
    { key: 'assignedCsr', label: 'Assigned CSR' },
    { key: 'paymentStatus', label: 'Payment Status' },
    { key: 'date', label: 'Date' },
    { key: 'actions', label: 'Action', render: () => <button className="btn btn-ghost btn-sm">View</button> }
  ];

  const assignedData = useMemo(() => orders.filter(o => o.status === 'Assigned'), []);
  const assignedColumns = columns.filter((c: any) => c.key !== 'actions');

  return (
    <div className="page-container">
      <PageHeader
        title="CSR Dashboard"
        subtitle="Customer Service operations overview and order management"
      />

      {showAssignedReminder && (
        <div style={{ marginBottom: 16, padding: '12px 16px', borderRadius: 12, border: '1px solid #FCD34D', background: '#FEF3C7', display: 'flex', alignItems: 'center', gap: 12 }}>
          <AlertOctagon size={18} style={{ color: '#B45309' }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 700, color: '#7C2D12' }}>Assigned Orders Reminder</div>
            <div style={{ fontSize: '0.85rem', color: '#9A3412' }}>{assignedList.length} assigned orders require follow‑up.</div>
            {assignedList.length > 0 && (
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 6 }}>
                {assignedList.slice(0, 3).map(o => (
                  <span key={o.id} className="badge" style={{ background: '#FFF7ED', color: '#9A3412' }}>{o.id} • {o.type} • {o.assignedCsr}</span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="kpi-grid">
        <KPICard title="New Orders" value={counts.new.toString()} icon={ShoppingBag} color="blue" change="+4 vs yesterday" changeType="positive" />
        <KPICard title="Today's Pickups" value={counts.pickups.toString()} icon={UserCheck} color="purple" change="+12% this week" changeType="positive" />
        <KPICard title="Active Deliveries" value={counts.activeDeliveries.toString()} icon={Truck} color="green" change="+8.5%" changeType="positive" />
        <KPICard title="Escalations" value={counts.escalated.toString()} icon={AlertOctagon} color="red" change="+2 urgent" changeType="negative" />
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, alignItems: 'start', marginTop: 16 }}>
        <div className="card">
          <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarIcon size={18} />
              <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>Upcoming Schedule</h3>
            </div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
              <select className="btn btn-sm" value={calendarMonth} onChange={e => setCalendarMonth(parseInt(e.target.value, 10))}>
                {Array.from({ length: 12 }).map((_, i) => <option key={i} value={i}>{new Date(2000, i, 1).toLocaleString(undefined, { month: 'long' })}</option>)}
              </select>
              <input className="btn btn-sm" type="number" value={calendarYear} onChange={e => setCalendarYear(parseInt(e.target.value || '0', 10) || new Date().getFullYear())} style={{ width: 90 }} />
              <button className="btn btn-ghost btn-sm" onClick={() => { const d = new Date(); setCalendarMonth(d.getMonth()); setCalendarYear(d.getFullYear()); setSelectedDate(d.toISOString().slice(0,10)); }}>Today</button>
              <button className={`btn btn-sm ${calendarView === 'month' ? 'btn-primary' : ''}`} onClick={() => setCalendarView('month')}>Month</button>
              <button className={`btn btn-sm ${calendarView === 'week' ? 'btn-primary' : ''}`} onClick={() => setCalendarView('week')}>Week</button>
              <button className="btn btn-primary btn-sm" onClick={() => alert('Add Event')}>
                <Plus size={16} /> Add Event
              </button>
            </div>
          </div>
          <div className="card-body">
            <Calendar
              view={calendarView}
              year={calendarYear}
              month={calendarMonth}
              selectedDate={selectedDate}
              onSelectDate={(d: string) => setSelectedDate(d)}
            />
            <div style={{ marginTop: 12, display: 'flex', gap: 12, flexWrap: 'wrap', fontSize: '0.85rem' }}>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, background: '#3B82F6', borderRadius: 3, marginRight: 6 }} /> Orders</span>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, background: '#22C55E', borderRadius: 3, marginRight: 6 }} /> Delivery Dates</span>
              <span><span style={{ display: 'inline-block', width: 10, height: 10, background: '#EF4444', borderRadius: 3, marginRight: 6 }} /> Escalations</span>
            </div>
            {selectedDate && (
              <div style={{ marginTop: 12, border: '1px solid #E2E8F0', borderRadius: 12, padding: 12, background: '#F8FAFC' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
                  <div style={{ fontWeight: 700 }}>Details for {selectedDate}</div>
                  <button className="btn btn-ghost btn-sm" onClick={() => setSelectedDate(null)}>Close</button>
                </div>
                <div style={{ display: 'grid', gap: 8 }}>
                  {orders.filter(o => o.date === selectedDate).map(o => (
                    <div key={o.id} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: 8, alignItems: 'center', background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 10, padding: 8 }}>
                      <div><div style={{ color: '#64748B', fontSize: 12 }}>Order</div><div style={{ fontWeight: 700 }}>{o.id}</div></div>
                      <div><div style={{ color: '#64748B', fontSize: 12 }}>Customer</div><div style={{ fontWeight: 700 }}>{o.customerName}</div></div>
                      <div><div style={{ color: '#64748B', fontSize: 12 }}>{o.type === 'Customized' ? 'Visit Date' : 'Delivery Date'}</div><div style={{ fontWeight: 700 }}>{o.date}</div></div>
                      <div>{renderStatusBadge(o.status)}</div>
                    </div>
                  ))}
                  {orders.filter(o => o.date === selectedDate).length === 0 && (
                    <div style={{ color: '#64748B', fontSize: '0.9rem' }}>No items for this date.</div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="card">
          <div className="card-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>My Tasks</h3>
            <button className="btn btn-primary btn-sm" onClick={() => setTasks(t => [...t, { id: Date.now(), title: 'New Task', priority: 'Low', due: new Date().toISOString().slice(0,10), assignee: 'Me', status: 'Pending' }])}><Plus size={16} /> Add Task</button>
          </div>
          <div className="card-body" style={{ display: 'grid', gap: 10 }}>
            {tasks.map(task => (
              <div key={task.id} style={{ border: '1px solid #E2E8F0', borderRadius: 10, padding: 10, background: '#FFFFFF' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <input type="checkbox" checked={task.status === 'Completed'} onChange={e => setTasks(ts => ts.map(t => t.id === task.id ? { ...t, status: e.target.checked ? 'Completed' : 'Pending' } : t))} />
                    <div style={{ fontWeight: 600, textDecoration: task.status === 'Completed' ? 'line-through' : 'none' }}>{task.title}</div>
                  </div>
                  <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 12, color: '#fff', background: task.priority === 'High' ? '#EF4444' : task.priority === 'Medium' ? '#F59E0B' : '#3B82F6' }}>{task.priority}</span>
                </div>
                <div style={{ display: 'flex', gap: 12, marginTop: 6, alignItems: 'center' }}>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Due: {task.due}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>Assigned: {task.assignee}</div>
                  <select className="btn btn-sm" value={task.status} onChange={e => setTasks(ts => ts.map(t => t.id === task.id ? { ...t, status: e.target.value } : t))}>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                  </select>
                  {task.status === 'Completed' && <span className="badge" style={{ background: '#22C55E', color: '#fff' }}>Completed</span>}
                  {task.status === 'In Progress' && <span className="badge" style={{ background: '#F59E0B', color: '#fff' }}>In Progress</span>}
                  {task.status === 'Pending' && <span className="badge" style={{ background: '#94A3B8', color: '#fff' }}>Pending</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Products section removed as requested */}
      <SimpleOrderModal isOpen={newOrderOpen} onClose={() => setNewOrderOpen(false)} onSubmit={() => setNewOrderOpen(false)} />

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Monthly Performance</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyPerformance}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="total" name="Total Orders" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="refunds" name="Refunds" fill="#EF4444" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="chart-card">
          <h3>Order Mix</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={orderMix}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="direct" stackId="a" name="Direct" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="tbyb" stackId="a" name="Try Before You Buy" fill="#8B5CF6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="customized" stackId="a" name="Customized" fill="#22C55E" radius={[4, 4, 0, 0]} />
              <Bar dataKey="bulk" stackId="a" name="Bulk" fill="#F59E0B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card" style={{ marginTop: 16 }}>
        <div className="card-header">
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>All asigned orders table</h3>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={assignedColumns}
            data={assignedData}
            searchPlaceholder="Search assigned orders..."
            showFilters={true}
            onRowClick={r => setSelectedRow(r)}
          />
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>All order</h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-primary btn-sm" onClick={() => setNewOrderOpen(true)}>
              New Order
            </button>
            <select className="btn btn-sm" value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="New">New</option>
              <option value="Assigned">Assigned</option>
              <option value="Delivered">Delivered</option>
              <option value="Escalated">Escalated</option>
              <option value="Pending">Pending</option>
              <option value="Shipped">Shipped</option>
            </select>
            <select className="btn btn-sm" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
              <option value="all">All Types</option>
              <option value="Direct">Direct</option>
              <option value="Try Before Buy">Try Before Buy</option>
              <option value="Customized">Customized</option>
              <option value="Bulk">Bulk</option>
            </select>
          </div>
        </div>
        <div className="card-body" style={{ padding: 0 }}>
          <DataTable
            columns={columns}
            data={filtered}
            searchPlaceholder="Search by Customer or ID..."
            showFilters={false}
            onRowClick={r => setSelectedRow(r)}
          />
        </div>
      </div>
      <DetailDrawer isOpen={!!selectedRow} onClose={() => setSelectedRow(null)} title={selectedRow ? `Order ${selectedRow.id}` : 'Order Detail'}>
        {selectedRow && (
          <div>
            {[
              ['Order ID', selectedRow.id],
              ['Customer Name', selectedRow.customerName],
              ['Order Type', selectedRow.type],
              ['Status', selectedRow.status],
              ['Assigned CSR', selectedRow.assignedCsr],
              ['Payment Status', selectedRow.paymentStatus],
              ['Created Date', selectedRow.date]
            ].map(([l, v], i) => (
              <div className="detail-row" key={i}>
                <span className="detail-label">{l}</span>
                <span className="detail-value">{v as string}</span>
              </div>
            ))}
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}

function renderStatusBadge(status: string) {
  const map: Record<string, { bg: string; label: string }> = {
    'New': { bg: '#3B82F6', label: 'New Order' },
    'Assigned': { bg: '#F59E0B', label: 'Assigned' },
    'Delivered': { bg: '#22C55E', label: 'Delivered' },
    'Escalated': { bg: '#EF4444', label: 'Escalation' },
    'Pending': { bg: '#94A3B8', label: 'Pending' },
    'Shipped': { bg: '#0EA5E9', label: 'Shipped' },
  };
  const s = map[status] || { bg: '#94A3B8', label: status };
  return <span className="badge" style={{ background: s.bg, color: '#fff' }}>{s.label}</span>;
}

function Calendar({ view, year, month, selectedDate, onSelectDate }: { view: 'month'|'week', year: number, month: number, selectedDate: string | null, onSelectDate: (d: string) => void }) {
  const firstOfMonth = new Date(year, month, 1);
  const startDay = firstOfMonth.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = new Date().toISOString().slice(0,10);
  const dates: string[] = [];
  for (let i = 0; i < startDay; i++) dates.push('');
  for (let d = 1; d <= daysInMonth; d++) {
    const ds = new Date(year, month, d).toISOString().slice(0,10);
    dates.push(ds);
  }
  const rows: string[][] = [];
  for (let i = 0; i < dates.length; i += 7) rows.push(dates.slice(i, i + 7));
  const getDotColor = (date: string) => {
    if (!date) return null;
    const items = orders.filter(o => o.date === date);
    if (items.find(i => i.status === 'Escalated')) return '#EF4444';
    if (items.find(i => i.status === 'Delivered')) return '#22C55E';
    if (items.length > 0) return '#3B82F6';
    return null;
  };
  if (view === 'week') {
    const base = selectedDate ? new Date(selectedDate) : new Date(year, month, 1);
    const day = base.getDay();
    const weekStart = new Date(base);
    weekStart.setDate(base.getDate() - day);
    const weekDates = Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(weekStart);
      d.setDate(weekStart.getDate() + i);
      return d.toISOString().slice(0,10);
    });
    return (
      <div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
          {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(s => <div key={s} style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'center' }}>{s}</div>)}
          {weekDates.map(d => {
            const dateNum = d ? parseInt(d.split('-')[2], 10) : '';
            const dot = getDotColor(d);
            return (
              <div key={d} onClick={() => d && onSelectDate(d)} style={{ padding: 10, border: '1px solid #E2E8F0', borderRadius: 10, minHeight: 64, cursor: d ? 'pointer' : 'default', background: d === todayStr ? '#EEF2FF' : '#FFFFFF' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: '#0F172A' }}>{dateNum}</span>
                  {dot && <span style={{ width: 8, height: 8, background: dot, borderRadius: 999 }} />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  return (
    <div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(s => <div key={s} style={{ fontSize: 12, color: 'var(--text-secondary)', textAlign: 'center' }}>{s}</div>)}
        {rows.flat().map((d, i) => {
          const isEmpty = d === '';
          const dateNum = !isEmpty ? parseInt(d.split('-')[2], 10) : '';
          const dot = getDotColor(d);
          return (
            <div key={i} onClick={() => !isEmpty && onSelectDate(d)} style={{ padding: 10, border: '1px solid #E2E8F0', borderRadius: 10, minHeight: 64, background: d === todayStr ? '#EEF2FF' : '#FFFFFF', cursor: isEmpty ? 'default' : 'pointer', opacity: isEmpty ? 0.4 : 1 }}>
              {!isEmpty && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, color: '#0F172A' }}>{dateNum}</span>
                  {dot && <span style={{ width: 8, height: 8, background: dot, borderRadius: 999 }} />}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function NewOrderModal({ isOpen, onClose, onSubmit }: { isOpen: boolean, onClose: () => void, onSubmit: (data: any) => void }) {
  const csrUsers = Array.from(new Set(orders.map(o => o.assignedCsr).filter(n => n && n !== '—')));
  const [orderId] = useState<string>(`ORD-${Math.floor(1000 + Math.random() * 9000)}`);
  const [customerName, setCustomerName] = useState<string>('');
  const [orderType, setOrderType] = useState<string>('Direct');
  const [orderDate, setOrderDate] = useState<string>('');
  const [orderAmount, setOrderAmount] = useState<string>('');
  const [telephone, setTelephone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [status, setStatus] = useState<string>('New');
  const [csrId, setCsrId] = useState<string>('');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [escalationReason, setEscalationReason] = useState<string>('');
  const [paymentStatus, setPaymentStatus] = useState<string>('Pending');
  const [refundReason, setRefundReason] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [createdBy] = useState<string>('Customer Service');
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string>(new Date().toISOString());
  const [errors, setErrors] = useState<{[k:string]: string}>({});

  if (!isOpen) return null;

  const emailValid = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());
  const phoneValid = (v: string) => /^\+?[\d\s().-]{7,}$/.test(v.trim());

  const validate = () => {
    const e: {[k:string]: string} = {};
    if (!customerName.trim()) e.customerName = 'Required';
    if (!orderType.trim()) e.orderType = 'Required';
    if (!orderDate.trim()) e.orderDate = 'Required';
    if (!orderAmount.trim() || Number(orderAmount) <= 0) e.orderAmount = 'Required';
    if (telephone.trim() && !phoneValid(telephone)) e.telephone = 'Invalid phone';
    if (email.trim() && !emailValid(email)) e.email = 'Invalid email';
    if (!status.trim()) e.status = 'Required';
    if (status !== 'New' && !csrId.trim()) e.csrId = 'CSR required';
    if (status === 'Delivered' && !deliveryDate.trim()) e.deliveryDate = 'Required';
    if (status === 'Escalated' && !escalationReason.trim()) e.escalationReason = 'Required';
    if (paymentStatus === 'Refunded' && !refundReason.trim()) e.refundReason = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onSubmit({
      orderId,
      customerName,
      orderType,
      orderDate,
      orderAmount: Number(orderAmount),
      telephone: telephone || null,
      email: email || null,
      status,
      csr_id: status === 'New' ? null : csrId,
      deliveryDate: status === 'Delivered' ? deliveryDate : null,
      escalationReason: status === 'Escalated' ? escalationReason : null,
      paymentStatus,
      refundReason: paymentStatus === 'Refunded' ? refundReason : null,
      notes,
      createdBy,
      lastUpdatedAt
    });
  };

  const grid2 = { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 } as const;
  const sectionTitle = { fontWeight: 700, color: 'var(--text-primary)' } as const;
  const req = <span style={{ color: '#D10000' }}>*</span>;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Create New Order</h3>
          <button className="btn-ghost btn-sm" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'grid', gap: 24 }}>
            <div style={sectionTitle}>Basic Details</div>
            <div style={grid2}>
              <div className="form-group">
                <label className="form-label">Order ID {req}</label>
                <input className="form-input" value={orderId} readOnly />
              </div>
              <div className="form-group">
                <label className="form-label">Customer Name {req}</label>
                <input className="form-input" value={customerName} onChange={e => { setCustomerName(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} placeholder="Customer full name" />
                {errors.customerName && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.customerName}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Order Type {req}</label>
                <select className="form-select" value={orderType} onChange={e => { setOrderType(e.target.value); setLastUpdatedAt(new Date().toISOString()); }}>
                  <option value="Direct">Direct</option>
                  <option value="Try Before Buy">Try Before You Buy</option>
                  <option value="Customized">Customized</option>
                  <option value="Bulk">Bulk</option>
                </select>
                {errors.orderType && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.orderType}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Order Date {req}</label>
                <input className="form-input" type="date" value={orderDate} onChange={e => { setOrderDate(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} />
                {errors.orderDate && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.orderDate}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Order Amount {req}</label>
                <input className="form-input" type="number" value={orderAmount} onChange={e => { setOrderAmount(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} placeholder="USD" />
                {errors.orderAmount && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.orderAmount}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Customer Phone</label>
                <input className="form-input" value={telephone} onChange={e => { setTelephone(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} placeholder="+1 555-123-4567" />
                {errors.telephone && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.telephone}</div>}
              </div>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Customer Email</label>
                <input className="form-input" value={email} onChange={e => { setEmail(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} placeholder="name@example.com" />
                {errors.email && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.email}</div>}
              </div>
            </div>

            <div style={sectionTitle}>Assignment Details</div>
            <div style={grid2}>
              <div className="form-group">
                <label className="form-label">Order Status {req}</label>
                <select className="form-select" value={status} onChange={e => { setStatus(e.target.value); if (e.target.value === 'New') setCsrId(''); setLastUpdatedAt(new Date().toISOString()); }}>
                  <option>New</option>
                  <option>Assigned</option>
                  <option>Delivered</option>
                  <option>Escalated</option>
                </select>
                {errors.status && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.status}</div>}
              </div>
              {status !== 'New' && (
                <div className="form-group">
                  <label className="form-label">Assign CSR {req}</label>
                  <select className="form-select" value={csrId} onChange={e => { setCsrId(e.target.value); setLastUpdatedAt(new Date().toISOString()); }}>
                    <option value="">Select CSR</option>
                    {csrUsers.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                  {errors.csrId && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.csrId}</div>}
                </div>
              )}
              {status === 'Delivered' && (
                <div className="form-group">
                  <label className="form-label">Delivery Date {req}</label>
                  <input className="form-input" type="date" value={deliveryDate} onChange={e => { setDeliveryDate(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} />
                  {errors.deliveryDate && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.deliveryDate}</div>}
                </div>
              )}
              {status === 'Escalated' && (
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Escalation Reason {req}</label>
                  <textarea className="form-textarea" rows={3} value={escalationReason} onChange={e => { setEscalationReason(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} placeholder="Describe escalation reason"></textarea>
                  {errors.escalationReason && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.escalationReason}</div>}
                </div>
              )}
            </div>

            <div style={sectionTitle}>Payment Details</div>
            <div style={grid2}>
              <div className="form-group">
                <label className="form-label">Payment Status {req}</label>
                <select className="form-select" value={paymentStatus} onChange={e => { setPaymentStatus(e.target.value); setRefundReason(''); setLastUpdatedAt(new Date().toISOString()); }}>
                  <option>Pending</option>
                  <option>Paid</option>
                  <option>Refunded</option>
                </select>
              </div>
              {paymentStatus === 'Refunded' && (
                <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                  <label className="form-label">Refund Reason {req}</label>
                  <textarea className="form-textarea" rows={2} value={refundReason} onChange={e => { setRefundReason(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} placeholder="Reason for refund"></textarea>
                  {errors.refundReason && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.refundReason}</div>}
                </div>
              )}
            </div>

            <div style={sectionTitle}>Additional Information</div>
            <div style={grid2}>
              <div className="form-group" style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Notes / Remarks</label>
                <textarea className="form-textarea" rows={3} value={notes} onChange={e => { setNotes(e.target.value); setLastUpdatedAt(new Date().toISOString()); }} placeholder="Any specific instructions"></textarea>
              </div>
              <div className="form-group">
                <label className="form-label">Created By</label>
                <input className="form-input" value={createdBy} readOnly />
              </div>
              <div className="form-group">
                <label className="form-label">Last Updated At</label>
                <input className="form-input" value={lastUpdatedAt} readOnly />
              </div>
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit}>Create Order</button>
        </div>
      </div>
    </div>
  );
}

function SimpleOrderModal({ isOpen, onClose, onSubmit }: { isOpen: boolean, onClose: () => void, onSubmit: (data: any) => void }) {
  const csrUsers = Array.from(new Set(orders.map(o => o.assignedCsr).filter(n => n && n !== '—')));
  const [orderId, setOrderId] = useState<string>(`ORD-${Math.floor(1000 + Math.random() * 9000)}`);
  const [customerName, setCustomerName] = useState<string>('');
  const [orderType, setOrderType] = useState<string>('Direct');
  const [status, setStatus] = useState<string>('New');
  const [csrId, setCsrId] = useState<string>('');
  const [paymentStatus, setPaymentStatus] = useState<string>('Pending');
  const [createdDate, setCreatedDate] = useState<string>('');
  const [deliveryDate, setDeliveryDate] = useState<string>('');
  const [errors, setErrors] = useState<{[k:string]: string}>({});

  React.useEffect(() => {
    if (isOpen) {
      const ids = new Set(orders.map(o => o.id));
      let nextId = '';
      do { nextId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`; } while (ids.has(nextId));
      setOrderId(nextId);
      setCustomerName('');
      setOrderType('Direct');
      setStatus('New');
      setCsrId('');
      setPaymentStatus('Pending');
      setCreatedDate(new Date().toISOString().slice(0, 10));
      setDeliveryDate('');
      setErrors({});
    }
  }, [isOpen]);
  React.useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow || '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const validate = () => {
    const e: {[k:string]: string} = {};
    if (!customerName.trim()) e.customerName = 'Required';
    if (!orderType.trim()) e.orderType = 'Required';
    if (!status.trim()) e.status = 'Required';
    if (!paymentStatus.trim()) e.paymentStatus = 'Required';
    if (!createdDate.trim()) e.createdDate = 'Required';
    if (createdDate && new Date(createdDate) > new Date()) e.createdDate = 'Cannot be future date';
    if (status === 'Assigned' && !csrId.trim()) e.csrId = 'CSR required';
    if (orderType === 'Customized') {
      if (!deliveryDate.trim()) e.deliveryDate = 'Required';
      const today = new Date(); today.setHours(0,0,0,0);
      if (deliveryDate && new Date(deliveryDate) <= today) e.deliveryDate = 'Must be a future date';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    onSubmit({
      orderId,
      customerName,
      orderType,
      status,
      csr_id: status === 'New' ? null : csrId,
      paymentStatus,
      createdDate,
      deliveryDate: orderType === 'Customized' ? deliveryDate : null,
    });
    alert('Order created successfully');
  };

  const grid2 = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 } as const;
  const req = <span style={{ color: '#D10000' }}>*</span>;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Create New Order</h3>
          <button className="btn-ghost btn-sm" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'grid', gap: 16 }}>
            <div style={grid2}>
              <div className="form-group">
                <label className="form-label">Order ID {req}</label>
                <input className="form-input" value={orderId} readOnly />
              </div>
              <div className="form-group">
                <label className="form-label">Customer Name {req}</label>
                <input className="form-input" value={customerName} onChange={e => setCustomerName(e.target.value)} placeholder="Customer full name" />
                {errors.customerName && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.customerName}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Order Type {req}</label>
                <select className="form-select" value={orderType} onChange={e => setOrderType(e.target.value)}>
                  <option value="Direct">Direct</option>
                  <option value="Try Before Buy">Try Before You Buy</option>
                  <option value="Customized">Customized</option>
                  <option value="Bulk">Bulk</option>
                </select>
                {errors.orderType && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.orderType}</div>}
              </div>
              {orderType === 'Customized' && (
                <div className="form-group">
                  <label className="form-label">Delivery / Visit Date {req}</label>
                  <input className="form-input" type="date" value={deliveryDate} min={new Date(Date.now() + 24*60*60*1000).toISOString().slice(0,10)} onChange={e => setDeliveryDate(e.target.value)} />
                  {errors.deliveryDate && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.deliveryDate}</div>}
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Status {req}</label>
                <select className="form-select" value={status} onChange={e => { setStatus(e.target.value); if (e.target.value === 'New') setCsrId(''); }}>
                  <option>New</option>
                  <option>Assigned</option>
                  <option>Delivered</option>
                  <option>Escalated</option>
                </select>
                {errors.status && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.status}</div>}
              </div>
              {status !== 'New' && (
                <div className="form-group">
                  <label className="form-label">Assign CSR {req}</label>
                  <select className="form-select" value={csrId} onChange={e => setCsrId(e.target.value)}>
                    <option value="">Select CSR</option>
                    {csrUsers.map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                  {errors.csrId && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.csrId}</div>}
                </div>
              )}
              <div className="form-group">
                <label className="form-label">Payment Status {req}</label>
                <select className="form-select" value={paymentStatus} onChange={e => setPaymentStatus(e.target.value)}>
                  <option>Pending</option>
                  <option>Paid</option>
                  <option>Refunded</option>
                </select>
                {errors.paymentStatus && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.paymentStatus}</div>}
              </div>
              <div className="form-group">
                <label className="form-label">Order Date {req}</label>
                <input className="form-input" type="date" value={createdDate} max={new Date().toISOString().slice(0,10)} onChange={e => setCreatedDate(e.target.value)} />
                {errors.createdDate && <div style={{ color: '#EF4444', fontSize: 12 }}>{errors.createdDate}</div>}
              </div>
              {/* Delivery date shown only for Customized in Order Info section */}
            </div>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submit}>Save Order</button>
        </div>
      </div>
    </div>
  );
}
