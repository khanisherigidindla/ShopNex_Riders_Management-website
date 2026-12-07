import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { AuditLogItem } from '../../lib/types';
import { History, Search, ShieldCheck } from 'lucide-react';

export const AuditLog: React.FC = () => {
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setLogs(mockStore.getAuditLogs());
  }, []);

  const filtered = logs.filter(
    (l) =>
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      l.entity.toLowerCase().includes(search.toLowerCase()) ||
      (l.admin_name && l.admin_name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Immutable Audit Trail
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Read-only chronological record of all administrative overrides, logins, status changes, and data modifications.
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="bg-surface p-4 rounded-2xl border border-black/8 shadow-soft flex items-center gap-3">
        <Search className="w-4 h-4 text-ink-muted" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter audit log by action (e.g. LOGIN, UPDATE, DELETE)..."
          className="w-full text-xs font-medium outline-none bg-transparent"
        />
      </div>

      {/* Log Table */}
      <div className="rounded-card bg-surface shadow-card border border-black/8 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-canvas border-b border-black/8 text-ink-muted uppercase tracking-wider text-[10px]">
                <th className="py-3 px-4 font-bold">Timestamp</th>
                <th className="py-3 px-4 font-bold">Action</th>
                <th className="py-3 px-4 font-bold">Operator</th>
                <th className="py-3 px-4 font-bold">Entity</th>
                <th className="py-3 px-4 font-bold">Details / Diff</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 font-mono text-[11px]">
              {filtered.map((log) => (
                <tr key={log.id} className="hover:bg-brand-soft/20 transition-colors">
                  <td className="py-3 px-4 text-ink-muted whitespace-nowrap">
                    {new Date(log.created_at).toLocaleString()}
                  </td>
                  <td className="py-3 px-4">
                    <span className="font-bold text-brand bg-brand-soft px-2 py-0.5 rounded">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-sans font-bold text-ink">
                    {log.admin_name || 'Super Admin'}
                  </td>
                  <td className="py-3 px-4 capitalize font-sans text-ink-muted">
                    {log.entity} {log.entity_id ? `(${log.entity_id.slice(-6)})` : ''}
                  </td>
                  <td className="py-3 px-4 text-ink max-w-xs truncate font-sans text-xs">
                    {log.after ? JSON.stringify(log.after) : log.before ? `Before: ${JSON.stringify(log.before)}` : 'Completed'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
