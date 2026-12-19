import { ClipboardList } from 'lucide-react';
import TaskCard from './TaskCard.jsx';

export default function TaskList({ tasks, onEdit, onDelete, onView, onToggleComplete }) {
  if (!tasks.length) {
    return (
      <div className="glass-card flex flex-col items-center justify-center rounded-2xl py-14 text-center">
        <ClipboardList className="h-10 w-10 text-slate-500" />
        <h3 className="mt-3 text-base font-semibold text-white">No tasks match your filters</h3>
        <p className="mt-1 text-sm text-slate-400">
          Create a new task or adjust your search and filter criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onView={onView}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </div>
  );
}
