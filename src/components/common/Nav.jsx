import { useState, useEffect } from "react";
import { navLinks } from "../../data/data.js";

export function Nav({ onEnroll }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const smoothScroll = (href) => {
    const el = document.querySelector(href);
    if (el) { el.scrollIntoView({ behavior: "smooth" }); }
    setMobileOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-[5%] h-[70px] transition-shadow duration-300 ${scrolled ? "nav-scrolled" : ""}`}
        style={{
          background: "rgba(246,246,246,0.94)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 no-underline" onClick={(e) => { e.preventDefault(); smoothScroll("#home"); }}>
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
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={(e) => { e.preventDefault(); smoothScroll(link.href); }}
                className="text-sm font-medium px-3 py-1.5 rounded-lg transition-all no-underline"
                style={{ color: "var(--text-muted)", borderRadius: "var(--radius-xs)" }}
                onMouseEnter={(e) => { e.target.style.color = "var(--primary)"; e.target.style.background = "var(--accent-light)"; }}
                onMouseLeave={(e) => { e.target.style.color = "var(--text-muted)"; e.target.style.background = "transparent"; }}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#courses"
              onClick={(e) => { e.preventDefault(); smoothScroll("#courses"); }}
              className="nav-cta no-underline"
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
          {[0, 1, 2].map((i) => (
            <span key={i} className="block w-6 h-0.5 rounded-sm transition-all" style={{ background: "var(--primary)" }} />
          ))}
        </button>
      </nav>

      {/* Mobile Nav */}
      <div className={`mobile-nav-panel ${mobileOpen ? "open" : ""}`}>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={(e) => { e.preventDefault(); smoothScroll(link.href); }}
            className="block py-3 text-sm font-medium no-underline border-b transition-colors"
            style={{ color: "var(--text-muted)", borderColor: "var(--border)" }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#courses"
          onClick={(e) => { e.preventDefault(); smoothScroll("#courses"); setMobileOpen(false); }}
          className="block mt-4 text-center py-3 rounded-xl text-sm font-semibold no-underline"
          style={{ background: "var(--primary)", color: "var(--accent)" }}
        >
          Enroll Now →
        </a>
      </div>
    </>
  );
}