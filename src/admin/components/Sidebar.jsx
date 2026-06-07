import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, FileText, Image, Users, Star,
  HelpCircle, Shield, Library, Info, Home, LogOut, ChevronRight, RefreshCw, Mail, Check,
} from 'lucide-react';
import { useLogout } from '../hooks/useAuth';
import { useUnreadCount } from '../hooks/useContacts';

function SidebarLink({ to, icon: Icon, label, badge, onClose }) {
  return (
    <NavLink
      to={to}
      onClick={onClose}
      style={({ isActive }) =>
        isActive
          ? { background: 'rgba(148,189,209,0.18)', color: 'var(--accent)' }
          : { color: 'rgba(148,189,209,0.65)' }
      }
      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/10"
    >
      <Icon size={16} className="flex-shrink-0" />
      <span className="flex-1">{label}</span>
      {badge > 0 && (
        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-red-500 text-white leading-none">
          {badge > 99 ? '99+' : badge}
        </span>
      )}
      {!badge && <ChevronRight size={12} style={{ opacity: 0.35 }} />}
    </NavLink>
  );
}

const groups = [
  {
    label: 'Overview',
    items: [
      { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { to: '/admin/contacts',  icon: Mail,            label: 'Messages', showUnread: true },
    ],
  },
  {
    label: 'Content',
    items: [
      { to: '/admin/courses',   icon: BookOpen,  label: 'Courses' },
      { to: '/admin/resources', icon: Library,   label: 'Resources' },
      { to: '/admin/blog',      icon: FileText,  label: 'Blog Posts' },
      { to: '/admin/gallery',   icon: Image,     label: 'Gallery' },
    ],
  },
  {
    label: 'Institution',
    items: [
      { to: '/admin/team',         icon: Users,      label: 'Team Members' },
      { to: '/admin/testimonials', icon: Star,       label: 'Testimonials' },
      { to: '/admin/faqs',         icon: HelpCircle, label: 'FAQs' },
      { to: '/admin/policies',     icon: Shield,     label: 'Policies' },
    ],
  },
  {
    label: 'Site Settings',
    items: [
      { to: '/admin/about',    icon: Info, label: 'About Page' },
      { to: '/admin/homepage', icon: Home, label: 'Homepage Config' },
    ],
  },
];

export default function Sidebar({ onClose }) {
  const { mutate: logout, isPending } = useLogout();
  const navigate = useNavigate();
  const { data: unreadData } = useUnreadCount();
  const unreadCount = unreadData?.count ?? 0;
  const [published, setPublished] = useState(false);

  const bustCache = () => {
    localStorage.setItem('INTERLINK_CACHE_BUST', Date.now().toString());
    setPublished(true);
    setTimeout(() => setPublished(false), 3000);
  };

  const handleLogout = () => {
    logout(undefined, { onSettled: () => navigate('/admin/login') });
  };

  return (
    <aside
      style={{ width: 'var(--sidebar-w)', minHeight: '100vh', background: 'var(--primary)' }}
      className="flex flex-col flex-shrink-0"
    >
      {/* Logo */}
      <div
        style={{ borderBottom: '1px solid rgba(148,189,209,0.15)' }}
        className="flex items-center gap-3 px-5 py-5"
      >
        <div
          style={{ background: 'var(--accent)', color: 'var(--primary)' }}
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 font-black text-sm"
        >
          I
        </div>
        <div className="min-w-0">
          <p style={{ color: 'var(--accent)' }} className="font-bold text-sm leading-tight truncate">
            Interlink Admin
          </p>
          <p style={{ color: 'rgba(148,189,209,0.55)' }} className="text-xs">Content Manager</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
        {groups.map((g) => (
          <div key={g.label}>
            <p
              style={{ color: 'rgba(148,189,209,0.45)' }}
              className="px-2 mb-1 text-xs font-semibold uppercase tracking-wider"
            >
              {g.label}
            </p>
            <ul className="space-y-0.5">
              {g.items.map(({ to, icon, label, showUnread }) => (
                <li key={to}>
                  <SidebarLink
                    to={to}
                    icon={icon}
                    label={label}
                    badge={showUnread ? unreadCount : 0}
                    onClose={onClose}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ borderTop: '1px solid rgba(148,189,209,0.15)' }} className="p-3 space-y-1">
        <button
          onClick={bustCache}
          style={{ color: published ? 'var(--accent)' : 'rgba(148,189,209,0.75)' }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-white/10"
        >
          {published ? <Check size={16} /> : <RefreshCw size={16} />}
          <span>{published ? 'Published!' : 'Publish Changes'}</span>
        </button>
        <button
          onClick={handleLogout}
          disabled={isPending}
          style={{ color: 'rgba(148,189,209,0.55)' }}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-red-500/20"
        >
          <LogOut size={16} />
          <span>{isPending ? 'Logging out…' : 'Log Out'}</span>
        </button>
      </div>
    </aside>
  );
}
