import {
  footerPrograms,
  footerQuickLinks,
  footerContact,
  footerSocial,
} from "../../data/data.js";

export function Footer() {
  const smoothScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="py-16 px-[5%]" style={{ background: "var(--primary)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10"
          style={{ borderBottom: "1px solid rgba(148,189,209,0.15)" }}
        >
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                smoothScroll("#home");
              }}
              className="flex items-center gap-3 no-underline mb-4"
            >
              <div
                className="w-10 h-10 rounded-[10px] flex items-center justify-center font-serif text-xl"
                style={{
                  background: "rgba(148,189,209,0.15)",
                  color: "var(--accent)",
                  fontFamily: "'DM Serif Display', serif",
                }}
              >
                I
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-sm text-white leading-tight">
                  Interlink Global College
                </span>
                <span
                  className="text-[10px] font-medium uppercase tracking-[0.07em]"
                  style={{ color: "rgba(148,189,209,0.6)" }}
                >
                  Computer Literacy & Training Center
                </span>
              </div>
            </a>
            <p
              className="text-[13px] leading-relaxed"
              style={{ color: "rgba(255,255,255,0.55)" }}
            >
              Dedicated to delivering quality digital education and empowering
              individuals with the skills they need to thrive in a
              technology-driven world.
            </p>
          </div>

          {[
            { title: "Programs", links: footerPrograms },
            { title: "Quick Links", links: footerQuickLinks },
            { title: "Contact", links: footerContact },
          ].map(({ title, links }) => (
            <div key={title}>
              <h4 className="font-semibold text-sm mb-4 text-white">{title}</h4>
              <ul className="flex flex-col gap-2 list-none">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith("#")) {
                          e.preventDefault();
                          smoothScroll(link.href);
                        }
                      }}
                      className="text-[13px] no-underline transition-colors"
                      style={{ color: "rgba(255,255,255,0.55)" }}
                      onMouseEnter={(e) => {
                        e.target.style.color = "var(--accent)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.color = "rgba(255,255,255,0.55)";
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8">
          <span
            className="text-[13px]"
            style={{ color: "rgba(255,255,255,0.4)" }}
          >
            © 2025 Interlink Global College. All rights reserved.
          </span>
          <div className="flex gap-2">
            {footerSocial.map((s) => (
              <a
                key={s.title}
                href={s.href}
                title={s.title}
                className="footer-social-icon"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
