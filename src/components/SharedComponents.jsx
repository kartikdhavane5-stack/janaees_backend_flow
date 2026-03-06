import React from 'react';
import { createPortal } from 'react-dom';
import { TrendingUp, TrendingDown, Download, Calendar, ChevronLeft, ChevronRight, Filter, Search, FileSpreadsheet } from 'lucide-react';

export function KPICard({ title, value, icon, change, changeType, color = 'red' }) {
  const palette = {
    red:   { main: '#FF1F1F', tint: 'rgba(255,31,31,0.10)' },
    blue:  { main: '#2563EB', tint: 'rgba(37,99,235,0.10)' },
    green: { main: '#16A34A', tint: 'rgba(22,163,74,0.10)' },
    purple:{ main: '#7C3AED', tint: 'rgba(124,58,237,0.10)' },
    orange:{ main: '#F59E0B', tint: 'rgba(245,158,11,0.12)' },
    indigo:{ main: '#6366F1', tint: 'rgba(99,102,241,0.10)' },
    gray:  { main: '#2D3748', tint: 'rgba(45,55,72,0.08)' },
  };
  const { main, tint } = palette[color] || palette.red;

  return (
    <div className="kpi-card" style={{ '--kpi-color': main }}>
      <div className="kpi-icon" style={{ background: tint, color: main, border: '1px solid var(--border)' }}>
        {React.createElement(icon, { size: 22 })}
      </div>
      <div className="kpi-info">
        <h3>{title}</h3>
        <div className="kpi-value" style={{ color: main }}>{value}</div>
        {change && (
          <div
            className={`kpi-change ${changeType === 'positive' ? 'positive' : 'negative'}`}
            style={{ color: changeType === 'positive' ? '#16A34A' : main }}
          >
            {changeType === 'positive' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {change}
          </div>
        )}
      </div>
    </div>
  );
}

export function StatusBadge({ status }) {
    const classMap = {
        'Pending': 'badge-pending',
        'Assigned': 'badge-assigned',
        'In Production': 'badge-production',
        'QC': 'badge-qc',
        'Packed': 'badge-packed',
        'Dispatched': 'badge-dispatched',
        'Delivered': 'badge-dispatched',
        'Active': 'badge-assigned',
        'Completed': 'badge-dispatched',
        'QC Failed': 'badge-failed',
        'Cancelled': 'badge-failed',
        'Returned': 'badge-failed',
        'Refunded': 'badge-qc',
        'Rush': 'badge-rush',
        'Correction': 'badge-failed',
    };

    return (
        <span className={`badge ${classMap[status] || 'badge-pending'}`}>
            <span className="badge-dot" />
            {status}
        </span>
    );
}

export function PriorityBadge({ priority }) {
    if (priority === 'Rush') return <span className="badge badge-rush"><span className="badge-dot" />🔥 {priority}</span>;
    if (priority === 'High') return <span className="priority-medium" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: 6 }}>⚡ {priority}</span>;
    return <span className="priority-normal" style={{ fontSize: '0.85rem', paddingLeft: 4 }}>{priority}</span>;
}

export function FulfillmentTag({ type, size = 'sm' }) {
  const norm = String(type || '').toLowerCase();
  const cls =
    norm.includes('mail') ? 'ft-mailboat' :
    norm.includes('pick') ? 'ft-pickup' :
    'ft-delivery';
  const text =
    norm.includes('mail') ? 'MAILBOAT DELIVERY' :
    norm.includes('pick') ? 'IN-STORE PICK-UP' :
    'DELIVERY';
  return <span className={`fulfillment-tag ${cls} ${size === 'md' ? 'ft-md' : ''}`} role="status" aria-label={`Fulfillment: ${text}`}>{text}</span>;
}

export function AgingTimer({ time, level }) {
    const colors = {
        danger: '#EF4444',
        warning: '#F59E0B',
        normal: 'var(--text-secondary)'
    };
    return (
        <span style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: colors[level] || colors.normal,
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
        }}>
            <span style={{ opacity: 0.6 }}>⏱</span> {time}
        </span>
    );
}

