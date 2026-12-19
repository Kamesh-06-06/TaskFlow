import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';

const COLORS = ['#00c996', '#06b6d4', '#64748b'];

export default function ProgressChart({ stats }) {
  const completed = stats?.completedTasks ?? 0;
  const inProgress = stats?.inProgressTasks ?? 0;
  const pending = stats?.pendingTasks ?? 0;
  const total = stats?.totalTasks ?? 0;
  const percentage = stats?.completionPercentage ?? 0;

  const data = [
    { name: 'Completed', value: completed },
    { name: 'In Progress', value: inProgress },
    { name: 'Pending', value: pending },
  ].filter((item) => item.value > 0);

  return (
    <div className="glass-card flex flex-col justify-between rounded-2xl p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-white">Task Completion</h3>
          <p className="text-xs text-slate-400">Overall status distribution</p>
        </div>
        <span className="rounded-full border border-[#00c996]/30 bg-[#00c996]/15 px-3 py-1 text-xs font-semibold text-[#38e8bc]">
          {percentage}% Done
        </span>
      </div>

      {total === 0 ? (
        <div className="flex h-56 items-center justify-center text-sm text-slate-400">
          Create your first task to see progress analytics.
        </div>
      ) : (
        <div className="relative mt-4 h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={58}
                outerRadius={82}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry, idx) => (
                  <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0b111a',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '0.75rem',
                  color: '#f8fafc',
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-white">{percentage}%</span>
            <span className="text-xs text-slate-400">{completed}/{total} tasks</span>
          </div>
        </div>
      )}

      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-center text-xs">
        <div>
          <span className="block font-semibold text-[#00c996]">{completed}</span>
          <span className="text-slate-400">Completed</span>
        </div>
        <div>
          <span className="block font-semibold text-cyan-300">{inProgress}</span>
          <span className="text-slate-400">In Progress</span>
        </div>
        <div>
          <span className="block font-semibold text-slate-300">{pending}</span>
          <span className="text-slate-400">Pending</span>
        </div>
      </div>
    </div>
  );
}
