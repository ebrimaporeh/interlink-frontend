export default function StatCard({ icon: Icon, label, value, color = 'blue', sub }) {
  const colors = {
    blue:   { bg: 'bg-blue-50',   text: 'text-blue-700',   icon: 'bg-blue-100 text-blue-600' },
    green:  { bg: 'bg-green-50',  text: 'text-green-700',  icon: 'bg-green-100 text-green-600' },
    purple: { bg: 'bg-purple-50', text: 'text-purple-700', icon: 'bg-purple-100 text-purple-600' },
    orange: { bg: 'bg-orange-50', text: 'text-orange-700', icon: 'bg-orange-100 text-orange-600' },
    rose:   { bg: 'bg-rose-50',   text: 'text-rose-700',   icon: 'bg-rose-100 text-rose-600' },
    cyan:   { bg: 'bg-cyan-50',   text: 'text-cyan-700',   icon: 'bg-cyan-100 text-cyan-600' },
  };
  const c = colors[color] || colors.blue;

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center gap-4 shadow-sm">
      {Icon && (
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${c.icon}`}>
          <Icon size={22} />
        </div>
      )}
      <div className="min-w-0">
        <p className="text-2xl font-bold text-slate-800 leading-tight">{value ?? '—'}</p>
        <p className="text-sm font-medium text-slate-500 truncate">{label}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}
