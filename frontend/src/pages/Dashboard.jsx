import { useEffect } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  Clock,
  ListTodo,
  Loader2,
} from 'lucide-react';
import { useTasks } from '../hooks/useTasks.js';
import StatCard from '../components/dashboard/StatCard.jsx';
import ProgressChart from '../components/dashboard/ProgressChart.jsx';
import UpcomingTasks from '../components/dashboard/UpcomingTasks.jsx';
import RecentTasks from '../components/dashboard/RecentTasks.jsx';
import Loader from '../components/common/Loader.jsx';

export default function Dashboard() {
  const { stats, upcomingTasks, loadingStats, loadDashboard } = useTasks();

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  if (loadingStats && !stats) {
    return <Loader label="Loading dashboard..." />;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-sm text-slate-400">
          Real-time summary of your tasks, deadlines, and completion progress.
        </p>
      </div>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <StatCard
          title="Total Tasks"
          value={stats?.totalTasks ?? 0}
          subtitle={`${stats?.completionPercentage ?? 0}% completed`}
          icon={ListTodo}
          accent="teal"
        />
        <StatCard
          title="Completed"
          value={stats?.completedTasks ?? 0}
          subtitle={`${stats?.completedThisWeek ?? 0} this week`}
          icon={CheckCircle2}
          accent="teal"
        />
        <StatCard
          title="In Progress"
          value={stats?.inProgressTasks ?? 0}
          subtitle="Active right now"
          icon={Loader2}
          accent="cyan"
        />
        <StatCard
          title="Pending"
          value={stats?.pendingTasks ?? 0}
          subtitle="Not started yet"
          icon={Clock}
          accent="amber"
        />
        <StatCard
          title="Overdue"
          value={stats?.overdueTasks ?? 0}
          subtitle="Needs immediate focus"
          icon={AlertTriangle}
          accent="rose"
        />
        <StatCard
          title="Upcoming"
          value={stats?.upcomingCount ?? 0}
          subtitle={`${stats?.dueTodayTasks ?? 0} due today`}
          icon={CalendarClock}
          accent="cyan"
        />
      </section>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ProgressChart stats={stats} />
        <UpcomingTasks tasks={upcomingTasks} />
        <RecentTasks tasks={stats?.recentTasks ?? []} />
      </section>
    </div>
  );
}
