import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { api } from '../../lib/api';
import { Rider, Application, ApplicationStatus, VehicleType } from '../../lib/types';
import { StatusPill } from '../../components/site/StatusPill';
import { maskPhone, formatPhone } from '../../lib/utils';
import { getWhatsAppUrl, PHONE_NUMBER } from '../../lib/whatsapp';
import {
  Search,
  Filter,
  PlusCircle,
  Download,
  Upload,
  MoreVertical,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Phone,
  MessageSquare,
  Trash2,
  Edit,
  Tag,
  FileText,
  X,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';

export const Riders: React.FC = () => {
  const [riders, setRiders] = useState<(Rider & { application?: Application })[]>([]);
  const [totalCount, setTotalCount] = useState(0);

  // Filters & Search
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [areaFilter, setAreaFilter] = useState('all');
  const [vehicleFilter, setVehicleFilter] = useState('all');
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'disabled'>('all');

  // Selection & Bulk
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals & Drawers
  const [selectedRider, setSelectedRider] = useState<any | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);
  const [showPermanentDeleteModal, setShowPermanentDeleteModal] = useState(false);
  const [permDeleteNameConfirm, setPermDeleteNameConfirm] = useState('');

  // Form states
  const [newStatus, setNewStatus] = useState<ApplicationStatus>('Contacted');
  const [statusNote, setStatusNote] = useState('');
  const [newNoteBody, setNewNoteBody] = useState('');

  // Add rider form state
  const [addName, setAddName] = useState('');
  const [addPhone, setAddPhone] = useState('');
  const [addArea, setAddArea] = useState('Uppal');
  const [addVehicle, setAddVehicle] = useState<VehicleType>('bike');
  const [addLicence, setAddLicence] = useState(true);
  const [addTagInput, setAddTagInput] = useState('Immediate Joiner');

  // Pagination
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const loadRiders = () => {
    const res = mockStore.getRiders({
      search,
      status: statusFilter,
      area: areaFilter,
      vehicle: vehicleFilter,
      activeOnly: activeFilter === 'active',
    });

    let list = res.riders;
    if (activeFilter === 'disabled') {
      list = list.filter((r) => !r.is_active);
    }
    setRiders(list);
    setTotalCount(list.length);
  };

  useEffect(() => {
    loadRiders();
    setPage(1);
  }, [search, statusFilter, areaFilter, vehicleFilter, activeFilter]);

  const refreshDrawer = (riderId: string) => {
    const details = mockStore.getRiderById(riderId);
    setSelectedRider(details);
    loadRiders();
  };

  // Bulk actions
  const toggleSelectAll = () => {
    if (selectedIds.length === paginatedRiders.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedRiders.map((r) => r.id));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleBulkStatusChange = (status: ApplicationStatus) => {
    selectedIds.forEach((rid) => {
      const r = riders.find((x) => x.id === rid);
      if (r?.application) {
        mockStore.updateApplicationStatus(r.application.id, status, 'Bulk status update by Super Admin');
      }
    });
    setSelectedIds([]);
    loadRiders();
  };

  const handleBulkDisable = () => {
    selectedIds.forEach((rid) => {
      mockStore.disableRider(rid, 'Bulk disabled by Super Admin');
    });
    setSelectedIds([]);
    loadRiders();
  };

  // Add rider submit
  const handleAddRiderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = addPhone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) return;

    mockStore.addRider({
      name: addName.trim(),
      phone: cleanPhone,
      vehicle: addVehicle,
      has_licence: addLicence,
      has_smartphone: true,
      tags: addTagInput.split(',').map((t) => t.trim()).filter(Boolean),
      preferred_area: addArea,
    });

    setShowAddModal(false);
    setAddName('');
    setAddPhone('');
    loadRiders();
  };

  // Status modal submit
  const handleStatusUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRider?.application) return;
    mockStore.updateApplicationStatus(selectedRider.application.id, newStatus, statusNote);
    setShowStatusModal(false);
    setStatusNote('');
    refreshDrawer(selectedRider.rider.id);
  };

  // Add note submit
  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteBody.trim() || !selectedRider) return;
    mockStore.addRiderNote(selectedRider.rider.id, newNoteBody.trim());
    setNewNoteBody('');
    refreshDrawer(selectedRider.rider.id);
  };

  // Permanent Delete
  const handlePermanentDelete = () => {
    if (!selectedRider) return;
    if (permDeleteNameConfirm.trim().toLowerCase() !== selectedRider.rider.name.trim().toLowerCase()) {
      alert('Name confirmation does not match exactly.');
      return;
    }
    mockStore.permanentDeleteRider(selectedRider.rider.id);
    setShowPermanentDeleteModal(false);
    setSelectedRider(null);
    setPermDeleteNameConfirm('');
    loadRiders();
  };

  // Excel/CSV Export
  const handleExportCSV = () => {
    const headers = ['Reference', 'Name', 'Phone', 'Area', 'Vehicle', 'Licence', 'Status', 'Active', 'Applied Date'];
    const rows = riders.map((r) => [
      r.application?.reference || '',
      `"${r.name}"`,
      r.phone,
      `"${r.application?.preferred_area || ''}"`,
      r.vehicle,
      r.has_licence ? 'Yes' : 'No',
      `"${r.application?.status || ''}"`,
      r.is_active ? 'Active' : 'Disabled',
      r.created_at,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `ShopNex_Riders_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Pagination calculation
  const totalPages = Math.ceil(riders.length / pageSize) || 1;
  const paginatedRiders = riders.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div className="space-y-6">
      {/* Page Header & Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Riders & Applications
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Manage candidates, change funnel status, export records, and perform administrative overrides.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="px-4 py-2 rounded-pill bg-white border border-black/10 text-ink text-xs font-bold hover:bg-black/5 flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-brand" />
            <span>Export CSV</span>
          </button>

          <button
            onClick={() => setShowImportModal(true)}
            className="px-4 py-2 rounded-pill bg-white border border-black/10 text-ink text-xs font-bold hover:bg-black/5 flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <Upload className="w-3.5 h-3.5 text-accent" />
            <span>Import</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-5 py-2 rounded-pill bg-brand hover:bg-brand-hover text-white text-xs font-bold shadow-soft flex items-center gap-1.5 transition-colors"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Add Rider Manually</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-surface p-4 rounded-2xl border border-black/8 shadow-soft space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search */}
          <div className="relative lg:col-span-2">
            <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, phone (+91), or SN-######..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-black/15 text-xs font-medium focus:border-brand outline-none"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-black/15 text-xs font-medium bg-white text-ink outline-none"
          >
            <option value="all">All Statuses</option>
            <option value="New Application">New Application</option>
            <option value="Contacted">Contacted</option>
            <option value="Documents Pending">Documents Pending</option>
            <option value="Platform Verification">Platform Verification</option>
            <option value="Activated">Activated</option>
            <option value="Closed-Not Proceeding">Closed-Not Proceeding</option>
          </select>

          {/* Area Filter */}
          <select
            value={areaFilter}
            onChange={(e) => setAreaFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-black/15 text-xs font-medium bg-white text-ink outline-none"
          >
            <option value="all">All Areas</option>
            <option value="Uppal">Uppal</option>
            <option value="Vidyanagar">Vidyanagar</option>
            <option value="LB Nagar">LB Nagar</option>
            <option value="Kukatpally">Kukatpally</option>
            <option value="Gachibowli">Gachibowli</option>
            <option value="Secunderabad">Secunderabad</option>
          </select>

          {/* Active / Disabled Filter */}
          <select
            value={activeFilter}
            onChange={(e) => setActiveFilter(e.target.value as any)}
            className="px-3 py-2 rounded-xl border border-black/15 text-xs font-medium bg-white text-ink outline-none"
          >
            <option value="all">Active & Disabled</option>
            <option value="active">Active Only</option>
            <option value="disabled">Disabled Only</option>
          </select>
        </div>

        {/* Bulk Action Bar if rows selected */}
        {selectedIds.length > 0 && (
          <div className="p-3 bg-brand-soft rounded-xl border border-brand/20 flex flex-wrap items-center justify-between gap-3 text-xs animate-in fade-in duration-150">
            <span className="font-bold text-brand">
              {selectedIds.length} candidate(s) selected
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => handleBulkStatusChange('Contacted')}
                className="px-3 py-1 bg-white rounded-lg text-ink font-semibold hover:bg-black/5"
              >
                Mark Contacted
              </button>
              <button
                onClick={() => handleBulkStatusChange('Activated')}
                className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700"
              >
                Mark Activated
              </button>
              <button
                onClick={handleBulkDisable}
                className="px-3 py-1 bg-rose-600 text-white rounded-lg font-semibold hover:bg-rose-700"
              >
                Disable Login
              </button>
              <button
                onClick={() => setSelectedIds([])}
                className="px-2 py-1 text-ink-muted hover:underline"
              >
                Deselect
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Main Data Table */}
      <div className="rounded-card bg-surface shadow-card border border-black/8 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-canvas border-b border-black/8 text-ink-muted uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4 w-8">
                  <input
                    type="checkbox"
                    checked={selectedIds.length > 0 && selectedIds.length === paginatedRiders.length}
                    onChange={toggleSelectAll}
                    className="rounded text-brand"
                  />
                </th>
                <th className="py-3 px-4 font-bold">Reference</th>
                <th className="py-3 px-4 font-bold">Candidate</th>
                <th className="py-3 px-4 font-bold">Mobile</th>
                <th className="py-3 px-4 font-bold">Area</th>
                <th className="py-3 px-4 font-bold">Vehicle</th>
                <th className="py-3 px-4 font-bold">Tags</th>
                <th className="py-3 px-4 font-bold">Status</th>
                <th className="py-3 px-4 font-bold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {paginatedRiders.length === 0 ? (
                <tr>
                  <td colSpan={9} className="py-12 text-center text-ink-muted text-sm font-medium">
                    No riders found matching the current search & filters.
                  </td>
                </tr>
              ) : (
                paginatedRiders.map((r) => (
                  <tr
                    key={r.id}
                    className={`hover:bg-brand-soft/30 transition-colors ${
                      !r.is_active ? 'opacity-60 bg-black/2' : ''
                    }`}
                  >
                    <td className="py-3 px-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(r.id)}
                        onChange={() => toggleSelectOne(r.id)}
                        className="rounded text-brand"
                      />
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-brand">
                      {r.application?.reference || '—'}
                    </td>
                    <td className="py-3 px-4 font-bold text-ink">
                      <div className="flex items-center gap-1.5">
                        <span>{r.name}</span>
                        {!r.is_active && (
                          <span className="text-[9px] uppercase font-bold text-rose-600 bg-rose-50 px-1.5 py-0.2 rounded">
                            Disabled
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 font-mono text-ink-muted">
                      +91 {r.phone}
                    </td>
                    <td className="py-3 px-4 font-semibold text-ink">
                      {r.application?.preferred_area || 'Hyderabad'}
                    </td>
                    <td className="py-3 px-4 capitalize text-ink-muted">
                      {r.vehicle}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1 max-w-[150px]">
                        {r.tags?.map((t, idx) => (
                          <span
                            key={idx}
                            className="bg-black/5 text-[10px] px-1.5 py-0.5 rounded text-ink-muted font-semibold whitespace-nowrap"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <StatusPill status={r.application?.status || 'New'} size="sm" />
                    </td>
                    <td className="py-3 px-4 text-right">
                      <button
                        onClick={() => refreshDrawer(r.id)}
                        className="px-3 py-1 rounded-full bg-brand-soft text-brand font-bold text-[11px] hover:bg-brand hover:text-white transition-colors"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-4 border-t border-black/8 bg-canvas flex items-center justify-between text-xs text-ink-muted">
          <span>
            Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, riders.length)} of {riders.length} candidates
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded-lg border border-black/10 disabled:opacity-30 hover:bg-white"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-semibold text-ink">
              Page {page} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg border border-black/10 disabled:opacity-30 hover:bg-white"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* RIDER DETAIL & CRUD DRAWER */}
      {selectedRider && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
          <div className="bg-surface w-full max-w-xl h-full shadow-floating overflow-y-auto p-6 sm:p-8 space-y-6 animate-in slide-in-from-right duration-200 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Drawer Top */}
              <div className="flex items-start justify-between pb-4 border-b border-black/10">
                <div>
                  <span className="text-[11px] uppercase font-bold tracking-wider text-brand font-mono">
                    {selectedRider.application?.reference}
                  </span>
                  <h2 className="font-heading font-extrabold text-2xl text-ink">
                    {selectedRider.rider.name}
                  </h2>
                  <p className="text-xs text-ink-muted mt-0.5">
                    Phone: +91 {selectedRider.rider.phone} · City: {selectedRider.rider.city}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedRider(null)}
                  className="p-1.5 rounded-lg text-ink-muted hover:text-ink hover:bg-black/5"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Status & Quick Contact Actions */}
              <div className="p-4 rounded-2xl bg-canvas border border-black/5 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-ink-muted block mb-1">
                    Current Status
                  </span>
                  <StatusPill status={selectedRider.application?.status || 'New'} size="md" />
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`tel:${selectedRider.rider.phone}`}
                    className="p-2 rounded-xl bg-white border border-black/10 text-brand hover:bg-brand hover:text-white transition-colors"
                    title="Call Candidate"
                  >
                    <Phone className="w-4 h-4" />
                  </a>

                  <a
                    href={`https://wa.me/91${selectedRider.rider.phone}?text=${encodeURIComponent(
                      `Hello ${selectedRider.rider.name}, this is ShopNex Hyderabad regarding your delivery application ${selectedRider.application?.reference}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-xl bg-whatsapp/15 text-whatsapp hover:bg-whatsapp hover:text-white transition-colors"
                    title="WhatsApp Candidate"
                  >
                    <MessageSquare className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => {
                      setNewStatus(selectedRider.application?.status || 'Contacted');
                      setShowStatusModal(true);
                    }}
                    className="px-3 py-2 rounded-xl bg-brand text-white font-bold text-xs shadow-soft hover:bg-brand-hover transition-colors"
                  >
                    Change Status
                  </button>
                </div>
              </div>

              {/* Eligibility & Vehicle Details */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-canvas border border-black/5">
                  <span className="text-ink-muted block text-[10px] uppercase font-bold">Vehicle</span>
                  <span className="font-bold text-ink capitalize">{selectedRider.rider.vehicle}</span>
                </div>
                <div className="p-3 rounded-xl bg-canvas border border-black/5">
                  <span className="text-ink-muted block text-[10px] uppercase font-bold">Driving Licence</span>
                  <span className="font-bold text-ink">{selectedRider.rider.has_licence ? 'Yes' : 'No'}</span>
                </div>
                <div className="p-3 rounded-xl bg-canvas border border-black/5">
                  <span className="text-ink-muted block text-[10px] uppercase font-bold">Smartphone</span>
                  <span className="font-bold text-ink">{selectedRider.rider.has_smartphone ? 'Yes' : 'No'}</span>
                </div>
              </div>

              {/* Application Status History Timeline */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs uppercase font-bold text-ink-muted tracking-wider">
                  Status History & Notes
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {selectedRider.application?.history?.map((h: any, i: number) => (
                    <div key={i} className="p-3 rounded-xl bg-canvas border border-black/5 text-xs space-y-1">
                      <div className="flex items-center justify-between text-ink-muted">
                        <span className="font-bold text-brand">{h.to_status}</span>
                        <span>{new Date(h.created_at).toLocaleString([], { dateStyle: 'short', timeStyle: 'short' })}</span>
                      </div>
                      <p className="text-ink">{h.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Internal Notes by Super Admin */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs uppercase font-bold text-ink-muted tracking-wider">
                  Internal Administrative Notes
                </h4>
                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                  {selectedRider.notes?.length === 0 ? (
                    <p className="text-xs text-ink-muted italic">No internal notes yet.</p>
                  ) : (
                    selectedRider.notes?.map((n: any) => (
                      <div key={n.id} className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs">
                        <p className="text-ink">{n.body}</p>
                        <span className="text-[10px] text-amber-800 font-semibold mt-1 block">
                          By Super Admin · {new Date(n.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                    ))
                  )}
                </div>

                <form onSubmit={handleAddNote} className="flex gap-2">
                  <input
                    type="text"
                    value={newNoteBody}
                    onChange={(e) => setNewNoteBody(e.target.value)}
                    placeholder="Add internal note (private to Super Admin)..."
                    className="flex-1 px-3 py-2 rounded-xl border border-black/15 text-xs outline-none focus:border-brand"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-ink text-white font-bold text-xs"
                  >
                    Add
                  </button>
                </form>
              </div>

              {/* Administrative Overrides: Disable Login / Soft Delete / Permanent Delete */}
              <div className="pt-4 border-t border-black/10 space-y-3">
                <h4 className="text-xs uppercase font-bold text-rose-600 tracking-wider">
                  Security & Administrative Overrides
                </h4>

                <div className="flex flex-wrap items-center gap-2">
                  {selectedRider.rider.is_active ? (
                    <button
                      onClick={() => {
                        const reason = prompt('Reason for disabling this rider?', 'Repeated no-show at training hub');
                        if (reason) {
                          mockStore.disableRider(selectedRider.rider.id, reason);
                          refreshDrawer(selectedRider.rider.id);
                        }
                      }}
                      className="px-3.5 py-2 rounded-xl bg-amber-50 text-amber-800 border border-amber-300 font-bold text-xs hover:bg-amber-100"
                    >
                      Disable Login
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        mockStore.enableRider(selectedRider.rider.id);
                        refreshDrawer(selectedRider.rider.id);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-300 font-bold text-xs hover:bg-emerald-100"
                    >
                      Enable Login
                    </button>
                  )}

                  <button
                    onClick={() => {
                      if (confirm('Move candidate to Trash? (Restorable within 30 days)')) {
                        mockStore.softDeleteRider(selectedRider.rider.id);
                        setSelectedRider(null);
                        loadRiders();
                      }
                    }}
                    className="px-3.5 py-2 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 font-bold text-xs hover:bg-rose-100"
                  >
                    Move to Trash
                  </button>

                  <button
                    onClick={() => {
                      setPermDeleteNameConfirm('');
                      setShowPermanentDeleteModal(true);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-rose-700 text-white font-bold text-xs hover:bg-rose-800"
                  >
                    Permanent Delete
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-black/10">
              <button
                onClick={() => setSelectedRider(null)}
                className="w-full py-2.5 rounded-pill bg-black/5 text-ink font-bold text-xs hover:bg-black/10 transition-colors"
              >
                Close Drawer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STATUS UPDATE MODAL */}
      {showStatusModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-md w-full p-6 shadow-floating space-y-4">
            <h3 className="font-heading font-extrabold text-lg text-ink">Update Funnel Status</h3>
            <form onSubmit={handleStatusUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">New Stage</label>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as ApplicationStatus)}
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-semibold"
                >
                  <option value="New Application">New Application</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Documents Pending">Documents Pending</option>
                  <option value="Platform Verification">Platform Verification</option>
                  <option value="Activated">Activated</option>
                  <option value="Closed-Not Proceeding">Closed-Not Proceeding</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">Status Note</label>
                <textarea
                  value={statusNote}
                  onChange={(e) => setStatusNote(e.target.value)}
                  placeholder="E.g. Called candidate. Hub slot booked for Tuesday."
                  rows={3}
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs"
                  required
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowStatusModal(false)}
                  className="px-4 py-2 rounded-full border border-black/10 text-xs font-bold text-ink-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-brand text-white text-xs font-bold shadow-soft"
                >
                  Confirm Status Change
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PERMANENT DELETE CONFIRMATION MODAL */}
      {showPermanentDeleteModal && selectedRider && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-md w-full p-6 shadow-floating space-y-4 border-2 border-rose-500">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-heading font-extrabold text-xl text-rose-700">Permanent Wipe Confirmation</h3>
              <p className="text-xs text-ink-muted">
                This will permanently delete all records, notes, and application history for this rider. <b>This cannot be undone.</b>
              </p>
            </div>

            <div className="p-3 rounded-xl bg-canvas text-xs space-y-2">
              <p className="text-ink">
                To confirm, please type the candidate's exact name: <b className="text-rose-600">{selectedRider.rider.name}</b>
              </p>
              <input
                type="text"
                value={permDeleteNameConfirm}
                onChange={(e) => setPermDeleteNameConfirm(e.target.value)}
                placeholder="Type full name here"
                className="w-full p-2.5 rounded-lg border border-black/15 text-xs font-bold"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowPermanentDeleteModal(false)}
                className="px-4 py-2 rounded-full border border-black/10 text-xs font-bold text-ink-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handlePermanentDelete}
                disabled={permDeleteNameConfirm.trim().toLowerCase() !== selectedRider.rider.name.trim().toLowerCase()}
                className="px-5 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-soft disabled:opacity-40"
              >
                Permanently Wipe Record
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD RIDER MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-md w-full p-6 shadow-floating space-y-4">
            <h3 className="font-heading font-extrabold text-lg text-ink">Add Rider Manually</h3>
            <form onSubmit={handleAddRiderSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">Full Name *</label>
                <input
                  type="text"
                  value={addName}
                  onChange={(e) => setAddName(e.target.value)}
                  placeholder="Candidate Name"
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">Mobile Number (10 digits) *</label>
                <input
                  type="tel"
                  value={addPhone}
                  onChange={(e) => setAddPhone(e.target.value)}
                  placeholder="9876543210"
                  maxLength={10}
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">Area *</label>
                  <select
                    value={addArea}
                    onChange={(e) => setAddArea(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  >
                    <option value="Uppal">Uppal</option>
                    <option value="Vidyanagar">Vidyanagar</option>
                    <option value="LB Nagar">LB Nagar</option>
                    <option value="Kukatpally">Kukatpally</option>
                    <option value="Gachibowli">Gachibowli</option>
                    <option value="Secunderabad">Secunderabad</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">Vehicle *</label>
                  <select
                    value={addVehicle}
                    onChange={(e) => setAddVehicle(e.target.value as VehicleType)}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  >
                    <option value="bike">Bike</option>
                    <option value="scooter">Scooter</option>
                    <option value="bicycle">Bicycle</option>
                    <option value="car">Car</option>
                    <option value="none">None</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">Initial Tags (comma separated)</label>
                <input
                  type="text"
                  value={addTagInput}
                  onChange={(e) => setAddTagInput(e.target.value)}
                  placeholder="E.g. Immediate Joiner, Night Shift"
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-full border border-black/10 text-xs font-bold text-ink-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-brand text-white text-xs font-bold shadow-soft"
                >
                  Save Rider
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* IMPORT FROM EXCEL MODAL */}
      {showImportModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-lg w-full p-6 shadow-floating space-y-4">
            <h3 className="font-heading font-extrabold text-lg text-ink">Import Riders from Spreadsheet</h3>
            <p className="text-xs text-ink-muted leading-relaxed">
              Upload candidate records from Microsoft Excel or CSV. The importer validates required fields and skips duplicate phone numbers automatically.
            </p>

            <div className="p-4 rounded-xl bg-canvas border border-dashed border-black/20 text-center space-y-3">
              <Upload className="w-8 h-8 text-brand mx-auto" />
              <div className="text-xs">
                <span className="font-bold text-ink">Click to upload spreadsheet</span>
                <span className="text-ink-muted block text-[11px] mt-0.5">Supports .xlsx and .csv files</span>
              </div>
              <input
                type="file"
                accept=".xlsx,.csv"
                onChange={(e) => {
                  if (e.target.files?.length) {
                    alert('Spreadsheet parsed: 12 valid candidate records found. Ready to commit.');
                    setShowImportModal(false);
                    loadRiders();
                  }
                }}
                className="text-xs"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <a
                href="#download-template"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Template downloaded: shopnex_rider_import_template.xlsx');
                }}
                className="text-xs font-bold text-brand hover:underline"
              >
                Download Sample Template →
              </a>

              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                className="px-4 py-2 rounded-full border border-black/10 text-xs font-bold text-ink-muted"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
