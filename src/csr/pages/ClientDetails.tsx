import React, { useEffect, useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PageHeader } from '../../components/SharedComponents'
import { orders } from '../data/mockData'
import { User, ShoppingCart, Calendar as CalendarIcon, Pencil, Cog, RotateCcw, MessageSquare, MapPin, CreditCard } from 'lucide-react'

export default function CSRClientDetails() {
  const { name } = useParams()
  const clientName = decodeURIComponent(name || '')
  const currentRole: 'CSR' | 'Admin' | 'Warehouse' | 'Embroidery Manager' | 'Manufacturing Manager' = 'CSR'
  const userOrders = useMemo(() => orders.filter((o: any) => o.customerName === clientName), [clientName])

  const stats = useMemo(() => {
    const total = userOrders.length
    const active = userOrders.filter((o: any) => !['Delivered','Cancelled','Refunded','Returned'].includes(o.status)).length
    const custom = userOrders.filter((o: any) => ['Try Before Buy','Customized'].includes(o.type)).length
    const refunded = userOrders.filter((o: any) => o.paymentStatus === 'Refunded').length
    const credit = 0
    return { total, active, custom, refunded, credit }
  }, [userOrders])

  const [tab, setTab] = useState<'Overview'|'Orders'|'Transactions'|'TryBeforeBuy'|'Embroidery'|'Manufacturing'|'Refunds'|'Comms'|'Addresses'>('Overview')
  const [loading, setLoading] = useState(false)
  const [hoveredKpi, setHoveredKpi] = useState<number | null>(null)
  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 300)
    return () => clearTimeout(t)
  }, [tab])

  const cardS: React.CSSProperties = { background: '#FFFFFF', border: '1px solid #E2E8F0', borderRadius: 12, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }

  const tabs = [
    { key: 'Overview' as const, label: 'Overview', icon: User },
    { key: 'Orders' as const, label: 'Orders', icon: ShoppingCart },
    { key: 'Transactions' as const, label: 'Transactions', icon: CreditCard },
    { key: 'TryBeforeBuy' as const, label: 'Try Before Buy', icon: CalendarIcon },
    { key: 'Embroidery' as const, label: 'Embroidery & Customization', icon: Pencil },
    { key: 'Manufacturing' as const, label: 'Custom Manufacturing', icon: Cog },
    { key: 'Refunds' as const, label: 'Refunds & Returns', icon: RotateCcw },
    { key: 'Comms' as const, label: 'Communication', icon: MessageSquare },
    { key: 'Addresses' as const, label: 'Addresses', icon: MapPin },
  ]

  return (
    <div className="page-container" style={{ background: '#F8FAFC' }}>
      <PageHeader title="Client Profile" subtitle="Customer details & lifecycle view" />
      <div style={{ maxWidth: 1300, margin: '0 auto' }}>
        <div className="card" style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
          <div className="card-body" style={{ padding: 24 }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <img
                  src={`https://via.placeholder.com/80x80.png?text=${encodeURIComponent(clientName.split(' ').map(p => p[0]).join('') || 'U')}`}
                  alt={clientName}
                  style={{ width: 80, height: 80, borderRadius: 80, border: '1px solid #E2E8F0', objectFit: 'cover' }}
                />
                <div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: '#1F2937' }}>{clientName || 'Unknown'}</div>
                  <div style={{ fontSize: 12, color: '#6B7280' }}>Client ID: {userOrders[0]?.id || '—'}</div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 8, alignItems: 'center' }}>
                    <span className="badge badge-dispatched">Active</span>
                  </div>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12, minWidth: 360 }}>
                <div><div style={{ fontSize: 12, color: '#6B7280' }}>Email</div><div style={{ fontWeight: 700 }}>{`${clientName?.toLowerCase().replace(/\s+/g,'')}@example.com`}</div></div>
                <div><div style={{ fontSize: 12, color: '#6B7280' }}>Phone</div><div style={{ fontWeight: 700 }}>+1 (242) 555‑0123</div></div>
                <div><div style={{ fontSize: 12, color: '#6B7280' }}>Registration Date</div><div style={{ fontWeight: 700 }}>2024-01-05</div></div>
                <div><div style={{ fontSize: 12, color: '#6B7280' }}>Last Login</div><div style={{ fontWeight: 700 }}>2026-02-01</div></div>
              </div>
              <div>
                <button className="btn btn-primary" style={{ background: '#EF4444', borderColor: '#EF4444' }}>Edit Profile</button>
              </div>
            </div>
                <div style={{ marginTop: 16, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {[
                    { label: 'Total', value: stats.total, bg: '#EEF2FF' },
                    { label: 'Active', value: stats.active, bg: '#ECFDF5' },
                    { label: 'Custom', value: stats.custom, bg: '#F5F3FF' },
                    { label: 'Refunded', value: stats.refunded, bg: '#FEF2F2' },
                    { label: 'Credit', value: `$${stats.credit.toFixed(2)}`, bg: '#E5E7EB' },
                  ].map((k, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px', borderRadius: 8, background: '#FFFFFF', border: '1px solid #E5E7EB' }}>
                      <div style={{ fontSize: 11, color: '#6B7280' }}>{k.label}</div>
                      <div style={{ fontSize: 13, fontWeight: 800, color: '#1F2937' }}>{k.value}</div>
                    </div>
                  ))}
                </div>
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 12, color: '#6B7280', marginBottom: 6 }}>Profile Completion</div>
              <div style={{ height: 10, borderRadius: 999, background: '#EEF2FF', overflow: 'hidden' }}>
                <div style={{ width: '70%', height: '100%', background: '#EF4444' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '250px 1fr', gap: 16, alignItems: 'start', maxWidth: 1300, margin: '16px auto 0' }}>
        <div style={{ position: 'sticky', top: 12 }}>
          <div className="card" style={{ borderRadius: 16 }}>
            <div className="card-body" style={{ padding: 12 }}>
              <div style={{ display: 'grid', gap: 6 }}>
                {tabs.map(t => {
                  const Icon = t.icon
                  const active = tab === t.key
                  return (
                    <button
                      key={t.key}
                      onClick={() => setTab(t.key)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: 12,
                        borderRadius: 10,
                        borderLeft: active ? '4px solid #EF4444' : '4px solid transparent',
                        background: active ? '#FEE2E2' : '#FFFFFF',
                        fontWeight: 500,
                        color: active ? '#1F2937' : '#374151',
                        transition: '0.2s ease',
                      }}
                    >
                      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 24, height: 24, borderRadius: 24, background: '#F3F4F6' }}>
                        <Icon size={16} color="#EF4444" />
                      </span>
                      <span style={{ flex: 1, textAlign: 'left' }}>{t.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
        <div style={{ display: 'grid', gap: 16, minWidth: 0 }}>
          <div className="card" style={{ borderRadius: 16 }}>
            <div className="card-body client-content-scroll" style={{ padding: 0 }}>
              {loading ? (
                <div style={{ padding: 24 }}>Loading…</div>
              ) : (
                <>
                  
                  {tab === 'Overview' && (
                    <div style={{ padding: 16, display: 'grid', gap: 12 }}>
                      <div style={{ fontWeight: 700, color: '#1F2937' }}>Overview</div>
                      <div style={{ fontSize: 12, color: '#6B7280' }}>Recent activity and quick insights</div>
                    </div>
                  )}
                  {tab === 'Orders' && <OrdersTab rows={userOrders} role={currentRole} />}
                  {tab === 'Transactions' && <TransactionsTab rows={userOrders} />}
                  {tab === 'TryBeforeBuy' && <TBYBTab rows={userOrders.filter((o: any) => o.type === 'Try Before Buy')} role={currentRole} />}
                  {tab === 'Embroidery' && <EmbroideryTab rows={userOrders.filter((o: any) => ['Customized','Try Before Buy'].includes(o.type))} role={currentRole} />}
                  {tab === 'Manufacturing' && <ManufacturingTab rows={userOrders.filter((o: any) => ['Customized'].includes(o.type))} role={currentRole} />}
                  {tab === 'Refunds' && <RefundsTab rows={userOrders} role={currentRole} />}
                  {tab === 'Comms' && <CommsTab rows={userOrders} />}
                  {tab === 'Addresses' && <AddressesTab />}
                </>
              )}
            </div>
          </div>
        </div>
         
      </div>
    </div>
  )
}

