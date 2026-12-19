import { useId, useState } from 'react';
import { LogOut, ShieldCheck, User } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.js';
import * as authService from '../services/authService.js';
import { getApiErrorMessage } from '../services/api.js';
import { formatDate } from '../utils/dateUtils.js';

export default function Settings() {
  const { user, logout } = useAuth();
  const currentId = useId();
  const nextId = useId();

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFeedback({ type: '', text: '' });
    try {
      await authService.changePassword({ currentPassword, newPassword });
      setCurrentPassword('');
      setNewPassword('');
      setFeedback({ type: 'success', text: 'Password updated successfully.' });
    } catch (err) {
      setFeedback({ type: 'error', text: getApiErrorMessage(err, 'Failed to update password.') });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Account Settings</h1>
        <p className="text-sm text-slate-400">Manage your profile and security preferences.</p>
      </div>

      <section className="glass-card rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="brand-gradient flex h-12 w-12 items-center justify-center rounded-xl text-white">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">{user?.name}</h2>
            <p className="text-sm text-slate-400">{user?.email}</p>
          </div>
        </div>
        <p className="mt-4 text-xs text-slate-400">
          Member since {formatDate(user?.created_at)}
        </p>
      </section>

      <section className="glass-card rounded-2xl p-6">
        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-[#00c996]" />
          <h2 className="text-base font-semibold text-white">Change Password</h2>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          {feedback.text && (
            <div
              role="status"
              className={`rounded-xl border px-4 py-2.5 text-sm ${
                feedback.type === 'success'
                  ? 'border-[#00c996]/30 bg-[#00c996]/10 text-[#38e8bc]'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <div>
            <label htmlFor={currentId} className="mb-1.5 block text-sm font-medium text-slate-200">
              Current Password
            </label>
            <input
              id={currentId}
              type="password"
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor={nextId} className="mb-1.5 block text-sm font-medium text-slate-200">
              New Password
            </label>
            <input
              id={nextId}
              type="password"
              required
              minLength={6}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="brand-gradient rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-50"
          >
            {saving ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      </section>

      <section className="glass-card flex items-center justify-between rounded-2xl p-6">
        <div>
          <h2 className="text-base font-semibold text-white">Sign Out</h2>
          <p className="text-xs text-slate-400">Clear your current httpOnly session cookie.</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm font-medium text-rose-300 transition hover:bg-rose-500/20"
        >
          <LogOut className="h-4 w-4" />
          Log out
        </button>
      </section>
    </div>
  );
}
