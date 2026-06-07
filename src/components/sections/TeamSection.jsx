import { useTeam } from "../../hooks/useContent.js";
import { transformTeamMember } from "../../api/transforms.js";

export function TeamSection() {
  const { data: teamData, isLoading } = useTeam();

  const items = teamData
    ? (Array.isArray(teamData) ? teamData : teamData.results || []).map(transformTeamMember)
    : [];

  return (
    <section id="team" className="py-[100px] px-[5%]" style={{ background: "var(--white)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-14 fade-up">
          <div className="section-label-centered flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)", filter: "brightness(0.7)" }}>
            Our Experts
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem,3.2vw,2.9rem)", color: "var(--primary)", letterSpacing: "-0.02em" }}>
            Meet the Teaching Team
          </h2>
          <p className="font-light mx-auto" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 560 }}>
            Our instructors bring years of industry experience to the classroom, making learning practical, relevant, and engaging.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="rounded-[20px] animate-pulse" style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "400px" }} />
            ))}
          </div>
        ) : items.length === 0 ? null : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((member, i) => (
              <div
                key={member.id}
                className={`fade-up fade-up-delay-${(i % 3) + 1} rounded-[20px] overflow-hidden transition-all duration-[250ms]`}
                style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; }}
              >
                <div className="h-[280px] overflow-hidden relative">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-5">
                  <div className="font-semibold text-[18px] mb-1" style={{ color: "var(--primary)" }}>{member.name}</div>
                  <div className="text-[13px] mb-3" style={{ color: "var(--accent)", fontWeight: 600 }}>{member.role}</div>
                  {member.bio && (
                    <p className="text-[12px] mb-3 leading-relaxed" style={{ color: "var(--text-muted)" }}>{member.bio}</p>
                  )}
                  <div className="flex flex-wrap gap-1.5">
                    {member.subjects.map((s) => (
                      <span key={s} className="text-[11px] font-medium px-2.5 py-1 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)", border: "1px solid rgba(148,189,209,0.25)" }}>
                        {s}
                      </span>
                    ))}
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
