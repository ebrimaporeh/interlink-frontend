import { whyCards } from "../../data/data.js";

export function WhySection() {
  return (
    <section id="why" className="py-[100px] px-[5%]" style={{ background: "var(--bg)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-14 fade-up">
          <div className="section-label-centered flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)", filter: "brightness(0.7)" }}>
            Why Interlink
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem,3.2vw,2.9rem)", color: "var(--primary)", letterSpacing: "-0.02em" }}>
            The Interlink Advantage
          </h2>
          <p className="font-light mx-auto" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 560 }}>
            We combine expert instruction, modern curriculum, and personalized support to give every student the best possible outcome.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {whyCards.map((card, i) => (
            <div
              key={card.title}
              className={`why-card fade-up fade-up-delay-${i + 1} bg-white rounded-[20px] p-7 relative overflow-hidden transition-all duration-[250ms] cursor-default`}
              style={{ border: "1px solid var(--border)" }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
            >
              <span className="text-[34px] mb-4 block"><card.icon size={34} strokeWidth={1.5} /></span>
              <h3 className="text-base font-bold mb-2.5" style={{ color: "var(--primary)" }}>{card.title}</h3>
              <p className="text-[13px] leading-[1.65]" style={{ color: "var(--text-muted)" }}>{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}