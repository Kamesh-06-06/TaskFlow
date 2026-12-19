import { useId, useState } from 'react';
import { PRIORITIES, STATUSES } from '../../utils/constants.js';
import { getTodayISO, toInputDate } from '../../utils/dateUtils.js';
import { getApiErrorMessage } from '../../services/api.js';

export default function TaskForm({ initialData, onSubmit, onCancel }) {
  const titleId = useId();
  const descId = useId();
  const priorityId = useId();
  const statusId = useId();
  const startId = useId();
  const deadlineId = useId();

  const [form, setForm] = useState({
    title: initialData?.title || '',
    description: initialData?.description || '',
    priority: initialData?.priority || 'Medium',
    status: initialData?.status || 'Pending',
    start_date: toInputDate(initialData?.start_date) || getTodayISO(),
    deadline: toInputDate(initialData?.deadline) || getTodayISO(),
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Task title is required.');
      return;
    }
    if (form.start_date && form.deadline && form.start_date > form.deadline) {
      setError('Start date cannot be later than deadline.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      await onSubmit({
        ...form,
        title: form.title.trim(),
        description: form.description.trim() || null,
        start_date: form.start_date || null,
      });
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to save task.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-sm text-rose-300"
        >
          {error}
        </div>
      )}

      <div>
        <label htmlFor={titleId} className="mb-1.5 block text-sm font-medium text-slate-200">
          Title <span className="text-rose-400" aria-hidden="true">*</span>
        </label>
        <input
          id={titleId}
          name="title"
          type="text"
          required
          maxLength={255}
          value={form.title}
          onChange={handleChange}
          placeholder="e.g., Finalize sprint deliverables"
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00c996] focus:outline-none"
        />
      </div>

      <div>
        <label htmlFor={descId} className="mb-1.5 block text-sm font-medium text-slate-200">
          Description
        </label>
        <textarea
          id={descId}
          name="description"
          rows={3}
          value={form.description}
          onChange={handleChange}
          placeholder="Optional details, acceptance criteria, or links..."
          className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#00c996] focus:outline-none"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={priorityId} className="mb-1.5 block text-sm font-medium text-slate-200">
            Priority
          </label>
          <select
            id={priorityId}
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-[#0d141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor={statusId} className="mb-1.5 block text-sm font-medium text-slate-200">
            Status
          </label>
          <select
            id={statusId}
            name="status"
            value={form.status}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-[#0d141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
          >
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={startId} className="mb-1.5 block text-sm font-medium text-slate-200">
            Start Date
          </label>
          <input
            id={startId}
            name="start_date"
            type="date"
            value={form.start_date}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-[#0d141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={deadlineId} className="mb-1.5 block text-sm font-medium text-slate-200">
            Deadline <span className="text-rose-400" aria-hidden="true">*</span>
          </label>
          <input
            id={deadlineId}
            name="deadline"
            type="date"
            required
            value={form.deadline}
            onChange={handleChange}
            className="w-full rounded-xl border border-white/10 bg-[#0d141f] px-3.5 py-2.5 text-sm text-white focus:border-[#00c996] focus:outline-none"
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={submitting}
          className="brand-gradient rounded-xl px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-[#00c996]/15 transition hover:opacity-90 disabled:opacity-50"
        >
          {submitting ? 'Saving...' : initialData ? 'Update Task' : 'Create Task'}
        </button>
      </div>
    </form>
  );
}