export function WorkflowStepper({ currentStep, failed }) {
    const steps = ['Pending', 'Assigned', 'Production', 'QC', 'Packed', 'Dispatched', 'Delivered'];
    const currentIdx = steps.indexOf(currentStep);

    return (
        <div className="workflow-stepper">
            {steps.map((step, i) => (
                <React.Fragment key={i}>
                    {i > 0 && <div className={`workflow-connector ${i <= currentIdx ? 'completed' : ''} ${failed && i === currentIdx ? '' : ''}`} />}
                    <div className={`workflow-step ${i === currentIdx ? (failed ? 'failed' : 'active') : i < currentIdx ? 'completed' : ''}`}>
                        <div className="step-dot">{i < currentIdx ? '✓' : i + 1}</div>
                        <span>{step}</span>
                    </div>
                </React.Fragment>
            ))}
        </div>
    );
}

export function ConfirmModal({ isOpen, onClose, onConfirm, title, message }) {
    if (!isOpen) return null;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <div className="modal-header">
                    <h3>{title || 'Confirm Action'}</h3>
                    <button className="btn-ghost btn-sm" onClick={onClose}>✕</button>
                </div>
                <div className="modal-body">
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{message || 'Are you sure you want to proceed?'}</p>
                </div>
                <div className="modal-footer">
                    <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
                    <button className="btn btn-primary" onClick={onConfirm}>Confirm</button>
                </div>
            </div>
        </div>
    );
}

export function DetailDrawer({ isOpen, onClose, title, subtitle, children, footer }) {
  if (!isOpen) return null;
  return createPortal(
    <>
      <div className="drawer-overlay" onClick={onClose} />
      <div className="drawer">
        <div className="drawer-header">
          <div className="drawer-title">
            <div className="drawer-title-main">{title}</div>
            {subtitle && <div className="drawer-subtitle">{subtitle}</div>}
          </div>
          <button className="btn-ghost btn-sm" onClick={onClose}>✕</button>
        </div>
        <div className="drawer-body">{children}</div>
        {footer && (
          <div className="drawer-footer">
            {footer}
          </div>
        )}
      </div>
    </>,
    document.body
  );
}

