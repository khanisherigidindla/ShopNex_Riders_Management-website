import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { Associate, AssociateStatus } from '../../lib/types';
import { StatusPill } from '../../components/site/StatusPill';
import {
  UserCheck,
  Search,
  CheckCircle2,
  XCircle,
  Phone,
  Mail,
  Users,
  QrCode,
  Share2,
} from 'lucide-react';

export const Associates: React.FC = () => {
  const [associates, setAssociates] = useState<Associate[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  const loadAssociates = () => {
    setAssociates(mockStore.getAssociates());
  };

  useEffect(() => {
    loadAssociates();
  }, []);

  const handleStatusChange = (id: string, status: AssociateStatus) => {
    mockStore.updateAssociateStatus(id, status);
    loadAssociates();
  };

  const handleToggleActive = (id: string) => {
    mockStore.toggleAssociateActive(id);
    loadAssociates();
  };

  const filtered = associates.filter((a) => {
    const matchesSearch =
      a.name.toLowerCase().includes(search.toLowerCase()) ||
      a.phone.includes(search) ||
      a.code.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || a.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
            Associates & Referral Network
          </h1>
          <p className="text-xs sm:text-sm text-ink-muted">
            Manage local Area Coordinators, approve pending registrations, and inspect referral productivity.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-surface p-4 rounded-2xl border border-black/8 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search className="w-4 h-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by associate name, phone, or code (SNA-######)..."
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-black/15 text-xs font-medium focus:border-brand outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 rounded-xl border border-black/15 text-xs font-medium bg-white text-ink outline-none"
        >
          <option value="all">All Statuses</option>
          <option value="approved">Approved</option>
          <option value="pending">Pending Review</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {/* Associates List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((assoc) => (
          <div
            key={assoc.id}
            className={`rounded-card bg-surface p-6 border border-black/8 shadow-card flex flex-col justify-between space-y-4 ${
              !assoc.is_active ? 'opacity-60 bg-black/2' : ''
            }`}
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <span className="text-[11px] font-mono font-bold text-brand block">
                    {assoc.code}
                  </span>
                  <h3 className="font-heading font-extrabold text-lg text-ink">
                    {assoc.name}
                  </h3>
                  <span className="text-xs text-ink-muted capitalize font-medium">
                    {assoc.role === 'coordinator' ? 'Area Coordinator' : 'Recruitment Associate'}
                  </span>
                </div>
                <StatusPill status={assoc.status} size="sm" />
              </div>

              <div className="space-y-1.5 text-xs text-ink-muted py-2 border-y border-black/5 my-3">
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-brand" />
                  <span>+91 {assoc.phone}</span>
                </div>
                {assoc.email && (
                  <div className="flex items-center gap-2">
                    <Mail className="w-3.5 h-3.5 text-accent" />
                    <span>{assoc.email}</span>
                  </div>
                )}
                {assoc.background && (
                  <p className="text-[11px] text-ink-muted pt-1 italic line-clamp-2">
                    "{assoc.background}"
                  </p>
                )}
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-ink">Candidates Referred:</span>
                <span className="font-heading font-extrabold text-base text-accent">
                  {assoc.referral_count || 0}
                </span>
              </div>
            </div>

            {/* Approval / Status Controls */}
            <div className="pt-3 border-t border-black/5 flex items-center justify-between text-xs">
              {assoc.status === 'pending' ? (
                <div className="flex items-center gap-2 w-full">
                  <button
                    onClick={() => handleStatusChange(assoc.id, 'approved')}
                    className="flex-1 py-1.5 rounded-pill bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => handleStatusChange(assoc.id, 'rejected')}
                    className="flex-1 py-1.5 rounded-pill bg-rose-50 text-rose-700 hover:bg-rose-100 font-bold text-xs"
                  >
                    Reject
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between w-full">
                  <button
                    onClick={() => handleToggleActive(assoc.id)}
                    className={`px-3 py-1 rounded-full font-bold text-[11px] ${
                      assoc.is_active
                        ? 'bg-rose-50 text-rose-700 hover:bg-rose-100'
                        : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    }`}
                  >
                    {assoc.is_active ? 'Disable Associate' : 'Enable Associate'}
                  </button>

                  <button
                    onClick={() =>
                      handleStatusChange(
                        assoc.id,
                        assoc.status === 'approved' ? 'rejected' : 'approved'
                      )
                    }
                    className="text-ink-muted hover:text-ink text-[11px] underline"
                  >
                    Flip Status
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
