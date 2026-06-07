import { useTestimonials } from "../../hooks/useContent.js";
import { transformTestimonial } from "../../api/transforms.js";

export function TestimonialsSection() {
  const { data: testimonialsData, isLoading } = useTestimonials();

  const items = testimonialsData
    ? (Array.isArray(testimonialsData) ? testimonialsData : testimonialsData.results || []).map(transformTestimonial)
    : [];

  return (
    <section id="testimonials" className="py-[100px] px-[5%]" style={{ background: "var(--white)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-14 fade-up">
          <div className="section-label-centered flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)", filter: "brightness(0.7)" }}>
            Student Stories
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem,3.2vw,2.9rem)", color: "var(--primary)", letterSpacing: "-0.02em" }}>
            What Our Graduates Say
          </h2>
          <p className="font-light mx-auto" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 560 }}>
            Real results from real students — discover how Interlink helped transform their careers.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-[22px] animate-pulse" style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "240px" }} />
            ))}
          </div>
        ) : items.length === 0 ? null : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {items.map((t, i) => (
              <div
                key={t.id}
                className={`fade-up fade-up-delay-${i + 1} rounded-[22px] p-7 flex flex-col gap-5 transition-all duration-[250ms]`}
                style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "var(--shadow-lg)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "var(--shadow-sm)"; e.currentTarget.style.transform = ""; }}
              >
                <div className="text-lg">⭐⭐⭐⭐⭐</div>
                <p className="text-[14px] leading-[1.75] flex-1" style={{ color: "var(--text-muted)" }}>{t.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-base" style={{ background: t.avatarBg, color: "var(--primary)" }}>
                    {t.initial}
                  </div>
                  <div>
                    <div className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{t.name}</div>
                    <div className="text-xs" style={{ color: "var(--text-light)" }}>{t.course}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
