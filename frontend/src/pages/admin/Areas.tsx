import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { LocationItem, LocationStatus } from '../../lib/types';
import { StatusPill } from '../../components/site/StatusPill';
import {
  MapPin,
  PlusCircle,
  Edit,
  Trash2,
  Users,
  CheckCircle2,
  AlertCircle,
  XCircle,
  X,
  Search,
} from 'lucide-react';

export const Areas: React.FC = () => {
  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingLoc, setEditingLoc] = useState<LocationItem | null>(null);

  // Form
  const [nameEn, setNameEn] = useState('');
  const [nameTe, setNameTe] = useState('');
  const [city, setCity] = useState('Hyderabad');
  const [status, setStatus] = useState<LocationStatus>('open');
  const [noteEn, setNoteEn] = useState('');
  const [noteTe, setNoteTe] = useState('');
  const [capacity, setCapacity] = useState(50);

  const loadAreas = () => {
    setLocations(mockStore.getLocations());
  };

  useEffect(() => {
    loadAreas();
  }, []);

  const openAddModal = () => {
    setEditingLoc(null);
    setNameEn('');
    setNameTe('');
    setCity('Hyderabad');
    setStatus('open');
    setNoteEn('');
    setNoteTe('');
    setCapacity(50);
    setShowModal(true);
  };

  const openEditModal = (loc: LocationItem) => {
    setEditingLoc(loc);
    setNameEn(loc.name_en);
    setNameTe(loc.name_te);
    setCity(loc.city);
    setStatus(loc.status);
    setNoteEn(loc.note_en || '');
    setNoteTe(loc.note_te || '');
    setCapacity(loc.capacity);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameEn.trim()) return;

    if (editingLoc) {
      mockStore.updateLocation(editingLoc.id, {
        name_en: nameEn.trim(),
        name_te: nameTe.trim() || nameEn.trim(),
        city,
        status,
        note_en: noteEn,
        note_te: noteTe,
        capacity,
      });
    } else {
      mockStore.addLocation({
        name_en: nameEn.trim(),
        name_te: nameTe.trim() || nameEn.trim(),
        city,
        status,
        note_en: noteEn,
        note_te: noteTe,
        capacity,
      });
    }

    setShowModal(false);
    loadAreas();
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Are you sure you want to retire area "${name}"?`)) {
      mockStore.deleteLocation(id);
      loadAreas();
    }
  };

  const toggleQuickStatus = (loc: LocationItem) => {
    const nextStatus: LocationStatus =
      loc.status === 'open' ? 'paused' : loc.status === 'paused' ? 'closed' : 'open';
    mockStore.updateLocation(loc.id, { status: nextStatus });
    loadAreas();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Recruitment Areas & Locations
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Configure deliverable zones in Hyderabad, update target rider quotas, and manage public notices.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-5 py-2.5 rounded-pill bg-brand hover:bg-brand-hover text-white text-xs font-bold shadow-soft flex items-center gap-1.5 transition-colors self-start sm:self-auto"
        >
          <PlusCircle className="w-3.5 h-3.5" />
          <span>Add New Area</span>
        </button>
      </div>

      {/* Areas Table / Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {locations.map((loc) => (
          <div
            key={loc.id}
            className="rounded-card bg-surface p-6 border border-black/8 shadow-card flex flex-col justify-between space-y-4 hover:border-brand/40 transition-colors"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <h3 className="font-heading font-extrabold text-xl text-ink">
                    {loc.name_en}
                  </h3>
                  <span className="text-xs text-brand font-semibold block">
                    {loc.name_te}
                  </span>
                </div>
                <StatusPill status={loc.status} size="sm" />
              </div>

              <div className="flex items-center gap-4 text-xs text-ink-muted mb-3">
                <span className="flex items-center gap-1 font-medium">
                  <MapPin className="w-3.5 h-3.5 text-accent" />
                  <span>{loc.city}</span>
                </span>
                <span className="flex items-center gap-1 font-medium">
                  <Users className="w-3.5 h-3.5 text-brand" />
                  <span>
                    <b>{loc.applicant_count || 0}</b> / {loc.capacity} Riders
                  </span>
                </span>
              </div>

              {loc.note_en && (
                <p className="text-xs text-ink-muted line-clamp-2 leading-relaxed bg-canvas p-3 rounded-xl border border-black/5">
                  {loc.note_en}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="pt-3 border-t border-black/5 flex items-center justify-between text-xs font-semibold">
              <button
                onClick={() => toggleQuickStatus(loc)}
                className="px-3 py-1 rounded-full bg-black/5 hover:bg-black/10 text-ink text-[11px] transition-colors"
                title="Click to cycle status (Open -> Paused -> Closed)"
              >
                Change Status
              </button>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEditModal(loc)}
                  className="p-1.5 rounded-lg text-ink hover:bg-brand-soft hover:text-brand transition-colors"
                  title="Edit details"
                >
                  <Edit className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDelete(loc.id, loc.name_en)}
                  className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors"
                  title="Retire area"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-lg w-full p-6 shadow-floating space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-black/10">
              <h3 className="font-heading font-extrabold text-lg text-ink">
                {editingLoc ? 'Edit Area Details' : 'Add Deliverable Area'}
              </h3>
              <button onClick={() => setShowModal(false)} className="p-1 text-ink-muted">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">
                    Area Name (English) *
                  </label>
                  <input
                    type="text"
                    value={nameEn}
                    onChange={(e) => setNameEn(e.target.value)}
                    placeholder="E.g. Uppal"
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">
                    Area Name (Telugu) *
                  </label>
                  <input
                    type="text"
                    value={nameTe}
                    onChange={(e) => setNameTe(e.target.value)}
                    placeholder="ఉదా: ఉప్పల్"
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium font-telugu"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as LocationStatus)}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  >
                    <option value="open">Open</option>
                    <option value="paused">Paused</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-ink mb-1">Target Quota</label>
                  <input
                    type="number"
                    value={capacity}
                    onChange={(e) => setCapacity(parseInt(e.target.value, 10) || 50)}
                    className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">
                  Public Note (English)
                </label>
                <textarea
                  value={noteEn}
                  onChange={(e) => setNoteEn(e.target.value)}
                  placeholder="E.g. High demand for food & grocery deliveries. Immediate onboarding."
                  rows={2}
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-ink mb-1">
                  Public Note (Telugu)
                </label>
                <textarea
                  value={noteTe}
                  onChange={(e) => setNoteTe(e.target.value)}
                  placeholder="ఉదా: ఫుడ్ మరియు కిరాణా డెలివరీలకు అధిక డిమాండ్ ఉంది."
                  rows={2}
                  className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium font-telugu"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-full border border-black/10 text-xs font-bold text-ink-muted"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-full bg-brand text-white text-xs font-bold shadow-soft"
                >
                  Save Area
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
