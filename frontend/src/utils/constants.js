export const PRIORITIES = ['High', 'Medium', 'Low'];
export const STATUSES = ['Pending', 'In Progress', 'Completed'];

export const SORT_OPTIONS = [
  { value: 'deadline_asc', label: 'Deadline (Earliest)' },
  { value: 'deadline_desc', label: 'Deadline (Latest)' },
  { value: 'priority_desc', label: 'Priority (High → Low)' },
  { value: 'newest', label: 'Recently Created' },
  { value: 'oldest', label: 'Oldest Created' },
];

export const PRIORITY_BADGE_STYLES = {
  High: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  Medium: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Low: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
};

export const STATUS_BADGE_STYLES = {
  Pending: 'bg-slate-500/20 text-slate-300 border-slate-500/30',
  'In Progress': 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  Completed: 'bg-[#00c996]/15 text-[#00c996] border-[#00c996]/30',
};

export const QUICK_AI_PROMPTS = [
  'How many tasks are remaining?',
  'Which tasks are overdue?',
  'What tasks are due today?',
  'Which task should I prioritize?',
  'Suggest a daily task schedule.',
  'Analyze my productivity and recommend improvements.',
];
