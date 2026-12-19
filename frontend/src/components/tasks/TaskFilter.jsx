import { useId } from 'react';
import { Search } from 'lucide-react';
import { PRIORITIES, SORT_OPTIONS, STATUSES } from '../../utils/constants.js';

export default function TaskFilter({ filters, onChange }) {
  const searchId = useId();
  const statusId = useId();
  const priorityId = useId();
  const sortId = useId();
  const overdueId = useId();

  const update = (key, value) => {
    onChange({ ...filters, [key]: value });
  };

  return (
    <search className="glass-card rounded-2xl p-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <label htmlFor={searchId} className="sr-only">
            Search tasks
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id={searchId}
            type="search"
            value={filters.search}
            onChange={(e) => update('search', e.target.value)}
            placeholder="Search by title or description..."
            className="w-full rounded-xl border border-white/10 bg-white/5 py-2.5 pl-10 pr-3.5 text-sm text-white placeholder-slate-500 focus:border-[#00c996] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={statusId} className="sr-only">
            Filter by status
          </label>
          <select
            id={statusId}
            value={filters.status}
            onChange={(e) => update('status', e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#0d141f] px-3 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={priorityId} className="sr-only">
            Filter by priority
          </label>
          <select
            id={priorityId}
            value={filters.priority}
            onChange={(e) => update('priority', e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#0d141f] px-3 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
          >
            <option value="All">All Priorities</option>
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p} Priority
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={sortId} className="sr-only">
            Sort tasks
          </label>
          <select
            id={sortId}
            value={filters.sort}
            onChange={(e) => update('sort', e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#0d141f] px-3 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <input
          id={overdueId}
          type="checkbox"
          checked={filters.overdueOnly}
          onChange={(e) => update('overdueOnly', e.target.checked)}
          className="h-4 w-4 rounded border-white/20 bg-white/5 accent-[#00c996]"
        />
        <label htmlFor={overdueId} className="text-xs font-medium text-slate-300">
          Show overdue tasks only
        </label>
      </div>
    </search>
  );
}
