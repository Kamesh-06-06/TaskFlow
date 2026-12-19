import { useEffect } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useTasks } from '../hooks/useTasks.js';
import ProgressChart from '../components/dashboard/ProgressChart.jsx';
import Loader from '../components/common/Loader.jsx';
import { formatDate } from '../utils/dateUtils.js';

export default function Analytics() {
  const { stats, loadingStats, loadDashboard } = useTasks();

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loadingStats && !stats) {
    return <Loader label="Loading analytics..." />;
  }

  const priorityData = stats?.priorityBreakdown || [];
  const weeklyData = (stats?.weeklyTrend || []).map((item) => ({
    ...item,
    label: formatDate(item.day),
  }));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Productivity Analytics</h1>
        <p className="text-sm text-slate-400">
          Track completion velocity, priority distribution, and weekly momentum.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ProgressChart stats={stats} />

        <div className="glass-card rounded-2xl p-5">
          <h2 className="text-base font-semibold text-white">Priority Breakdown</h2>
          <p className="text-xs text-slate-400">Total vs completed tasks per priority</p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={priorityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                <XAxis dataKey="priority" stroke="#94a3b8" fontSize={12} />
                <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0b111a',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '0.75rem',
                  }}
                />
                <Bar dataKey="count" name="Total" fill="#003d4d" radius={[6, 6, 0, 0]} />
                <Bar dataKey="completed" name="Completed" fill="#00c996" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5">
          <h2 className="text-base font-semibold text-white">7-Day Completion Trend</h2>
          <p className="text-xs text-slate-400">Tasks completed over the last 7 days</p>
          {weeklyData.length === 0 ? (
            <div className="flex h-64 items-center justify-center text-sm text-slate-400">
              Complete tasks to see your 7-day trend.
            </div>
          ) : (
            <div className="mt-4 h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
                  <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
                  <YAxis allowDecimals={false} stroke="#94a3b8" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0b111a',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '0.75rem',
                    }}
                  />
                  <Bar dataKey="completed" name="Completed" fill="#00c996" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
