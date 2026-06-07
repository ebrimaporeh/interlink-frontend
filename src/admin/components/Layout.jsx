import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';

const PAGE_TITLES = {
  '/dashboard':   'Dashboard',
  '/courses':     'Courses',
  '/blog':        'Blog Posts',
  '/gallery':     'Gallery',
  '/team':        'Team Members',
  '/testimonials':'Testimonials',
  '/faqs':        'FAQs',
  '/policies':    'Policies',
  '/resources':   'Resources',
  '/about':       'About Page',
  '/homepage':    'Homepage Config',
  '/contacts':    'Contact Messages',
};

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { pathname } = useLocation();
  const title = PAGE_TITLES[pathname] || 'Admin Panel';

  return (
    <div className="flex" style={{ height: '100vh', overflow: 'hidden', background: 'var(--bg)' }}>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Desktop sidebar — fixed height, scrolls independently */}
      <div className="hidden lg:block flex-shrink-0" style={{ width: 'var(--sidebar-w)', height: '100vh', overflowY: 'auto' }}>
        <Sidebar />
      </div>

      {/* Mobile sidebar — slides in from left */}
      <div
        className={`fixed inset-y-0 left-0 z-30 lg:hidden transition-transform duration-300 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main content — takes remaining width, scrolls independently */}
      <div className="flex flex-col flex-1 min-w-0" style={{ height: '100vh', overflow: 'hidden' }}>
        <Topbar title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-6" style={{ overflowY: 'auto' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
