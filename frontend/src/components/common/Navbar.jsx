import { LogIn, LogOut, Menu, Plus, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth.js';

export default function Navbar({ onMenuClick, onNewTask, onToggleAI }) {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-[#05070a]/80 px-4 backdrop-blur-xl sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="rounded-lg p-2 text-slate-300 transition hover:bg-white/10 hover:text-white lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:block">
          <p className="text-xs uppercase tracking-wider text-slate-400">Workspace</p>
          <p className="text-sm font-medium text-white">
            {user ? `Welcome back, ${user.name}` : 'Welcome to TaskFlow'}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        {onNewTask && (
          <button
            type="button"
            onClick={onNewTask}
            className="brand-gradient inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-semibold text-white shadow-lg shadow-[#00c996]/15 transition hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">New Task</span>
          </button>
        )}

        {onToggleAI && (
          <button
            type="button"
            onClick={onToggleAI}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#00c996]/30 bg-[#003d4d]/40 px-3 py-2 text-sm font-medium text-[#38e8bc] transition hover:bg-[#003d4d]/70"
          >
            <Sparkles className="h-4 w-4" />
            <span className="hidden md:inline">AI Assistant</span>
          </button>
        )}

        {user ? (
          <button
            type="button"
            onClick={logout}
            title="Log out"
            aria-label="Log out"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300 transition hover:bg-rose-500/15 hover:text-rose-300"
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
        ) : (
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
          >
            <LogIn className="h-4 w-4" />
            <span className="hidden sm:inline">Sign In</span>
          </Link>
        )}
      </div>
    </header>
  );
}
