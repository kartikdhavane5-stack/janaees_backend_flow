import React, { useState } from 'react';
import { Search, Plus, Download, Filter, ChevronRight, Eye, Edit2, Trash2, Link as LinkIcon, History } from 'lucide-react';
import { DataTable, DetailDrawer, ConfirmModal, StatusBadge } from '../../../../components/SharedComponents';

export default function MasterLayout({
  title,
  breadcrumbs,
  searchPlaceholder = "Search...",
  onSearch,
  onAdd,
  onExport,
  statusFilterOptions = ['All', 'Active', 'Inactive'],
  filterKey, // e.g., 'type' for School Type filtering
  filterLabel, // e.g., 'School Type'
  columns,
  data,
  renderModalContent, // Function to render modal content based on active record/mode
  modalTitle,
  isModalOpen,
  onModalClose,
  onSave,
  modalMode = 'add', // 'add', 'edit', 'view'
  onDelete,
  deleteModalOpen,
  onDeleteCancel,
  onDeleteConfirm,
  deleteMessage,
  mappingModalOpen,
  onMappingModalClose,
  renderMappingContent,
  activeRecord,
  showSelect = true,
  saveButtonLabel,
  renderBeforeTable
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [customFilter, setCustomFilter] = useState('All');

  // Enhance columns with standard actions if not provided
  const tableColumns = [
    ...(showSelect ? [{ key: 'select', label: '', minWidth: 56, align: 'center', render: () => <input type="checkbox" /> }] : []),
    ...columns,
    {
      key: 'actions',
      label: 'Actions',
      minWidth: 160,
      align: 'right',
      render: (row) => (
        <div className="flex items-center gap-2 justify-end">
          <button onClick={(e) => { e.stopPropagation(); onAdd?.('view', row); }} className="p-1 hover:bg-gray-100 rounded text-gray-600" title="View">
            <Eye size={16} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onAdd?.('edit', row); }} className="p-1 hover:bg-gray-100 rounded text-blue-600" title="Edit">
            <Edit2 size={16} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onDelete?.(row); }} className="p-1 hover:bg-gray-100 rounded text-red-600" title="Delete">
            <Trash2 size={16} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onAdd?.('mapping', row); }} className="p-1 hover:bg-gray-100 rounded text-purple-600" title="Mapping Preview">
            <LinkIcon size={16} />
          </button>
        </div>
      )
    }
  ];

  // Build filtered data based on optional custom filter (e.g., School Type)
  const uniqueCustomOptions = filterKey
    ? ['All', ...Array.from(new Set((data || []).map(r => r?.[filterKey]).filter(Boolean)))]
    : [];

  const filteredData = (data || []).filter(row => {
    const matchCustom = !filterKey || customFilter === 'All' || row?.[filterKey] === customFilter;
    return matchCustom;
  });

  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      {/* Page Header */}
      <div className="master-header">
        <div className="mh-left">
          <div className="mh-breadcrumb">
            <span>Master</span>
            <ChevronRight size={14} />
            <span className="font-medium text-gray-900">{breadcrumbs || title}</span>
          </div>
          <div className="mh-title">{title}</div>
          {/* Optional subtitle could go here */}
        </div>
        <div className="mh-right">
          <div className="mh-search">
            <Search size={18} className="mh-search-icon" />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); onSearch?.(e.target.value); }}
            />
          </div>
          {filterKey ? (
            <select
              className="mh-select"
              value={customFilter}
              onChange={(e) => setCustomFilter(e.target.value)}
              title={filterLabel || 'Filter'}
            >
              {uniqueCustomOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          ) : (
            <select
              className="mh-select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {statusFilterOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          )}
          <button onClick={onExport} className="mh-btn mh-btn-outline">
            <Download size={16} /> Export
          </button>
          <button onClick={() => onAdd?.('add')} className="mh-btn mh-btn-primary">
            <Plus size={16} /> Add {title}
          </button>
        </div>
      </div>

      {renderBeforeTable}
      <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
        <DataTable
          columns={tableColumns}
          data={filteredData} // filtered by optional custom filter
          searchPlaceholder={searchPlaceholder}
          showFilters={false} // We handle filters in top bar
          showExport={false} // We handle export in top bar
        />
      </div>

      {/* Add/Edit/View Modal */}
      <DetailDrawer
        isOpen={isModalOpen}
        onClose={onModalClose}
        title={modalTitle || `${modalMode === 'add' ? 'Add' : modalMode === 'edit' ? 'Edit' : 'View'} ${title}`}
        subtitle={activeRecord ? `ID: ${activeRecord.id} • Last Updated: ${activeRecord.updatedAt || 'Just now'}` : 'New Record'}
        footer={
          <div className="drawer-footer-row">
            <div>
              <button onClick={onModalClose} className="mh-btn mh-btn-outline">Cancel</button>
            </div>
            <div className="drawer-footer-actions">
              {modalMode !== 'view' && (
                <>
                  <button onClick={() => onSave?.(true)} className="mh-btn mh-btn-primary">{saveButtonLabel || `Save ${title}`}</button>
                </>
              )}
            </div>
          </div>
        }
      >
        {renderModalContent?.(activeRecord, modalMode)}

        {/* Audit Log for View Mode */}
        {modalMode === 'view' && activeRecord && (
          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-4">
              <History size={16} /> Audit History
            </h3>
            <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600 space-y-2">
              <div className="flex justify-between">
                <span>Created</span>
                <span className="font-medium">{activeRecord.createdAt || '2024-02-20'} by {activeRecord.createdBy || 'System'}</span>
              </div>
              <div className="flex justify-between">
                <span>Last Updated</span>
                <span className="font-medium">{activeRecord.updatedAt || '2024-02-20'} by {activeRecord.updatedBy || 'System'}</span>
              </div>
            </div>
          </div>
        )}
      </DetailDrawer>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={deleteModalOpen}
        onClose={onDeleteCancel}
        onConfirm={onDeleteConfirm}
        title={`Delete ${title}`}
        message={deleteMessage || "Are you sure you want to delete this record? This action cannot be undone."}
      />

      {/* Mapping Preview Modal */}
      {/* Reusing DetailDrawer for mapping preview as requested */}
      <DetailDrawer
        isOpen={mappingModalOpen}
        onClose={onMappingModalClose}
        title={`${title} Mapping Preview`}
        subtitle={`Linked Dependencies for ${activeRecord?.name || 'Selected Record'}`}
      >
        {renderMappingContent?.(activeRecord)}
      </DetailDrawer>
    </div>
  );
}
