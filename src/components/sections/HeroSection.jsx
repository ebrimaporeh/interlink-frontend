import { heroStats, heroModules } from "../../data/data.js";

export function HeroSection() {
  const smoothScroll = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center relative overflow-hidden pt-[100px] pb-[60px] px-[5%]"
      style={{ background: "var(--bg)" }}
    >
      <div className="hero-pattern" />
      <div className="hero-blob" />

      <div className="relative z-[2] grid grid-cols-1 md:grid-cols-2 gap-[80px] items-center max-w-[1200px] mx-auto w-full">
        {/* Content */}
        <div>
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 text-[11px] font-semibold uppercase tracking-[0.08em]"
            style={{
              background: "var(--accent-light)",
              border: "1px solid rgba(148,189,209,0.4)",
              color: "var(--primary)",
            }}
          >
            <span className="eyebrow-dot" />
            Accredited Digital Learning Center
          </div>

          <h1
            className="font-serif mb-6 leading-[1.06]"
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: "clamp(2.8rem, 5vw, 4.2rem)",
              color: "var(--primary)",
              letterSpacing: "-0.02em",
            }}
          >
            Unlock Your<br />
            <span style={{ color: "var(--accent)" }}>Digital Future</span><br />
            with Confidence
          </h1>

          <p className="mb-10 font-light" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 460 }}>
            Gain industry-ready tech skills through expert-led programs in IT, programming, design, and more. Your career transformation starts here.
          </p>

          <div className="flex flex-wrap gap-3.5 mb-12">
            <a
              href="#courses"
              onClick={(e) => { e.preventDefault(); smoothScroll("#courses"); }}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm no-underline transition-all"
              style={{
                background: "var(--primary)", color: "var(--accent)",
                borderRadius: "var(--radius-sm)",
                boxShadow: "0 4px 20px rgba(8,55,80,0.2)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; e.currentTarget.style.transform = ""; }}
            >
              Explore Programs →
            </a>
            <a
              href="#about"
              onClick={(e) => { e.preventDefault(); smoothScroll("#about"); }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-medium text-sm no-underline transition-all"
              style={{
                border: "1.5px solid var(--border)", color: "var(--primary)",
                borderRadius: "var(--radius-sm)", background: "var(--white)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.background = "var(--accent-light)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.background = "var(--white)"; }}
            >
              Learn About Us
            </a>
          </div>

          <div className="flex gap-10 pt-8" style={{ borderTop: "1px solid var(--border)" }}>
            {heroStats.map((stat) => (
              <div key={stat.label}>
                <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: "2.4rem", color: "var(--primary)", lineHeight: 1 }}>
                  {stat.num}<span style={{ color: "var(--accent)" }}>{stat.suffix}</span>
                </div>
                <div className="text-[13px] mt-1 font-medium" style={{ color: "var(--text-light)" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Card */}
        <div className="hidden md:flex justify-center items-center relative">
          <div
            className="hero-card-float bg-white rounded-[22px] p-8 w-full max-w-[370px]"
            style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-lg)" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div
                className="w-11 h-11 rounded-full flex items-center justify-center font-bold text-[17px]"
                style={{ background: "var(--primary)", color: "var(--accent)" }}
              >
                A
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold" style={{ color: "var(--primary)" }}>Amara Ceesay</div>
                <div className="text-xs" style={{ color: "var(--text-light)" }}>Web Development Student</div>
              </div>
              <span
                className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                style={{ background: "rgba(148,189,209,0.2)", color: "var(--primary)", border: "1px solid rgba(148,189,209,0.5)" }}
              >
                Active
              </span>
            </div>

            <div className="flex justify-between mb-2">
              <span className="text-sm font-medium" style={{ color: "var(--primary)" }}>Course Progress</span>
              <span className="text-sm font-bold" style={{ color: "var(--accent)", filter: "brightness(0.75)" }}>68%</span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden mb-5" style={{ background: "var(--bg-alt)" }}>
              <div className="progress-fill" />
            </div>

            <div className="flex flex-col gap-2.5">
              {heroModules.map((mod) => {
                const IconComponent = mod.icon;
                return (
                  <div
                    key={mod.title}
                    className="flex items-center gap-3 rounded-[10px] px-3 py-2.5"
                    style={{ background: "var(--bg)", border: "1px solid var(--border)" }}
                  >
                    <div
                      className="w-8 h-8 rounded-[7px] flex items-center justify-center flex-shrink-0"
                      style={{ background: "var(--accent-light)" }}
                    >
                      <IconComponent size={18} strokeWidth={1.5} />
                    </div>
                    <div>
                      <div className="text-[13px] font-medium" style={{ color: "var(--primary)" }}>{mod.title}</div>
                      <div className="text-[11px] mt-0.5" style={{ color: mod.done ? "#2d8c6c" : "var(--text-light)" }}>
                        {mod.done ? `✓ ${mod.status}` : mod.status}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {["🏆 Top Rated College", "📜 Certified Programs"].map((label, i) => (
            <div
              key={i}
              className={`absolute bg-white rounded-2xl px-4 py-3 flex items-center gap-2.5 text-sm font-semibold whitespace-nowrap ${i === 0 ? "hero-chip-1 top-2 -right-5" : "hero-chip-2 bottom-5 -left-8"}`}
              style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-lg)", color: "var(--primary)" }}
            >
              <span className="text-lg">{label.split(" ")[0]}</span>
              <span>{label.split(" ").slice(1).join(" ")}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}