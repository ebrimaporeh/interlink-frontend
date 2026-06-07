import { Outlet, Link, NavLink, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { 
  FaHome, 
  FaInfoCircle, 
  FaBook, 
  FaImages, 
  FaPenNib, 
  FaUsers, 
  FaEnvelope,
  FaGraduationCap,
  FaFileAlt,
  FaShieldAlt,
  FaBars,
  FaTimes,
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPhone,
  FaClock,
  FaChevronRight
} from 'react-icons/fa';
import { ScrollToTop } from '../common/ScrollToTop';

export function Layout() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const smoothScroll = (e, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const navLinks = [
    { path: '/', label: 'Home', icon: FaHome },
    { path: '/about', label: 'About', icon: FaInfoCircle },
    { path: '/courses', label: 'Courses', icon: FaBook },
    { path: '/gallery', label: 'Gallery', icon: FaImages },
    { path: '/resources', label: 'Resources', icon: FaFileAlt },
    { path: '/policies', label: 'Policies', icon: FaShieldAlt },
    // { path: '/blog', label: 'Blog', icon: FaPenNib },
    // { path: '/team', label: 'Team', icon: FaUsers },
    { path: '/contact', label: 'Contact', icon: FaEnvelope },
  ];

  const footerPrograms = [
    { label: 'Certificate Program', path: '/courses' },
    { label: 'Diploma Program', path: '/courses' },
    { label: 'Advanced Diploma', path: '/courses' },
    { label: 'Programming Courses', path: '/courses' },
    { label: 'Graphic Design', path: '/courses' },
    { label: 'English Language', path: '/courses' },
  ];

  const footerQuickLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Resources', path: '/resources' },
    { label: 'Policies', path: '/policies' },
    { label: 'Contact', path: '/contact' },
  ];

  const footerContact = [
    { icon: FaMapMarkerAlt, label: '2nd Floor, Opposite Nice Building, Tabokoto', value: 'Main Street, City Center' },
    { icon: FaPhone, label: '+220 7777 104', value: '+220 7777 104' },
    { icon: FaEnvelope, label: 'info@interlinkglobal.edu', value: 'info@interlinkglobal.edu' },
    { icon: FaClock, label: 'Mon–Sat: 8am – 6pm', value: 'Mon–Sat: 8am – 6pm' },
  ];

  const footerSocial = [
    { icon: FaFacebook, label: 'Facebook', href: '#' },
    { icon: FaTwitter, label: 'Twitter', href: '#' },
    { icon: FaInstagram, label: 'Instagram', href: '#' },
    { icon: FaWhatsapp, label: 'WhatsApp', href: '#' },
  ];

  return (
    <div className="layout">
      {/* Navigation */}
      <nav
        className={`fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-[5%] h-[70px] transition-all duration-300 ${
          scrolled ? "nav-scrolled shadow-md" : ""
        }`}
        style={{
          background: scrolled 
            ? "rgba(246,246,246,0.98)" 
            : "rgba(246,246,246,0.95)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline">
          <div
            className="w-10 h-10 rounded-[10px] flex items-center justify-center font-serif text-xl flex-shrink-0"
            style={{ background: "var(--primary)", color: "var(--accent)", fontFamily: "'DM Serif Display', serif" }}
          >
            I
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-sm leading-tight" style={{ color: "var(--primary)", letterSpacing: "-0.01em" }}>
              Interlink Global College
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.07em]" style={{ color: "var(--text-light)" }}>
              Computer Literacy & Training Center
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 list-none">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) => 
                    `text-sm font-medium px-3 py-1.5 rounded-lg transition-all no-underline flex items-center gap-1 ${
                      isActive ? "nav-active" : ""
                    }`
                  }
                  style={({ isActive }) => ({
                    color: isActive ? "var(--primary)" : "var(--text-muted)",
                    background: isActive ? "var(--accent-light)" : "transparent"
                  })}
                >
                  <Icon size={14} />
                  <span>{link.label}</span>
                </NavLink>
              </li>
            );
          })}
          <li>
            <a
              href="#courses"
              onClick={(e) => smoothScroll(e, "#courses")}
              className="nav-cta no-underline ml-2"
            >
              Enroll Now
            </a>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          className="flex md:hidden flex-col gap-[5px] cursor-pointer bg-transparent border-none p-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {!mobileOpen ? (
            <FaBars size={20} style={{ color: "var(--primary)" }} />
          ) : (
            <FaTimes size={20} style={{ color: "var(--primary)" }} />
          )}
        </button>
      </nav>

      {/* Mobile Nav Panel */}
      <div 
        className={`mobile-nav-panel fixed top-[70px] left-0 right-0 z-[199] transition-all duration-300 ${
          mobileOpen ? "open" : ""
        }`}
        style={{
          background: "white",
          borderBottom: mobileOpen ? "1px solid var(--border)" : "none",
          transform: mobileOpen ? "translateY(0)" : "translateY(-100%)",
          opacity: mobileOpen ? 1 : 0,
          visibility: mobileOpen ? "visible" : "hidden",
        }}
      >
        <div className="p-5">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <NavLink
                key={link.path}
                to={link.path}
                className="flex items-center gap-3 py-3 text-sm font-medium no-underline border-b transition-colors"
                style={({ isActive }) => ({
                  color: isActive ? "var(--primary)" : "var(--text-muted)",
                  borderColor: "var(--border)"
                })}
              >
                <Icon size={16} />
                <span>{link.label}</span>
              </NavLink>
            );
          })}
          <a
            href="#courses"
            onClick={(e) => {
              smoothScroll(e, "#courses");
              setMobileOpen(false);
            }}
            className="block mt-4 text-center py-3 rounded-xl text-sm font-semibold no-underline"
            style={{ background: "var(--primary)", color: "var(--accent)" }}
          >
            Enroll Now →
          </a>
        </div>
      </div>
      <ScrollToTop/>

      {/* Main Content - Outlet for page content */}
      <main className="pt-[70px]">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="py-16 px-[5%]" style={{ background: "var(--primary)" }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10" style={{ borderBottom: "1px solid rgba(148,189,209,0.15)" }}>
            {/* Brand Column */}
            <div>
              <Link to="/" className="flex items-center gap-3 no-underline mb-4">
                <div className="w-10 h-10 rounded-[10px] flex items-center justify-center font-serif text-xl" style={{ background: "rgba(148,189,209,0.15)", color: "var(--accent)", fontFamily: "'DM Serif Display', serif" }}>
                  I
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-sm text-white leading-tight">Interlink Global College</span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.07em]" style={{ color: "rgba(148,189,209,0.6)" }}>
                    Computer Literacy & Training Center
                  </span>
                </div>
              </Link>
              <p className="text-[13px] leading-relaxed" style={{ color: "rgba(255,255,255,0.55)" }}>
                Dedicated to delivering quality digital education and empowering individuals with the skills they need to thrive in a technology-driven world.
              </p>
            </div>

            {/* Programs Column */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white">Programs</h4>
              <ul className="flex flex-col gap-2 list-none">
                {footerPrograms.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="text-[13px] no-underline transition-colors hover:text-[#94BDD1] flex items-center gap-1"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                    >
                      <FaChevronRight size={10} />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white">Quick Links</h4>
              <ul className="flex flex-col gap-2 list-none">
                {footerQuickLinks.map((item) => (
                  <li key={item.label}>
                    <Link
                      to={item.path}
                      className="text-[13px] no-underline transition-colors hover:text-[#94BDD1] flex items-center gap-1"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                    >
                      <FaChevronRight size={10} />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white">Contact</h4>
              <ul className="flex flex-col gap-3 list-none">
                {footerContact.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <li key={index} className="flex items-start gap-2">
                      <Icon size={14} style={{ color: "rgba(148,189,209,0.6)", marginTop: 2 }} />
                      <span className="text-[13px]" style={{ color: "rgba(255,255,255,0.55)" }}>
                        {item.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
            <span className="text-[13px]" style={{ color: "rgba(255,255,255,0.4)" }}>
              © 2025 Interlink Global College. All rights reserved.
            </span>
            <div className="flex gap-2">
              {footerSocial.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    title={social.label}
                    className="w-8 h-8 rounded-full flex items-center justify-center transition-all hover:-translate-y-1"
                    style={{ background: "rgba(148,189,209,0.1)", color: "rgba(148,189,209,0.8)" }}
                  >
                    <Icon size={14} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}