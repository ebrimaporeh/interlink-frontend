import { Menu, Bell } from 'lucide-react';
import { useMe } from '../hooks/useAuth';

export default function Topbar({ title, onMenuClick }) {
  const { data: user } = useMe();
  const initials = user
    ? `${user.first_name?.[0] || ''}${user.last_name?.[0] || ''}`.toUpperCase() || user.username?.[0]?.toUpperCase() || 'A'
    : 'A';

  return (
    <header
      style={{ height: 'var(--topbar-h)' }}
      className="sticky top-0 z-10 flex items-center gap-4 bg-white border-b border-slate-200 px-6 flex-shrink-0"
    >
      <button
        onClick={onMenuClick}
        className="lg:hidden p-1.5 rounded-lg hover:bg-slate-100 text-slate-600"
      >
        <Menu size={20} />
      </button>

      <h1 className="flex-1 text-lg font-semibold text-slate-800">{title}</h1>

      <div className="flex items-center gap-3">
        <button className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-500">
          <Bell size={18} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold" style={{ background: "var(--primary)", color: "var(--accent)" }}>
            {initials}
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-slate-800 leading-tight">
              {user ? `${user.first_name} ${user.last_name}`.trim() || user.username : 'Admin'}
            </p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}
