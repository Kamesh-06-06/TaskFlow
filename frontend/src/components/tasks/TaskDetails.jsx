import { AlertTriangle, Calendar, Clock } from 'lucide-react';
import { PRIORITY_BADGE_STYLES, STATUS_BADGE_STYLES } from '../../utils/constants.js';
import { formatDate } from '../../utils/dateUtils.js';

export default function TaskDetails({ task, onEdit, onClose }) {
  if (!task) return null;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${PRIORITY_BADGE_STYLES[task.priority]}`}>
          {task.priority} Priority
        </span>
        <span className={`rounded-full border px-3 py-1 text-xs font-medium ${STATUS_BADGE_STYLES[task.status]}`}>
          {task.status}
        </span>
        {task.is_overdue && (
          <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-3 py-1 text-xs font-semibold text-rose-300">
            <AlertTriangle className="h-3.5 w-3.5" /> Overdue
          </span>
        )}
      </div>

      <div>
        <h3 className="text-xl font-bold text-white">{task.title}</h3>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-300">
          {task.description || 'No description provided.'}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:grid-cols-2">
        <div className="flex items-center gap-2.5 text-sm">
          <Clock className="h-4 w-4 text-slate-400" />
          <div>
            <p className="text-xs text-slate-400">Start Date</p>
            <p className="font-medium text-white">{formatDate(task.start_date)}</p>
          </div>
        </div>
        <div className="flex items-center gap-2.5 text-sm">
          <Calendar className="h-4 w-4 text-[#00c996]" />
          <div>
            <p className="text-xs text-slate-400">Deadline</p>
            <p className="font-medium text-white">{formatDate(task.deadline)}</p>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={onClose}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 hover:bg-white/10"
        >
          Close
        </button>
        <button
          type="button"
          onClick={() => {
            onClose();
            onEdit(task);
          }}
          className="brand-gradient rounded-xl px-4 py-2 text-sm font-semibold text-white hover:opacity-90"
        >
          Edit Task
        </button>
      </div>
    </div>
  );
}
