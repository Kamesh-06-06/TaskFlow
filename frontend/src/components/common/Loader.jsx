export default function Loader({ label = 'Loading...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 text-slate-400" role="status" aria-live="polite">
      <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#00c996]/30 border-t-[#00c996]" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
