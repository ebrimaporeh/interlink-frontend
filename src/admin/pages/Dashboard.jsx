import { BookOpen, Library, FileText, Image, Users, Star, HelpCircle, Shield, RefreshCw, Mail } from 'lucide-react';
import StatCard from '../components/StatCard.jsx';
import { useCourseStats } from '../hooks/useCourses';
import { useResourceStats } from '../hooks/useResources';
import { useTeam, useTestimonials, useFAQs, usePolicies } from '../hooks/useContent';
import { useBlogPosts } from '../hooks/useBlog';
import { useGalleryItems } from '../hooks/useContent';
import { useContacts, useUnreadCount } from '../hooks/useContacts';

function count(data) {
  if (!data) return '…';
  if (typeof data.count === 'number') return data.count;
  if (Array.isArray(data)) return data.length;
  if (Array.isArray(data.results)) return data.count ?? data.results.length;
  return '—';
}

export default function Dashboard() {
  const { data: courseStats } = useCourseStats();
  const { data: resourceStats } = useResourceStats();
  const { data: team } = useTeam();
  const { data: testimonials } = useTestimonials();
  const { data: faqs } = useFAQs();
  const { data: policies } = usePolicies();
  const { data: blog } = useBlogPosts();
  const { data: gallery } = useGalleryItems();
  const { data: contacts } = useContacts();
  const { data: unreadData } = useUnreadCount();
  const unreadCount = unreadData?.count ?? 0;

  const bustCache = () => {
    localStorage.setItem('INTERLINK_CACHE_BUST', Date.now().toString());
    alert('Cache cleared — the main site will load fresh data on the next visit.');
  };

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white">
        <h2 className="text-xl font-bold mb-1">Welcome back 👋</h2>
        <p className="text-blue-100 text-sm">
          Manage your college website content from one place. After making changes, click <strong>Publish Changes</strong> in the sidebar.
        </p>
        <button
          onClick={bustCache}
          className="mt-4 flex items-center gap-2 px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 text-white text-sm font-medium transition-colors"
        >
          <RefreshCw size={14} /> Publish Changes Now
        </button>
      </div>

      {/* Stats Grid */}
      <div>
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Content Overview</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
          <StatCard icon={BookOpen}  label="Courses"      value={courseStats?.total_courses ?? count(courseStats)}   color="blue" />
          <StatCard icon={Library}   label="Resources"    value={resourceStats?.total_resources ?? count(resourceStats)} color="purple" />
          <StatCard icon={FileText}  label="Blog Posts"   value={count(blog)}          color="cyan" />
          <StatCard icon={Image}     label="Gallery Items" value={count(gallery)}       color="orange" />
          <StatCard icon={Users}     label="Team Members" value={count(team)}           color="green" />
          <StatCard icon={Star}      label="Testimonials" value={count(testimonials)}   color="rose" />
          <StatCard icon={HelpCircle} label="FAQs"        value={count(faqs)}           color="cyan" />
          <StatCard icon={Shield}    label="Policies"     value={count(policies)}       color="blue" />
          <StatCard icon={Mail}      label="Messages"     value={count(contacts)}       color="rose"
            sub={unreadCount > 0 ? `${unreadCount} unread` : undefined} />
        </div>
      </div>

      {/* Quick actions */}
      <div>
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Add Course',       href: '/courses',      icon: BookOpen,   color: 'text-blue-600 bg-blue-50' },
            { label: 'Add Blog Post',    href: '/blog',         icon: FileText,   color: 'text-cyan-600 bg-cyan-50' },
            { label: 'Add Gallery Item', href: '/gallery',      icon: Image,      color: 'text-orange-600 bg-orange-50' },
            { label: 'Add Team Member',  href: '/team',         icon: Users,      color: 'text-green-600 bg-green-50' },
            { label: 'View Messages',    href: '/contacts',     icon: Mail,       color: 'text-rose-600 bg-rose-50' },
          ].map(({ label, href, icon: Icon, color }) => (
            <a
              key={href}
              href={href}
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all text-center group"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                <Icon size={18} />
              </div>
              <span className="text-sm font-medium text-slate-700 group-hover:text-blue-700">{label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* Info box */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
        <strong>Tip:</strong> After editing any content, click <strong>Publish Changes</strong> in the sidebar
        (or the button above). This clears the frontend cache so visitors see your updates on their next page load.
        Works when both apps are served from the same domain in production.
      </div>
    </div>
  );
}
