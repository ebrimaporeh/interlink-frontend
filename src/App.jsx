import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CoursesPage from './pages/CoursesPage';
import GalleryPage from './pages/GalleryPage';
import ResourcesPage from './pages/ResourcesPage';
import PoliciesPage from './pages/PoliciesPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
// import TeamPage from './pages/TeamPage';
import BlogPage from './pages/BlogPage';

// Placeholder components for pages not yet created
// const BlogPage = () => (
//   <div className="min-h-screen flex items-center justify-center">
//     <div className="text-center">
//       <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--primary)" }}>Blog Page</h1>
//       <p className="text-gray-600">Coming soon...</p>
//     </div>
//   </div>
// );

// const TeamPage = () => (
//   <div className="min-h-screen flex items-center justify-center">
//     <div className="text-center">
//       <h1 className="text-3xl font-bold mb-4" style={{ color: "var(--primary)" }}>Team Page</h1>
//       <p className="text-gray-600">Coming soon...</p>
//     </div>
//   </div>
// );

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="courses" element={<CoursesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="policies" element={<PoliciesPage />} />
          <Route path="contact" element={<ContactPage />} />
          {/* <Route path="team" element={<TeamPage />} /> */}
          <Route path="blog" element={<BlogPage />} />


          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;