export function DataTable({
    columns,
    data = [],
    onRowClick,
    searchPlaceholder,
    showFilters = true,
    showExport = true,
    initialPageSize = 5,
    actionsRight
}) {
    const [search, setSearch] = React.useState('');
    const [sortCol, setSortCol] = React.useState(null);
    const [sortDir, setSortDir] = React.useState('asc');
    const [currentPage, setCurrentPage] = React.useState(1);
    const [pageSize, setPageSize] = React.useState(initialPageSize);

    // Filters state
    const [statusFilter, setStatusFilter] = React.useState('All');
    const [startDate, setStartDate] = React.useState('');
    const [endDate, setEndDate] = React.useState('');

    // Extraction of unique statuses for filter
    const statuses = ['All', ...new Set(data.map(item => item.status).filter(Boolean))];

    // Filtering Logic
    const filtered = (data || []).filter(row => {
        const matchesSearch = Object.values(row).some(v => String(v).toLowerCase().includes(search.toLowerCase()));
        const matchesStatus = statusFilter === 'All' || row.status === statusFilter;

        let matchesDate = true;
        if (startDate && row.created) matchesDate = matchesDate && new Date(row.created) >= new Date(startDate);
        if (endDate && row.created) matchesDate = matchesDate && new Date(row.created) <= new Date(endDate);

        return matchesSearch && matchesStatus && matchesDate;
    });

    // Sorting Logic
    const sorted = sortCol ? [...filtered].sort((a, b) => {
        const va = a[sortCol], vb = b[sortCol];
        if (typeof va === 'number') return sortDir === 'asc' ? va - vb : vb - va;
        return sortDir === 'asc' ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
    }) : filtered;

    // Pagination Logic
    const totalPages = Math.ceil(sorted.length / pageSize);
    const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

    const handleSort = (col) => {
        if (!col) return;
        if (sortCol === col) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
        else { setSortCol(col); setSortDir('asc'); }
    };

    const handleExport = () => {
        // Simulated export
        alert(`Exporting ${sorted.length} records to Excel...`);
    };

    // Normalize column styles for alignment and widths
    const normalizedColumns = (columns || []).map(col => {
        const nc = { ...col };
        // Defaults based on common keys used in Masters
        if (nc.key === 'name') nc.minWidth = nc.minWidth || 200;
        if (nc.key === 'type') nc.minWidth = nc.minWidth || 150;
        if (nc.key === 'seasonal') nc.minWidth = nc.minWidth || 180;
        if (nc.key === 'category') nc.minWidth = nc.minWidth || 150;
        if (nc.key === 'schoolCount') nc.align = nc.align || 'center';
        if (nc.key === 'status') nc.align = nc.align || 'center';
        if (nc.key === 'created') nc.align = nc.align || 'right';
        return nc;
    });

    return (
        <div className="table-container">
            {/* Toolbar with Search, Filters, and Export */}
            <div className="table-toolbar">
                <div className="table-toolbar-left" style={{ flexWrap: 'wrap', gap: '12px' }}>
                    <div className="search-input" style={{ minWidth: '240px' }}>
                        <Search size={18} />
                        <input
                            placeholder={searchPlaceholder || 'Search...'}
                            value={search}
                            onChange={e => { setSearch(e.target.value); setCurrentPage(1); }}
                        />
                    </div>

                    {showFilters && (
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                            <select
                                className="filter-select"
                                value={statusFilter}
                                onChange={e => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                                style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid #E2E8F0', fontSize: '0.85rem' }}
                            >
                                {statuses.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', background: '#F8FAFC', padding: '4px 8px', borderRadius: '8px', border: '1px solid #E2E8F0' }}>
                                <Calendar size={14} style={{ color: '#64748B' }} />
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={e => setStartDate(e.target.value)}
                                    style={{ border: 'none', background: 'transparent', fontSize: '0.75rem', outline: 'none', color: '#475569' }}
                                />
                                <span style={{ color: '#CBD5E1' }}>-</span>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={e => setEndDate(e.target.value)}
                                    style={{ border: 'none', background: 'transparent', fontSize: '0.75rem', outline: 'none', color: '#475569' }}
                                />
                            </div>
                        </div>
                    )}
                </div>

                <div className="table-toolbar-right" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    {actionsRight}
                    {showExport && (
                        <button className="btn btn-secondary btn-sm" onClick={handleExport} title="Download Excel">
                            <FileSpreadsheet size={16} />
                            <span>Export Excel</span>
                        </button>
                    )}
                    <div className="records-count" style={{ fontSize: '0.85rem', fontWeight: 600, color: '#64748B', whiteSpace: 'nowrap' }}>
                        {sorted.length} <span style={{ opacity: 0.6, fontWeight: 500 }}>records</span>
                    </div>
                </div>
            </div>

            {/* Table Area with Scrolling */}
            <div className="table-responsive">
                <table className="data-table">
                    <thead style={{ position: 'sticky', top: 0, zIndex: 5 }}>
                        <tr>
                            {normalizedColumns.map((col, i) => {
                                const thStyle = {
                                    background: '#F8FAFC',
                                    minWidth: col.minWidth,
                                    width: col.width,
                                    textAlign: col.headerAlign || (col.align === 'right' ? 'right' : col.align === 'center' ? 'center' : 'left'),
                                    verticalAlign: 'middle'
                                };
                                return (
                                    <th key={i} onClick={() => handleSort(col.key)} style={thStyle}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, justifyContent: thStyle.textAlign === 'right' ? 'flex-end' : thStyle.textAlign === 'center' ? 'center' : 'flex-start' }}>
                                            {col.label}
                                            {col.key && (
                                                <span className="sort-icon" style={{ opacity: sortCol === col.key ? 1 : 0.3 }}>
                                                    {sortCol === col.key ? (sortDir === 'asc' ? '▴' : '▾') : '▴▾'}
                                                </span>
                                            )}
                                        </div>
                                    </th>
                                );
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {paginated.length > 0 ? (
                            paginated.map((row, ri) => (
                                <tr key={ri}
                                    className={row.priority === 'Rush' ? 'rush-row' : ''}
                                    onClick={() => onRowClick?.(row)}
                                    style={{ cursor: onRowClick ? 'pointer' : 'default' }}
                                >
                                    {normalizedColumns.map((col, ci) => {
                                        const tdStyle = {
                                            minWidth: col.minWidth,
                                            width: col.width,
                                            textAlign: col.align || 'left',
                                            verticalAlign: 'middle',
                                            height: 64,
                                            paddingLeft: 20
                                        };
                                        return (
                                            <td key={ci} style={tdStyle}>
                                                {col.render ? col.render(row) : row[col.key]}
                                            </td>
                                        );
                                    })}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={normalizedColumns.length} style={{ textAlign: 'center', padding: '60px 20px', color: '#94A3B8' }}>
                                    <div style={{ fontSize: '2rem', marginBottom: '10px' }}>🔍</div>
                                    <div style={{ fontWeight: 600, fontSize: '1rem', color: '#475569' }}>No data found</div>
                                    <div style={{ fontSize: '0.85rem' }}>Try adjusting your filters or search terms.</div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Pagination controls */}
            <div className="table-pagination">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className="pagination-info">
                        Showing <span style={{ fontWeight: 600, color: '#0F172A' }}>{paginated.length > 0 ? (currentPage - 1) * pageSize + 1 : 0}</span> to <span style={{ fontWeight: 600, color: '#0F172A' }}>{Math.min(currentPage * pageSize, sorted.length)}</span> of {sorted.length} entries
                    </span>
                    <select
                        className="filter-select"
                        style={{ padding: '4px 8px', minWidth: '80px', height: '32px' }}
                        value={pageSize}
                        onChange={e => { setPageSize(Number(e.target.value)); setCurrentPage(1); }}
                    >
                        <option value={5}>5 / page</option>
                        <option value={10}>10 / page</option>
                        <option value={20}>20 / page</option>
                        <option value={50}>50 / page</option>
                    </select>
                </div>

                <div className="pagination-buttons">
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="btn-icon"
                        style={{ width: '32px', height: '32px' }}
                    >
                        <ChevronLeft size={16} />
                    </button>

                    <div style={{ display: 'flex', gap: '4px' }}>
                        {[...Array(totalPages)].map((_, i) => {
                            const p = i + 1;
                            // Showing only a few page numbers if there are too many
                            if (totalPages > 7 && Math.abs(p - currentPage) > 2 && p !== 1 && p !== totalPages) {
                                if (Math.abs(p - currentPage) === 3) return <span key={p} style={{ padding: '0 4px' }}>...</span>;
                                return null;
                            }
                            return (
                                <button
                                    key={p}
                                    className={currentPage === p ? 'active' : ''}
                                    onClick={() => setCurrentPage(p)}
                                    style={{ width: '32px', height: '32px' }}
                                >
                                    {p}
                                </button>
                            );
                        })}
                    </div>

                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages || totalPages === 0}
                        className="btn-icon"
                        style={{ width: '32px', height: '32px' }}
                    >
                        <ChevronRight size={16} />
                    </button>
                </div>
            </div>
        </div>
    );
}

export function FilterBar({ children }) {
    return <div className="filter-bar">{children}</div>;
}

export function PageHeader({ title, subtitle, actions }) {
    return (
        <div className="page-header">
            <div>
                <h2>{title}</h2>
                {subtitle && <p>{subtitle}</p>}
            </div>
            {actions && <div className="page-header-actions">{actions}</div>}
        </div>
    );
}

export function Tabs({ tabs, active, onChange }) {
    return (
        <div className="tabs">
            {tabs.map((tab, i) => (
                <div key={i} className={`tab ${active === tab.key ? 'active' : ''}`} onClick={() => onChange(tab.key)}>
                    {tab.label}
                    {tab.count !== undefined && <span className="tab-count">{tab.count}</span>}
                </div>
            ))}
        </div>
    );
}
