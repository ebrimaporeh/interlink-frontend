import { aboutIconCards, aboutValues } from "../../data/data.js";

export function AboutSection() {
  return (
    <section id="about" className="py-[100px] px-[5%]" style={{ background: "var(--white)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[80px] items-center">
          {/* Visual */}
          <div className="fade-up relative">
            <div className="rounded-3xl p-9 relative overflow-hidden about-visual-block" style={{ background: "var(--primary)" }}>
              <div className="grid grid-cols-2 gap-3 relative z-[1]">
                {aboutIconCards.map((card) => (
                  <div
                    key={card.label}
                    className="rounded-2xl p-5 text-center transition-all cursor-default"
                    style={{ background: "rgba(148,189,209,0.08)", border: "1px solid rgba(148,189,209,0.15)" }}
                    onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.background = "rgba(148,189,209,0.15)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.background = "rgba(148,189,209,0.08)"; }}
                  >
                    <div className="text-3xl mb-2"><card.icon size={32} strokeWidth={1.5} /></div>
                    <div className="text-[13px] font-medium" style={{ color: "rgba(255,255,255,0.7)" }}>{card.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div
              className="absolute -bottom-4 -right-4 rounded-2xl px-5 py-4 font-bold text-sm"
              style={{ background: "var(--accent)", color: "var(--primary)", boxShadow: "0 8px 30px rgba(148,189,209,0.35)" }}
            >
              <span className="block text-[2.2rem] leading-none" style={{ fontFamily: "'DM Serif Display', serif" }}>10+</span>
              Years of Excellence
            </div>
          </div>

          {/* Content */}
          <div className="fade-up fade-up-delay-1">
            <div className="section-label flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)", filter: "brightness(0.7)" }}>
              Our Story
            </div>
            <h2 className="mb-4" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem,3.2vw,2.9rem)", color: "var(--primary)", lineHeight: 1.15, letterSpacing: "-0.02em" }}>
              Shaping Tomorrow's Digital Professionals
            </h2>
            <p className="mb-6 font-light" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8 }}>
              Interlink Global College was founded with a clear mission: to democratize quality digital education and equip every learner with skills that matter in today's fast-evolving tech landscape.
            </p>
            <div className="flex flex-col gap-3">
              {aboutValues.map((v) => (
                <div
                  key={v.title}
                  className="flex gap-4 items-start px-4 py-4 rounded-[18px] transition-all cursor-default"
                  style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "var(--shadow-md)"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "var(--shadow-sm)"; e.currentTarget.style.transform = ""; }}
                >
                  <div className="w-11 h-11 rounded-[10px] flex items-center justify-center text-lg flex-shrink-0" style={{ background: "var(--accent-light)" }}>
                    <v.icon size={22} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-[15px] font-semibold mb-1" style={{ color: "var(--primary)" }}>{v.title}</h4>
                    <p className="text-[13px] leading-relaxed" style={{ color: "var(--text-muted)" }}>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}