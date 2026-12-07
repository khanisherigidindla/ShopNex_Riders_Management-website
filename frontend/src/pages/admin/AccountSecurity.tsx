import React, { useState, useEffect } from 'react';
import { mockStore } from '../../lib/mockStore';
import { SuperAdminUser } from '../../lib/types';
import {
  Shield,
  KeyRound,
  UserPlus,
  Lock,
  Smartphone,
  Check,
  AlertCircle,
  Copy,
  Trash2,
} from 'lucide-react';

export const AccountSecurity: React.FC = () => {
  const [admins, setAdmins] = useState<SuperAdminUser[]>([]);
  const [inviteName, setInviteName] = useState('');
  const [inviteEmail, setInviteEmail] = useState('');
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);
  const [copiedLink, setCopiedLink] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState(false);

  const loadAdmins = () => {
    setAdmins(mockStore.getSuperAdmins());
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const handleInvite = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteName.trim() || !inviteEmail.trim()) return;

    const res = mockStore.inviteSuperAdmin(inviteName.trim(), inviteEmail.trim());
    setGeneratedLink(res.setupUrl);
    setInviteName('');
    setInviteEmail('');
    loadAdmins();
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 10) {
      alert('New password must be at least 10 characters.');
      return;
    }
    setPasswordSuccess(true);
    setCurrentPassword('');
    setNewPassword('');
    setTimeout(() => setPasswordSuccess(false), 3000);
  };

  const handleToggleAdmin = (id: string) => {
    mockStore.toggleAdminStatus(id);
    loadAdmins();
  };

  const handleDeleteAdmin = (id: string) => {
    try {
      if (confirm('Delete this Super Admin account?')) {
        mockStore.deleteAdmin(id);
        loadAdmins();
      }
    } catch (err: any) {
      alert(err.message || 'Cannot delete admin');
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-ink">
          Security, Credentials & Team
        </h1>
        <p className="text-xs sm:text-sm text-ink-muted">
          Manage master authentication, multi-factor authenticator app settings, and team Super Admins.
        </p>
      </div>

      {/* Change Password Card */}
      <div className="p-6 sm:p-8 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
        <h3 className="font-heading font-extrabold text-lg text-ink flex items-center gap-2">
          <Lock className="w-5 h-5 text-brand" />
          <span>Change Super Admin Password</span>
        </h3>

        {passwordSuccess && (
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-800 text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-600" />
            <span>Master password updated successfully!</span>
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
          <div>
            <label className="block text-xs font-bold uppercase text-ink mb-1">
              Current Password
            </label>
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase text-ink mb-1">
              New Password (min 10 characters)
            </label>
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Min 10 characters"
              className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
              required
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-pill bg-brand hover:bg-brand-hover text-white font-bold text-xs shadow-soft transition-all active:scale-95"
          >
            Update Password
          </button>
        </form>
      </div>

      {/* Invite Super Admin */}
      <div className="p-6 sm:p-8 rounded-card bg-surface shadow-card border border-black/8 space-y-4">
        <h3 className="font-heading font-extrabold text-lg text-ink flex items-center gap-2">
          <UserPlus className="w-5 h-5 text-accent" />
          <span>Invite Secondary Super Admin</span>
        </h3>
        <p className="text-xs text-ink-muted">
          Generates a one-time 24-hour setup link where the invited owner configures their own password and scans their 2FA code.
        </p>

        {generatedLink && (
          <div className="p-4 rounded-2xl bg-brand-soft border border-brand/20 space-y-2">
            <span className="text-xs font-bold text-brand block uppercase tracking-wider">
              One-Time Handover Link (Copy & Send)
            </span>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={generatedLink}
                readOnly
                className="w-full p-2.5 rounded-xl border border-black/15 bg-white text-xs font-mono text-ink"
              />
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(generatedLink);
                  setCopiedLink(true);
                  setTimeout(() => setCopiedLink(false), 2000);
                }}
                className="px-4 py-2.5 rounded-xl bg-brand text-white text-xs font-bold flex items-center gap-1 shrink-0"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleInvite} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <input
              type="text"
              value={inviteName}
              onChange={(e) => setInviteName(e.target.value)}
              placeholder="Owner / Admin Name"
              className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
              required
            />
          </div>
          <div>
            <input
              type="email"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              placeholder="owner@domain.com"
              className="w-full p-2.5 rounded-xl border border-black/15 text-xs font-medium"
              required
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-pill bg-accent hover:bg-accent-hover text-white font-bold text-xs shadow-soft transition-colors"
            >
              Generate Setup Link
            </button>
          </div>
        </form>

        {/* Existing Super Admins Table */}
        <div className="pt-4 border-t border-black/10">
          <h4 className="text-xs uppercase font-bold text-ink-muted mb-3">
            Active Super Admin Accounts
          </h4>
          <div className="space-y-2">
            {admins.map((adm) => (
              <div
                key={adm.id}
                className="p-3.5 rounded-xl bg-canvas border border-black/5 flex items-center justify-between text-xs"
              >
                <div>
                  <span className="font-bold text-ink">{adm.name}</span>
                  <span className="text-ink-muted block text-[11px]">{adm.email}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      adm.is_active ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {adm.is_active ? 'Active' : 'Disabled'}
                  </span>

                  {admins.length > 1 && (
                    <>
                      <button
                        onClick={() => handleToggleAdmin(adm.id)}
                        className="text-ink-muted hover:underline text-[11px]"
                      >
                        {adm.is_active ? 'Disable' : 'Enable'}
                      </button>
                      <button
                        onClick={() => handleDeleteAdmin(adm.id)}
                        className="text-rose-600 hover:text-rose-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
