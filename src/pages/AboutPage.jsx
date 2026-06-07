import { useFadeUp } from "../hooks/useFadeUp.js";
import { useAbout, useAchievements, useTestimonials } from "../hooks/useContent.js";
import { transformTestimonial } from "../api/transforms.js";
import {
  FaGraduationCap,
  FaUsers,
  FaAward,
  FaChartLine,
  FaBook,
  FaArrowRight
} from 'react-icons/fa';

const ICON_DEFAULTS = [FaGraduationCap, FaUsers, FaBook, FaChartLine];

export default function AboutPage() {

  useFadeUp();

  // ── API data ───────────────────────────────────────────────
  const { data: aboutData }        = useAbout();
  const { data: achievementsData } = useAchievements();
  const { data: testimonialsData } = useTestimonials();


  // Build testimonials
  const rawTestimonials = testimonialsData
    ? (Array.isArray(testimonialsData) ? testimonialsData : testimonialsData.results || [])
    : null;

  const displayTestimonials = rawTestimonials && rawTestimonials.length > 0
    ? rawTestimonials.slice(0, 3).map(transformTestimonial).map((t) => ({
        id:     t.id,
        text:   t.text,
        name:   t.name,
        role:   t.course || '',
        avatar: t.image || '',
        initial: t.initial,
        avatarBg: t.avatarBg,
      }))
    : [];

  // Stats live on aboutData.stats: [{ number, label }]
  const stats = aboutData?.stats && aboutData.stats.length > 0
    ? aboutData.stats.slice(0, 4).map((s, i) => ({
        target: s.number || s.value || '—',
        label:  s.label || '',
        suffix: (s.label || '').toLowerCase().includes('satisfaction') || (s.label || '').toLowerCase().includes('rate') ? '%' : '+',
        icon:   ICON_DEFAULTS[i] || FaAward,
      }))
    : [];

  const rawPartners = aboutData?.partners || null;
  const partners = rawPartners && rawPartners.length > 0
    ? rawPartners.map((p) => p.logo || p.image || p)
    : [];

  // Core values live on aboutData.core_values: [{ title, description, icon }]
  const coreValues = aboutData?.core_values && aboutData.core_values.length > 0
    ? aboutData.core_values.map((v, i) => ({
        icon:        ICON_DEFAULTS[i % ICON_DEFAULTS.length],
        title:       v.title || v.name || '',
        description: v.description || v.content || '',
      }))
    : [];

  // Milestones come from the /achievements/ endpoint: [{ year, title, description }]
  const rawMilestones = achievementsData
    ? (Array.isArray(achievementsData) ? achievementsData : achievementsData.results || [])
    : null;

  const milestones = rawMilestones && rawMilestones.length > 0
    ? rawMilestones.map((m, i) => ({
        year:        m.year ? String(m.year) : '',
        title:       m.title || '',
        description: m.description || '',
        icon:        ICON_DEFAULTS[i % ICON_DEFAULTS.length] || FaAward,
      }))
    : [];

  return (
    <>
      <main>
        {/* Hero Section */}
        <section
          className="relative pt-[120px] pb-[80px] px-[5%] overflow-hidden"
          style={{ background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)" }}
        >
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-[1200px] mx-auto text-center z-10">
            <div className="fade-up">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-white/10 backdrop-blur-sm">
                <span className="text-white/90 text-[11px] font-semibold uppercase tracking-wider">Our Story</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Empowering Digital<br />
                <span className="text-[#94BDD1]">
                  {aboutData?.history ? `Futures Since ${aboutData.history}` : 'Futures Since 2015'}
                </span>
              </h1>
              <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
                {aboutData?.mission ||
                  "At Interlink Global College, we're on a mission to democratize digital education and equip every learner with skills that matter in today's fast-evolving tech landscape."}
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section py-[80px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {!aboutData
                ? [0,1,2,3].map((i) => (
                    <div key={i} className="text-center animate-pulse">
                      <div className="w-16 h-16 rounded-full mb-4 mx-auto" style={{ background: "var(--accent-light)" }} />
                      <div className="h-9 rounded mx-auto mb-2 w-24" style={{ background: "var(--accent-light)" }} />
                      <div className="h-4 rounded mx-auto w-28" style={{ background: "var(--accent-light)" }} />
                    </div>
                  ))
                : stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <div key={index} className="text-center fade-up fade-up-delay-1">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ background: "var(--accent-light)" }}>
                          <Icon size={32} style={{ color: "var(--primary)" }} />
                        </div>
                        <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "var(--primary)" }}>
                          {stat.target}{stat.suffix}
                        </div>
                        <div className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
                      </div>
                    );
                  })
              }
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-[100px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="fade-up">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                  Our Mission
                </div>
                <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                  Bridging the Digital Skills Gap
                </h2>
                <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
                  {aboutData?.mission ||
                    "Our mission is to provide accessible, high-quality digital education that prepares students for successful careers in technology. We strive to create an inclusive learning environment where everyone can discover their potential and transform their lives through education."}
                </p>
                <div className="bg-white rounded-xl p-6" style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                  <QuoteIcon size={32} style={{ color: "var(--accent)", marginBottom: "1rem", opacity: 0.5 }} />
                  <p className="italic text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    {aboutData?.founder_quote ||
                      '"Every student deserves the opportunity to build a better future through technology. We\'re committed to making that vision a reality."'}
                  </p>
                  <p className="mt-4 font-semibold" style={{ color: "var(--primary)" }}>
                    — {aboutData?.founder_name || 'Momodou Darboe'}, Founder & CEO
                  </p>
                </div>
              </div>

              <div className="fade-up fade-up-delay-1">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                  Our Vision
                </div>
                <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                  A Tech-Savvy Africa
                </h2>
                <p className="text-base leading-relaxed mb-6" style={{ color: "var(--text-muted)" }}>
                  {aboutData?.vision ||
                    "We envision a future where Africa leads the global digital revolution, powered by a workforce of skilled professionals trained in world-class institutions. Interlink Global College aims to be at the forefront of this transformation, nurturing talent that drives innovation and economic growth across the continent."}
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 rounded-xl" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div className="text-2xl font-bold mb-1" style={{ color: "var(--primary)" }}>10+</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>Years of Excellence</div>
                  </div>
                  <div className="text-center p-4 rounded-xl" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div className="text-2xl font-bold mb-1" style={{ color: "var(--primary)" }}>1000+</div>
                    <div className="text-xs" style={{ color: "var(--text-muted)" }}>Graduates</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-[100px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-14 fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                What Drives Us
              </div>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                Our Core Values
              </h2>
              <p className="text-base max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
                These principles guide everything we do at Interlink Global College.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {!aboutData
                ? [0,1,2,3].map((i) => (
                    <div key={i} className="p-6 rounded-xl animate-pulse" style={{ background: "var(--white)", border: "1px solid var(--border)" }}>
                      <div className="w-12 h-12 rounded-lg mb-4" style={{ background: "var(--accent-light)" }} />
                      <div className="h-5 rounded mb-2 w-3/4" style={{ background: "var(--accent-light)" }} />
                      <div className="h-4 rounded mb-1 w-full" style={{ background: "var(--accent-light)" }} />
                      <div className="h-4 rounded w-5/6" style={{ background: "var(--accent-light)" }} />
                    </div>
                  ))
                : coreValues.map((value, index) => {
                    const Icon = value.icon;
                    return (
                      <div
                        key={index}
                        className={`fade-up fade-up-delay-${index + 1} p-6 rounded-xl transition-all duration-300 hover:-translate-y-2`}
                        style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                      >
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: "var(--accent-light)" }}>
                          <Icon size={24} style={{ color: "var(--primary)" }} />
                        </div>
                        <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>{value.title}</h3>
                        <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{value.description}</p>
                      </div>
                    );
                  })
              }
            </div>
          </div>
        </section>

        {/* Our Journey Timeline */}
        <section className="py-[100px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-14 fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                Our Journey
              </div>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                Milestones That Define Us
              </h2>
            </div>
            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#94BDD1] to-transparent hidden md:block" />
              <div className="space-y-8">
                {!achievementsData
                  ? [0,1,2,3].map((i) => (
                      <div key={i} className={`relative flex flex-col md:flex-row animate-pulse ${i % 2 === 0 ? 'md:pr-[50%]' : 'md:pl-[50%] md:justify-end'}`}>
                        <div className="md:absolute md:left-1/2 md:transform md:-translate-x-1/2 z-10">
                          <div className="w-12 h-12 rounded-full mx-auto" style={{ background: "var(--accent-light)" }} />
                        </div>
                        <div className={`rounded-xl p-6 mt-4 md:mt-0 ${i % 2 === 0 ? 'md:mr-8' : 'md:ml-8'} flex-1`} style={{ background: "var(--white)", border: "1px solid var(--border)" }}>
                          <div className="h-4 rounded mb-2 w-16" style={{ background: "var(--accent-light)" }} />
                          <div className="h-5 rounded mb-2 w-2/3" style={{ background: "var(--accent-light)" }} />
                          <div className="h-4 rounded w-full" style={{ background: "var(--accent-light)" }} />
                        </div>
                      </div>
                    ))
                  : milestones.map((milestone, index) => {
                      const Icon = milestone.icon;
                      return (
                        <div
                          key={index}
                          className={`fade-up fade-up-delay-${(index % 3) + 1} relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:pr-[50%]' : 'md:pl-[50%] md:justify-end'}`}
                        >
                          <div className="md:absolute md:left-1/2 md:transform md:-translate-x-1/2 z-10">
                            <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto" style={{ background: "var(--primary)" }}>
                              <Icon size={20} color="white" />
                            </div>
                          </div>
                          <div
                            className={`bg-white rounded-xl p-6 mt-4 md:mt-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'} flex-1`}
                            style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                          >
                            <div className="text-sm font-bold mb-2" style={{ color: "var(--accent)" }}>{milestone.year}</div>
                            <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>{milestone.title}</h3>
                            <p className="text-sm" style={{ color: "var(--text-muted)" }}>{milestone.description}</p>
                          </div>
                        </div>
                      );
                    })
                }
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-[100px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-14 fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                Student Voices
              </div>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                What Our Graduates Say
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {!testimonialsData
                ? [0,1,2].map((i) => (
                    <div key={i} className="p-6 rounded-xl animate-pulse" style={{ background: "var(--white)", border: "1px solid var(--border)" }}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 rounded-full shrink-0" style={{ background: "var(--accent-light)" }} />
                        <div className="flex-1">
                          <div className="h-4 rounded mb-1 w-24" style={{ background: "var(--accent-light)" }} />
                          <div className="h-3 rounded w-32" style={{ background: "var(--accent-light)" }} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="h-3 rounded w-full" style={{ background: "var(--accent-light)" }} />
                        <div className="h-3 rounded w-5/6" style={{ background: "var(--accent-light)" }} />
                        <div className="h-3 rounded w-4/5" style={{ background: "var(--accent-light)" }} />
                      </div>
                    </div>
                  ))
                : displayTestimonials.map((testimonial, index) => (
                    <div
                      key={testimonial.id || index}
                      className={`fade-up fade-up-delay-${index + 1} p-6 rounded-xl`}
                      style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                    >
                      <div className="flex items-center gap-3 mb-4">
                        {testimonial.avatar ? (
                          <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                        ) : (
                          <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold" style={{ background: testimonial.avatarBg, color: "var(--primary)" }}>
                            {testimonial.initial}
                          </div>
                        )}
                        <div>
                          <div className="font-semibold text-sm" style={{ color: "var(--primary)" }}>{testimonial.name}</div>
                          <div className="text-xs" style={{ color: "var(--text-light)" }}>{testimonial.role}</div>
                        </div>
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>"{testimonial.text}"</p>
                    </div>
                  ))
              }
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-[80px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[1200px] mx-auto text-center">
            <div className="fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                Trusted By
              </div>
              <h2 className="text-2xl md:text-3xl mb-8" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                Our Industry Partners
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
                {partners.map((partner, index) => (
                  <img
                    key={index}
                    src={typeof partner === 'string' ? partner : (partner.logo || partner.image || '')}
                    alt={typeof partner === 'object' ? (partner.name || 'Partner logo') : 'Partner logo'}
                    className="opacity-60 hover:opacity-100 transition-opacity max-h-12 w-auto mx-auto"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-[80px] px-[5%]" style={{ background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)" }}>
          <div className="max-w-[800px] mx-auto text-center">
            <div className="fade-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Ready to Start Your Journey?
              </h2>
              <p className="text-white/80 text-base mb-8">
                Join hundreds of successful graduates who transformed their careers through Interlink Global College.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="#courses"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all hover:-translate-y-1"
                  style={{ background: "white", color: "var(--primary)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "var(--primary)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "var(--primary)"; }}
                >
                  Explore Programs <FaArrowRight size={14} />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all hover:-translate-y-1"
                  style={{ border: "2px solid white", color: "white" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "var(--primary)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "white"; }}
                >
                  Contact Us <FaArrowRight size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

// Inline SVG quote icon (avoids re-importing react-icons)
function QuoteIcon({ size, style }) {
  return (
    <svg style={style} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
    </svg>
  );
}
