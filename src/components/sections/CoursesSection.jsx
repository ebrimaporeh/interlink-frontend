import { useState } from "react";
import { useCourses } from "../../hooks/useCourses.js";
import { transformCourse } from "../../api/transforms.js";

export function CoursesSection({ onEnroll }) {
  const [activeFilter, setActiveFilter] = useState("all");

  const { data: coursesData, isLoading } = useCourses();

  const rawCourses = coursesData
    ? (Array.isArray(coursesData) ? coursesData : coursesData.results || [])
    : [];

  const items = rawCourses.map(transformCourse);

  const filters = [
    { label: "All Programs", value: "all" },
    ...Array.from(new Set(items.map((c) => c.category))).map((cat) => {
      const found = items.find((c) => c.category === cat);
      return { label: found ? found.tagLabel : cat, value: cat };
    }),
  ];

  const filtered =
    activeFilter === "all" ? items : items.filter((c) => c.category === activeFilter);

  return (
    <section id="courses" className="py-[100px] px-[5%]" style={{ background: "var(--white)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-14 fade-up">
          <div className="section-label flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)", filter: "brightness(0.7)" }}>
            Our Programs
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem,3.2vw,2.9rem)", color: "var(--primary)", letterSpacing: "-0.02em" }}>
            Find Your Perfect Program
          </h2>
          <p className="font-light" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 560 }}>
            From beginner certificates to advanced diplomas — we have a program designed for every stage of your journey.
          </p>
        </div>

        {!isLoading && items.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-11 fade-up">
            {filters.map((f) => (
              <button
                key={f.value}
                onClick={() => setActiveFilter(f.value)}
                className="px-5 py-2 rounded-full text-[13px] font-medium cursor-pointer transition-all"
                style={
                  activeFilter === f.value
                    ? { background: "var(--primary)", borderColor: "var(--primary)", color: "var(--accent)", border: "1.5px solid var(--primary)", boxShadow: "0 4px 16px rgba(8,55,80,0.2)", fontFamily: "'DM Sans', sans-serif" }
                    : { background: "var(--bg)", border: "1.5px solid var(--border)", color: "var(--text-muted)", fontFamily: "'DM Sans', sans-serif" }
                }
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        {isLoading ? (
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))" }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-[20px] animate-pulse" style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "340px" }} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-center py-12 fade-up" style={{ color: "var(--text-muted)", fontSize: 15 }}>
            {items.length === 0 ? "No courses available yet." : "No courses match the selected filter."}
          </p>
        ) : (
          <div className="grid gap-5" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))" }}>
            {filtered.map((course) => {
              const BannerIcon = course.bannerIcon;
              return (
                <div
                  key={course.id}
                  className="rounded-[20px] overflow-hidden flex flex-col transition-all duration-[250ms] fade-up"
                  style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; e.currentTarget.style.background = "var(--white)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; e.currentTarget.style.background = "var(--bg)"; }}
                >
                  <div className={`h-[110px] flex items-center justify-center ${course.bannerClass}`}>
                    <span className="text-[48px]"><BannerIcon size={48} strokeWidth={1.5} /></span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`${course.tagClass} text-[11px] font-bold uppercase tracking-[0.06em] px-2.5 py-1 rounded-full`}>{course.tagLabel}</span>
                      <span className="text-xs font-medium" style={{ color: "var(--text-light)" }}>{course.duration}</span>
                    </div>
                    <h3 className="mb-2 leading-[1.3]" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 18, color: "var(--primary)" }}>{course.title}</h3>
                    <p className="text-[13px] leading-[1.65] flex-1 mb-4" style={{ color: "var(--text-muted)" }}>{course.desc}</p>
                    {course.modules.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {course.modules.map((m) => (
                          <span key={m} className="text-[11px] font-medium px-2.5 py-1 rounded-full" style={{ background: "var(--bg-alt)", color: "var(--text-muted)", border: "1px solid var(--border)" }}>
                            {m}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                      <div>
                        <span className="font-bold text-[17px]" style={{ color: "var(--primary)" }}>{course.price}</span>
                        <span className="text-xs ml-1" style={{ color: "var(--text-light)" }}>/ course</span>
                      </div>
                      <button
                        onClick={() => onEnroll(course)}
                        className="px-5 py-2 rounded-xl text-sm font-semibold transition-all"
                        style={{ background: "var(--primary)", color: "var(--accent)" }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; }}
                      >
                        Enroll →
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