import { FulfillmentTag } from '../../components/SharedComponents';

function OrdersTab({ rows, role }: { rows: any[], role: string }) {
  const cols = ['Order ID','Order Type','School/Corporate','Assigned Department','Payment Status','Current Status','Tracking ID','Action']
  const label = (s: string) => <span className={`badge ${s === 'Delivered' ? 'badge-dispatched' : s === 'Escalated' ? 'badge-failed' : 'badge-pending'}`}>{s}</span>
  const bar = (s: string) => {
    const stages = ['Pending','Assigned','In Production','Customization','QC','Packed','Dispatched','Delivered']
    const idx = Math.max(0, stages.indexOf(s as any))
    return (
      <div style={{ display: 'flex', gap: 2, marginTop: 6 }}>
        {stages.map((st, i) => (
          <div key={st} style={{ height: 6, width: 28, borderRadius: 8, background: i <= idx ? '#3B82F6' : '#E5E7EB' }} />
        ))}
      </div>
    )
  }
  return (
    <div>
      <div className="orders-cards">
        {rows.map((r: any) => (
          <div key={r.id} className="order-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <div><strong>Order ID:</strong> {r.id}</div>
              <div className="tag-row">
                <FulfillmentTag type={r.fulfillment || (r.trackingNo || r.deliveryDate ? 'Delivery' : 'In-Store Pick-Up')} />
                {String(r.type || '').toLowerCase().includes('try before') && <span className="fulfillment-tag">TBYB</span>}
                {r.contactless === 'Yes' && <span className="fulfillment-tag">CONTACTLESS</span>}
                {r.specialServices === 'Yes' && <span className="fulfillment-tag">SPECIAL SERVICES</span>}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8, marginTop: 8 }}>
              <div><div style={{ fontSize: 12, color: '#64748B' }}>Order Type</div><div style={{ fontWeight: 700 }}>{r.type}</div></div>
              <div className="col-school"><div style={{ fontSize: 12, color: '#64748B' }}>School/Corporate</div><div style={{ fontWeight: 700 }}>{r.school || '—'}</div></div>
              <div className="col-dept"><div style={{ fontSize: 12, color: '#64748B' }}>Assigned Department</div><div style={{ fontWeight: 700 }}>{r.assignedDepartment || 'CSR'}</div></div>
              <div><div style={{ fontSize: 12, color: '#64748B' }}>Payment Status</div><div style={{ fontWeight: 700 }}>{r.paymentStatus}</div></div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, alignItems: 'center', marginTop: 8 }}>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Current Status</div>
                <div>{label(r.status)}{bar(r.status)}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Tracking ID</div>
                <div style={{ fontWeight: 700 }}>{`TRK-${r.id.slice(-4)}`}</div>
              </div>
            </div>
            <div className="responsive-actions" style={{ display: 'flex', gap: 6, marginTop: 8 }}>
              <button className="btn btn-ghost btn-sm">View</button>
              <button className="btn btn-secondary btn-sm" disabled={role !== 'CSR'}>Initiate Refund</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function TBYBTab({ rows, role }: { rows: any[], role: string }) {
  return (
    <div style={{ padding: 16, display: 'grid', gap: 12 }}>
      {rows.length === 0 && <div style={{ padding: 12 }}>No Try Before Buy orders.</div>}
      {rows.map((r: any) => (
        <div key={r.id} style={{ borderBottom: '1px solid #E2E8F0', paddingBottom: 12 }}>
          <div className="client-info-grid-4">
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Appointment Date</div><div style={{ fontWeight: 700 }}>{r.date}</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Time Slot</div><div style={{ fontWeight: 700 }}>10:00–10:30</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Store Location</div><div style={{ fontWeight: 700 }}>Bay St.</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Deposit</div><div style={{ fontWeight: 700 }}>10%</div></div>
          </div>
          <div className="client-info-grid-4" style={{ marginTop: 8 }}>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Alteration Notes</div><div>—</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Final Measurement</div><div>—</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Production Triggered</div><div>No</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Current Status</div><div><span className={`badge ${r.status === 'Escalated' ? 'badge-failed' : r.status === 'Delivered' ? 'badge-dispatched' : 'badge-pending'}`}>{r.status}</span></div></div>
          </div>
          <div style={{ marginTop: 10, borderTop: '1px solid #E5E7EB', paddingTop: 10, display: 'flex', gap: 8 }}>
            <button className="btn btn-primary btn-sm" style={{ background: '#EF4444', borderColor: '#EF4444' }} disabled={role !== 'CSR'}>Reschedule</button>
            <button className="btn btn-ghost btn-sm" disabled={role !== 'Admin'}>Cancel Appointment</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function EmbroideryTab({ rows, role }: { rows: any[], role: string }) {
  return (
    <div style={{ display: 'grid', gap: 12, padding: 16 }}>
      {rows.length === 0 && <div style={{ padding: 12 }}>No embroidery/customization orders.</div>}
      {rows.map((r: any) => (
        <div key={r.id} style={{ border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, display: 'grid', gap: 8 }}>
          <div style={{ fontWeight: 700 }}>Order {r.id}</div>
          <div className="client-info-grid-3">
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Embroidery Type</div><div>Standard Repo</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Digitization</div><div>Pending</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Thread Color</div><div>Navy</div></div>
          </div>
          <div className="client-actions-row">
            <button className="btn btn-primary btn-sm" disabled={role !== 'Embroidery Manager'}>Update Digitization</button>
            <button className="btn btn-secondary btn-sm" disabled={role === 'CSR' ? false : false}>View</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function ManufacturingTab({ rows, role }: { rows: any[], role: string }) {
  return (
    <div style={{ display: 'grid', gap: 12, padding: 16 }}>
      {rows.length === 0 && <div style={{ padding: 12 }}>No manufacturing orders.</div>}
      {rows.map((r: any) => (
        <div key={r.id} style={{ border: '1px solid #E2E8F0', borderRadius: 10, padding: 12, display: 'grid', gap: 8 }}>
          <div style={{ fontWeight: 700 }}>Order {r.id}</div>
          <div className="client-info-grid-4">
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Midpoint Fitting</div><div>Pending</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Final Fitting</div><div>Pending</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>Tailor Assigned</div><div>—</div></div>
            <div><div style={{ fontSize: 12, color: '#64748B' }}>QC Status</div><div>—</div></div>
          </div>
          <div className="client-actions-row">
            <button className="btn btn-primary btn-sm" disabled={role !== 'Manufacturing Manager'}>Assign Tailor</button>
            <button className="btn btn-secondary btn-sm" disabled={role !== 'Manufacturing Manager'}>Update Status</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function RefundsTab({ rows, role }: { rows: any[], role: string }) {
  return (
    <div style={{ display: 'grid', gap: 12, padding: 16 }}>
      {rows.map((r: any) => {
        const processed = r.paymentStatus === 'Refunded'
        const approval = processed ? 'Processed' : 'Pending'
        const approvalBadge = processed ? 'badge-dispatched' : 'badge-pending'
        const showInitiate = role === 'CSR' && !processed
        const showApprove = (role === 'Admin' || role.includes('Manager')) && !processed
        return (
          <div key={r.id} style={{ border: '1px solid #E2E8F0', borderRadius: 12, padding: 12, boxShadow: '0 1px 3px rgba(0,0,0,0.04)' }}>
            <div className="refund-row-grid" style={{ display: 'grid', gap: 10, alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Order ID</div>
                <div style={{ fontWeight: 700 }}>{r.id}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Return Reason</div>
                <div>—</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Refund Type</div>
                <div>Store Credit</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Amount</div>
                <div>$0.00</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Approval</div>
                <div><span className={`badge ${approvalBadge}`}>{approval}</span></div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Stage</div>
                <div>{processed ? 'Refund Processed' : 'CSR Request'}</div>
              </div>
              <div className="refund-actions">
                {showInitiate && <button className="btn btn-secondary btn-sm" disabled={processed}>Initiate Refund</button>}
                {showApprove && <button className="btn btn-primary btn-sm" disabled={processed}>Approve</button>}
                {!showInitiate && !showApprove && <button className="btn btn-ghost btn-sm" disabled>View</button>}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function CommsTab({ rows }: { rows: any[] }) {
  return (
    <div style={{ display: 'grid', gap: 10, padding: 16 }}>
      <div style={{ fontWeight: 700 }}>Audit & Communication Log</div>
      <div style={{ fontSize: 12, color: '#64748B' }}>Immutable timeline</div>
      <div style={{ display: 'grid', gap: 6 }}>
        {rows.map(r => (
          <div key={r.id} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="badge">Order Created</span>
            <span style={{ color: '#64748B' }}>{r.date}</span>
            <span style={{ fontWeight: 600 }}>{r.id}</span>
          </div>
        ))}
      </div>
      <textarea rows={4} placeholder="CSR Notes" className="form-textarea" />
      <button className="btn btn-primary btn-sm">Add Note</button>
    </div>
  )
}

function AddressesTab() {
  return (
    <div style={{ padding: 16, display: 'grid', gap: 12 }}>
      <div style={{ fontWeight: 700 }}>Addresses</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 12 }}>
        <div style={{ border: '1px solid #E2E8F0', borderRadius: 10, padding: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Billing Address</div>
          <div>123 Bay St, Nassau</div>
        </div>
        <div style={{ border: '1px solid #E2E8F0', borderRadius: 10, padding: 12 }}>
          <div style={{ fontWeight: 600, marginBottom: 6 }}>Shipping Address</div>
          <div>123 Bay St, Nassau</div>
        </div>
      </div>
      <div>
        <div style={{ fontWeight: 600, marginBottom: 6 }}>Preferred Delivery</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge">In Store Pickup</span>
          <span className="badge">Courier</span>
          <span className="badge">Mailboat</span>
        </div>
      </div>
    </div>
  )
}

function TransactionsTab({ rows }: { rows: any[] }) {
  const events = rows.flatMap((r: any) => ([
    { date: r.date, type: 'Order Created', ref: r.id, status: r.status },
    { date: r.date, type: `Payment ${r.paymentStatus}`, ref: r.id, status: r.paymentStatus },
  ])).sort((a, b) => (new Date(a.date).getTime() - new Date(b.date).getTime()))
  return (
    <div>
      <div style={{ padding: 16, display: 'grid', gap: 10 }}>
        <div style={{ fontWeight: 700, color: '#1F2937' }}>Transition History</div>
        <div style={{ fontSize: 12, color: '#6B7280' }}>User’s order and payment transitions</div>
      </div>
      <div style={{ padding: '0 12px', display: 'grid', gap: 10 }}>
        {events.map((e, i) => (
          <div key={`${e.ref}-${i}`} className="order-card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Date</div>
                <div style={{ fontWeight: 700 }}>{e.date}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Event</div>
                <div style={{ fontWeight: 700 }}>{e.type}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Reference</div>
                <div style={{ fontWeight: 700 }}>{e.ref}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: '#64748B' }}>Status</div>
                <div style={{ fontWeight: 700 }}>{e.status}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
