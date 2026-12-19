import { AlertTriangle, Calendar, CheckCircle2, Edit3, Eye, Trash2 } from 'lucide-react';
import { PRIORITY_BADGE_STYLES, STATUS_BADGE_STYLES } from '../../utils/constants.js';
import { formatDate, isDueToday } from '../../utils/dateUtils.js';

export default function TaskCard({ task, onEdit, onDelete, onView, onToggleComplete }) {
  const isCompleted = task.status === 'Completed';
  const dueToday = isDueToday(task.deadline, task.status);

  return (
    <article
      className={`glass-card flex flex-col justify-between rounded-2xl p-5 transition hover:border-white/20 ${
        task.is_overdue ? 'border-rose-500/35 bg-rose-950/10' : ''
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <button
              type="button"
              onClick={() => onToggleComplete(task)}
              aria-label={isCompleted ? `Mark "${task.title}" as pending` : `Mark "${task.title}" as completed`}
              className={`mt-0.5 rounded-full p-0.5 transition ${
                isCompleted
                  ? 'text-[#00c996] hover:text-slate-300'
                  : 'text-slate-500 hover:text-[#00c996]'
              }`}
            >
              <CheckCircle2 className="h-5 w-5" />
            </button>
            <h3
              className={`text-base font-semibold leading-snug ${
                isCompleted ? 'text-slate-400 line-through' : 'text-white'
              }`}
            >
              {task.title}
            </h3>
          </div>
          <span
            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
              PRIORITY_BADGE_STYLES[task.priority]
            }`}
          >
            {task.priority}
          </span>
        </div>

        {task.description && (
          <p className="mt-2.5 line-clamp-2 text-sm leading-relaxed text-slate-400">
            {task.description}
          </p>
        )}
      </div>

      <div className="mt-4 space-y-3 border-t border-white/10 pt-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <span>Due {formatDate(task.deadline)}</span>
          </div>

          <div className="flex items-center gap-1.5">
            {task.is_overdue && (
              <span className="inline-flex items-center gap-1 rounded-full border border-rose-500/40 bg-rose-500/15 px-2 py-0.5 text-[11px] font-semibold text-rose-300">
                <AlertTriangle className="h-3 w-3" /> Overdue
              </span>
            )}
            {!task.is_overdue && dueToday && (
              <span className="rounded-full border border-amber-500/40 bg-amber-500/15 px-2 py-0.5 text-[11px] font-semibold text-amber-300">
                Due Today
              </span>
            )}
            <span
              className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                STATUS_BADGE_STYLES[task.status]
              }`}
            >
              {task.status}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-end gap-1.5">
          <button
            type="button"
            onClick={() => onView(task)}
            aria-label={`View details for ${task.title}`}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-white"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onEdit(task)}
            aria-label={`Edit ${task.title}`}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-white/10 hover:text-[#38e8bc]"
          >
            <Edit3 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(task)}
            aria-label={`Delete ${task.title}`}
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-rose-500/15 hover:text-rose-300"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
