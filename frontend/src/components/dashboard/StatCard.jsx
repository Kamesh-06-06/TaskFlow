export default function StatCard({ title, value, subtitle, icon: Icon, accent = 'teal' }) {
  const accentMap = {
    teal: 'from-[#003d4d]/60 to-[#00c996]/20 text-[#38e8bc] border-[#00c996]/25',
    cyan: 'from-cyan-950/60 to-cyan-500/20 text-cyan-300 border-cyan-500/25',
    amber: 'from-amber-950/60 to-amber-500/20 text-amber-300 border-amber-500/25',
    rose: 'from-rose-950/60 to-rose-500/20 text-rose-300 border-rose-500/25',
  };

  return (
    <div className="glass-card rounded-2xl p-5 transition hover:border-white/15">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-400">{subtitle}</p>}
        </div>
        {Icon && (
          <div
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${
              accentMap[accent] || accentMap.teal
            }`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
