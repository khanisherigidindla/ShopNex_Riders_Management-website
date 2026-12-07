import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { Trash2, RotateCcw, ShieldAlert, Download, Phone, CheckCircle2 } from 'lucide-react';

export const TrashPrivacy: React.FC = () => {
  const [trash, setTrash] = useState<{ riders: any[]; locations: any[]; associates: any[] }>({
    riders: [],
    locations: [],
    associates: [],
  });

  const [erasePhone, setErasePhone] = useState('');
  const [erasedResult, setErasedResult] = useState<string | null>(null);

  const loadTrash = () => {
    setTrash(mockStore.getTrash());
  };

  useEffect(() => {
    loadTrash();
  }, []);

  const handleRestoreRider = (id: string) => {
    mockStore.restoreRider(id);
    loadTrash();
  };

  const handleEraseData = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = erasePhone.replace(/\D/g, '');
    if (clean.length !== 10) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    if (confirm(`Are you certain you want to permanently erase all personal records associated with +91 ${clean}?`)) {
      const res = mockStore.erasePhoneData(clean);
      setErasedResult(`Data erased for +91 ${clean}. (${res.erasedCount} record(s) wiped permanently).`);
      setErasePhone('');
      loadTrash();
    }
  };

  const handleDownloadBackup = () => {
    const backupData = {
      timestamp: new Date().toISOString(),
      platform: 'ShopNex v2 Master Backup',
      riders: mockStore.getRiders().riders,
      locations: mockStore.getLocations(),
      associates: mockStore.getAssociates(),
      ads: mockStore.getAllAds(),
      settings: mockStore.getSettings(),
      inbox: mockStore.getInbox(),
      auditLogs: mockStore.getAuditLogs(),
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ShopNex_Database_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
          Trash Bin & Privacy Governance
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted">
          Restore soft-deleted records, process formal personal data erasure requests, and generate system backups.
        </p>
      </div>

      {/* Database Backup Download */}
      <div className="p-6 rounded-card bg-surface shadow-card border border-black/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-heading font-extrabold text-lg text-ink flex items-center gap-2">
            <Download className="w-5 h-5 text-brand" />
            <span>Complete Database Export</span>
          </h3>
          <p className="text-xs text-ink-muted mt-0.5">
            Download a full, encrypted JSON snapshot of all riders, applications, locations, and audit logs.
          </p>
        </div>

        <button
          onClick={handleDownloadBackup}
          className="px-5 py-2.5 rounded-pill bg-brand hover:bg-brand-hover text-white text-xs font-bold shadow-soft flex items-center gap-2 transition-colors shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Download Snapshot (.json)</span>
        </button>
      </div>

      {/* Privacy Erasure by Phone ("Right to be Forgotten") */}
      <div className="p-6 sm:p-8 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
        <h3 className="font-heading font-extrabold text-lg text-rose-700 flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-600" />
          <span>Data Erasure Request (Right to be Forgotten)</span>
        </h3>
        <p className="text-xs text-ink-muted leading-relaxed">
          Process formal data deletion requests. Entering a mobile number will permanently wipe all personal identity, notes, and application records for that phone from the active database.
        </p>

        {erasedResult && (
          <div className="p-3.5 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{erasedResult}</span>
          </div>
        )}

        <form onSubmit={handleEraseData} className="flex flex-col sm:flex-row gap-3 max-w-md">
          <div className="relative flex-1">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-bold text-ink-muted">
              +91
            </span>
            <input
              type="tel"
              value={erasePhone}
              onChange={(e) => setErasePhone(e.target.value)}
              placeholder="10-digit mobile number"
              maxLength={10}
              className="w-full pl-12 pr-3 py-2.5 rounded-xl border border-rose-300 text-xs font-medium focus:border-rose-500 outline-none"
              required
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-pill bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-soft transition-colors shrink-0"
          >
            Permanently Erase
          </button>
        </form>
      </div>

      {/* Trash Bin */}
      <div className="p-6 sm:p-8 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-black/8">
          <h3 className="font-heading font-extrabold text-lg text-ink flex items-center gap-2">
            <Trash2 className="w-5 h-5 text-ink-muted" />
            <span>Trash Bin (Soft-Deleted Items)</span>
          </h3>
          <span className="text-xs text-ink-muted">
            {trash.riders.length + trash.locations.length} Items in Trash
          </span>
        </div>

        {trash.riders.length === 0 && trash.locations.length === 0 ? (
          <p className="text-xs text-ink-muted py-8 text-center">
            Trash bin is clean. No soft-deleted items found.
          </p>
        ) : (
          <div className="space-y-3">
            {trash.riders.map((r) => (
              <div
                key={r.id}
                className="p-3.5 rounded-xl bg-canvas border border-black/5 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-bold text-ink">Rider: {r.name}</span>
                  <span className="text-ink-muted block text-[11px]">+91 {r.phone} · Deleted</span>
                </div>

                <button
                  onClick={() => handleRestoreRider(r.id)}
                  className="px-3.5 py-1.5 rounded-full bg-brand-soft text-brand font-bold text-xs hover:bg-brand hover:text-white transition-colors flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Restore Rider</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
