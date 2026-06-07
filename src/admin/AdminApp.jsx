import { lazy, Suspense } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';

const LoginPage       = lazy(() => import('./pages/Login.jsx'));
const Dashboard       = lazy(() => import('./pages/Dashboard.jsx'));
const CoursesPage     = lazy(() => import('./pages/CoursesPage.jsx'));
const BlogPage        = lazy(() => import('./pages/BlogPage.jsx'));
const GalleryPage     = lazy(() => import('./pages/GalleryPage.jsx'));
const TeamPage        = lazy(() => import('./pages/TeamPage.jsx'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage.jsx'));
const FAQsPage        = lazy(() => import('./pages/FAQsPage.jsx'));
const PoliciesPage    = lazy(() => import('./pages/PoliciesPage.jsx'));
const ResourcesPage   = lazy(() => import('./pages/ResourcesPage.jsx'));
const AboutPage       = lazy(() => import('./pages/AboutPage.jsx'));
const HomepagePage    = lazy(() => import('./pages/HomepagePage.jsx'));
const ContactsPage    = lazy(() => import('./pages/ContactsPage.jsx'));

function AdminSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-7 h-7 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function AdminApp() {
  return (
    <Suspense fallback={<AdminSpinner />}>
      <Routes>
        <Route path="login" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard"   element={<Dashboard />} />
            <Route path="courses"     element={<CoursesPage />} />
            <Route path="blog"        element={<BlogPage />} />
            <Route path="gallery"     element={<GalleryPage />} />
            <Route path="team"        element={<TeamPage />} />
            <Route path="testimonials" element={<TestimonialsPage />} />
            <Route path="faqs"        element={<FAQsPage />} />
            <Route path="policies"    element={<PoliciesPage />} />
            <Route path="resources"   element={<ResourcesPage />} />
            <Route path="about"       element={<AboutPage />} />
            <Route path="homepage"    element={<HomepagePage />} />
            <Route path="contacts"    element={<ContactsPage />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}
