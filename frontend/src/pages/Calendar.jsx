import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { useTasks } from '../hooks/useTasks.js';
import { PRIORITY_BADGE_STYLES, STATUS_BADGE_STYLES } from '../utils/constants.js';
import { formatDate, getTodayISO } from '../utils/dateUtils.js';
import Modal from '../components/common/Modal.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import Loader from '../components/common/Loader.jsx';

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar() {
  const { tasks, loadingTasks, loadTasks, addTask } = useTasks();
  const [currentMonth, setCurrentMonth] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selectedDate, setSelectedDate] = useState(getTodayISO());
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    loadTasks({ search: '', status: 'All', priority: 'All', sort: 'deadline_asc', overdueOnly: false });
  }, [loadTasks]);

  const tasksByDate = useMemo(() => {
    const map = {};
    for (const task of tasks) {
      const key = String(task.deadline).slice(0, 10);
      if (!map[key]) map[key] = [];
      map[key].push(task);
    }
    return map;
  }, [tasks]);

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDayOffset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    cells.push({ day: d, iso });
  }

  const selectedTasks = tasksByDate[selectedDate] || [];
  const monthLabel = currentMonth.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  const todayIso = getTodayISO();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">Task Calendar</h1>
          <p className="text-sm text-slate-400">Visualize deadlines across the month.</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
            aria-label="Previous month"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="min-w-36 text-center text-sm font-semibold text-white">{monthLabel}</span>
          <button
            type="button"
            onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
            aria-label="Next month"
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:bg-white/10"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {loadingTasks && !tasks.length ? (
        <Loader label="Loading calendar..." />
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="glass-card rounded-2xl p-4 lg:col-span-2">
            <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold uppercase tracking-wider text-slate-400">
              {WEEKDAYS.map((w) => (
                <div key={w} className="py-2">
                  {w}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1.5">
              {cells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} className="h-20 rounded-xl bg-white/[0.01]" />;
                }
                const dayTasks = tasksByDate[cell.iso] || [];
                const isSelected = cell.iso === selectedDate;
                const isToday = cell.iso === todayIso;

                return (
                  <button
                    key={cell.iso}
                    type="button"
                    onClick={() => setSelectedDate(cell.iso)}
                    className={`flex h-20 flex-col items-start justify-between rounded-xl border p-2 text-left transition ${
                      isSelected
                        ? 'border-[#00c996] bg-[#003d4d]/40'
                        : 'border-white/5 bg-white/[0.02] hover:border-white/20'
                    }`}
                  >
                    <span
                      className={`text-xs font-semibold ${
                        isToday
                          ? 'rounded-full bg-[#00c996] px-1.5 py-0.5 text-slate-950'
                          : 'text-slate-300'
                      }`}
                    >
                      {cell.day}
                    </span>

                    {dayTasks.length > 0 && (
                      <div className="flex w-full flex-wrap gap-1">
                        {dayTasks.slice(0, 3).map((t) => (
                          <span
                            key={t.id}
                            className={`h-1.5 w-1.5 rounded-full ${
                              t.status === 'Completed'
                                ? 'bg-[#00c996]'
                                : t.priority === 'High'
                                  ? 'bg-rose-400'
                                  : 'bg-cyan-400'
                            }`}
                          />
                        ))}
                        {dayTasks.length > 3 && (
                          <span className="text-[10px] text-slate-400">+{dayTasks.length - 3}</span>
                        )}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-white">{formatDate(selectedDate)}</h2>
                <p className="text-xs text-slate-400">{selectedTasks.length} task(s) due</p>
              </div>
              <button
                type="button"
                onClick={() => setCreateOpen(true)}
                className="brand-gradient inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-white"
              >
                <Plus className="h-3.5 w-3.5" /> Add
              </button>
            </div>

            {selectedTasks.length === 0 ? (
              <p className="py-10 text-center text-sm text-slate-400">
                No deadlines scheduled for this date.
              </p>
            ) : (
              <ul className="space-y-3">
                {selectedTasks.map((task) => (
                  <li
                    key={task.id}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                  >
                    <p className="text-sm font-medium text-white">{task.title}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <span className={`rounded-full border px-2 py-0.5 text-[11px] ${PRIORITY_BADGE_STYLES[task.priority]}`}>
                        {task.priority}
                      </span>
                      <span className={`rounded-full border px-2 py-0.5 text-[11px] ${STATUS_BADGE_STYLES[task.status]}`}>
                        {task.status}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      <Modal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        title={`New Task for ${formatDate(selectedDate)}`}
      >
        <TaskForm
          key={selectedDate}
          initialData={{ deadline: selectedDate, start_date: selectedDate }}
          onSubmit={async (payload) => {
            await addTask(payload);
            setCreateOpen(false);
          }}
          onCancel={() => setCreateOpen(false)}
        />
      </Modal>
    </div>
  );
}
