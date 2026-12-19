import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { PRIORITY_BADGE_STYLES, STATUS_BADGE_STYLES } from '../../utils/constants.js';
import { formatDate } from '../../utils/dateUtils.js';

export default function RecentTasks({ tasks = [] }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-white">Recent Tasks</h3>
          <p className="text-xs text-slate-400">Latest added items</p>
        </div>
        <Link
          to="/tasks"
          className="inline-flex items-center gap-1 text-xs font-medium text-[#38e8bc] hover:underline"
        >
          View all <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {tasks.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">No tasks yet.</p>
      ) : (
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-white">{task.title}</p>
                <div className="mt-1 flex items-center gap-2 text-xs text-slate-400">
                  <Clock className="h-3 w-3" />
                  <span>Due {formatDate(task.deadline)}</span>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${PRIORITY_BADGE_STYLES[task.priority]}`}>
                  {task.priority}
                </span>
                <span className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${STATUS_BADGE_STYLES[task.status]}`}>
                  {task.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
