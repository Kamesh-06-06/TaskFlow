import { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';
import { useTasks } from '../hooks/useTasks.js';
import TaskFilter from '../components/tasks/TaskFilter.jsx';
import TaskList from '../components/tasks/TaskList.jsx';
import TaskForm from '../components/tasks/TaskForm.jsx';
import TaskDetails from '../components/tasks/TaskDetails.jsx';
import Modal from '../components/common/Modal.jsx';
import Loader from '../components/common/Loader.jsx';

export default function MyTasks() {
  const {
    tasks,
    filters,
    setFilters,
    loadingTasks,
    loadTasks,
    addTask,
    editTask,
    removeTask,
  } = useTasks();

  const [formModalOpen, setFormModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);

  useEffect(() => {
    loadTasks(filters);
  }, [filters, loadTasks]);

  const handleSave = async (payload) => {
    if (editingTask) {
      await editTask(editingTask.id, payload);
    } else {
      await addTask(payload);
    }
    setFormModalOpen(false);
    setEditingTask(null);
  };

  const handleToggleComplete = async (task) => {
    const nextStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
    await editTask(task.id, { status: nextStatus });
  };

  const handleConfirmDelete = async () => {
    if (!deletingTask) return;
    await removeTask(deletingTask.id);
    setDeletingTask(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white">My Tasks</h1>
          <p className="text-sm text-slate-400">
            Create, filter, prioritize, and track all your tasks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingTask(null);
            setFormModalOpen(true);
          }}
          className="brand-gradient inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#00c996]/15 transition hover:opacity-90"
        >
          <Plus className="h-4 w-4" />
          Add Task
        </button>
      </div>

      <TaskFilter filters={filters} onChange={setFilters} />

      {loadingTasks ? (
        <Loader label="Loading tasks..." />
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={(task) => {
            setEditingTask(task);
            setFormModalOpen(true);
          }}
          onDelete={(task) => setDeletingTask(task)}
          onView={(task) => setViewingTask(task)}
          onToggleComplete={handleToggleComplete}
        />
      )}

      <Modal
        isOpen={formModalOpen}
        onClose={() => {
          setFormModalOpen(false);
          setEditingTask(null);
        }}
        title={editingTask ? 'Edit Task' : 'Create Task'}
      >
        <TaskForm
          key={editingTask?.id || 'new'}
          initialData={editingTask}
          onSubmit={handleSave}
          onCancel={() => {
            setFormModalOpen(false);
            setEditingTask(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={Boolean(viewingTask)}
        onClose={() => setViewingTask(null)}
        title="Task Details"
      >
        <TaskDetails
          task={viewingTask}
          onClose={() => setViewingTask(null)}
          onEdit={(task) => {
            setEditingTask(task);
            setFormModalOpen(true);
          }}
        />
      </Modal>

      <Modal
        isOpen={Boolean(deletingTask)}
        onClose={() => setDeletingTask(null)}
        title="Delete Task"
        maxWidth="max-w-md"
      >
        <p className="text-sm text-slate-300">
          Are you sure you want to delete{' '}
          <span className="font-semibold text-white">&ldquo;{deletingTask?.title}&rdquo;</span>?
          This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setDeletingTask(null)}
            autoFocus
            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleConfirmDelete}
            className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
