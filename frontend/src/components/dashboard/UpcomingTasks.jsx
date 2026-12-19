import { Calendar, AlertCircle } from 'lucide-react';
import { PRIORITY_BADGE_STYLES } from '../../utils/constants.js';
import { formatDate, isDueToday } from '../../utils/dateUtils.js';

export default function UpcomingTasks({ tasks = [] }) {
  return (
    <div className="glass-card rounded-2xl p-5">
      <div className="mb-4">
        <h3 className="text-base font-semibold text-white">Upcoming Deadlines</h3>
        <p className="text-xs text-slate-400">Active tasks ordered by due date</p>
      </div>

      {tasks.length === 0 ? (
        <p className="py-8 text-center text-sm text-slate-400">
          All caught up! No upcoming deadlines.
        </p>
      ) : (
        <ul className="space-y-2.5">
          {tasks.map((task) => {
            const dueToday = isDueToday(task.deadline, task.status);
            return (
              <li
                key={task.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/5 bg-white/[0.02] px-3.5 py-2.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-sm font-medium text-white">{task.title}</p>
                    {dueToday && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                        <AlertCircle className="h-3 w-3" /> Today
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="h-3 w-3" />
                    {formatDate(task.deadline)}
                  </p>
                </div>
                <span className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${PRIORITY_BADGE_STYLES[task.priority]}`}>
                  {task.priority}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
