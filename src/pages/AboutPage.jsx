import { useState, useEffect } from "react";
import { Nav } from "../components/common/Nav.jsx";
import { Footer } from "../components/sections/Footer.jsx";
import { useFadeUp } from "../hooks/useFadeUp.js";
import { aboutIconCards, aboutValues, teamMembers } from "../data/data.js";
import { 
  FaGraduationCap, 
  FaUsers, 
  FaAward, 
  FaChartLine,
  FaBook,
  FaLaptopCode,
  FaHandshake,
  FaGlobe,
  FaClock,
  FaCheckCircle,
  FaArrowRight,
  FaRocket
} from 'react-icons/fa';

export default function AboutPage() {
  const [stats, setStats] = useState([
    { value: 0, target: 1200, label: "Graduates", suffix: "+", icon: FaGraduationCap },
    { value: 0, target: 45, label: "Expert Teachers", suffix: "+", icon: FaUsers },
    { value: 0, target: 12, label: " Programs", suffix: "+", icon: FaBook },
    { value: 0, target: 98, label: " Satisfaction", suffix: "%", icon: FaChartLine },
  ]);

  useFadeUp();

  useEffect(() => {
    const animateNumbers = () => {
      stats.forEach((stat, index) => {
        let start = 0;
        const end = stat.target;
        const duration = 2000;
        const increment = end / (duration / 16);
        
        const timer = setInterval(() => {
          start += increment;
          if (start >= end) {
            start = end;
            clearInterval(timer);
          }
          setStats(prev => prev.map((s, i) => 
            i === index ? { ...s, value: Math.floor(start) } : s
          ));
        }, 16);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateNumbers();
          observer.disconnect();
        }
      });
    }, { threshold: 0.3 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) observer.observe(statsSection);

    return () => observer.disconnect();
  }, []);

  const milestones = [
    {
      year: 2015,
      title: "College Founded",
      description: "Interlink Global College opened its doors with just 50 students and a vision for quality tech education.",
      icon: FaGraduationCap
    },
    {
      year: 2017,
      title: "First Graduation Ceremony",
      description: "Celebrated our first cohort of 120 graduates, marking a major milestone in our journey.",
      icon: FaUsers
    },
    {
      year: 2019,
      title: "Expanded Campus",
      description: "Moved to our current state-of-the-art facility with 10 modern computer labs and collaborative spaces.",
      icon: FaLaptopCode
    },
    {
      year: 2021,
      title: "Online Learning Launch",
      description: "Introduced hybrid learning options, making education accessible to students across the country.",
      icon: FaGlobe
    },
    {
      year: 2023,
      title: "Industry Partnerships",
      description: "Established partnerships with 25+ tech companies for internships and job placements.",
      icon: FaHandshake
    },
    {
      year: 2025,
      title: "1000+ Graduates",
      description: "Reached the milestone of over 1000 successful graduates working in tech careers worldwide.",
      icon: FaAward
    }
  ];

  const coreValues = [
    {
      icon: FaCheckCircle,
      title: "Excellence",
      description: "We maintain the highest standards in education, ensuring our students receive quality training that meets industry demands."
    },
    {
      icon: FaUsers,
      title: "Inclusivity",
      description: "We believe education should be accessible to everyone, regardless of background, age, or prior experience."
    },
    {
      icon: FaHandshake,
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical practices in all our dealings with students and partners."
    },
    {
      icon: FaRocket,
      title: "Innovation",
      description: "We continuously update our curriculum to reflect the latest trends and technologies in the digital world."
    }
  ];

  const testimonials = [
    {
      text: "Interlink transformed my life completely. From knowing nothing about computers to becoming a certified IT professional, the journey was challenging but rewarding.",
      name: "Amara Ceesay",
      role: "IT Support Specialist at QCell",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80"
    },
    {
      text: "The instructors are incredibly knowledgeable and patient. The hands-on approach and real-world projects prepared me well for my current role.",
      name: "Musa Jallow",
      role: "Web Developer at Standard Chartered",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&q=80"
    },
    {
      text: "What I love most about Interlink is the supportive community. Even after graduation, they continue to provide career guidance and networking opportunities.",
      name: "Omar Ceesay",
      role: "Cybersecurity Analyst",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80"
    }
  ];

  const partners = [
    "https://via.placeholder.com/150x80?text=Microsoft",
    "https://via.placeholder.com/150x80?text=Google",
    "https://via.placeholder.com/150x80?text=Cisco",
    "https://via.placeholder.com/150x80?text=Adobe",
    "https://via.placeholder.com/150x80?text=Oracle",
    "https://via.placeholder.com/150x80?text=IBM"
  ];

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
                <span className="text-[#94BDD1]">Futures Since 2015</span>
              </h1>
              <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
                At Interlink Global College, we're on a mission to democratize digital education and equip 
                every learner with skills that matter in today's fast-evolving tech landscape.
              </p>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="stats-section py-[80px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center fade-up fade-up-delay-1">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4" style={{ background: "var(--accent-light)" }}>
                      <Icon size={32} style={{ color: "var(--primary)" }} />
                    </div>
                    <div className="text-3xl md:text-4xl font-bold mb-2" style={{ color: "var(--primary)" }}>
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="text-sm font-medium" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
                  </div>
                );
              })}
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
                  Our mission is to provide accessible, high-quality digital education that prepares students 
                  for successful careers in technology. We strive to create an inclusive learning environment 
                  where everyone can discover their potential and transform their lives through education.
                </p>
                <div className="bg-white rounded-xl p-6" style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                  <FaQuoteLeft size={32} style={{ color: "var(--accent)", marginBottom: "1rem", opacity: 0.5 }} />
                  <p className="italic text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                    "Every student deserves the opportunity to build a better future through technology. 
                    We're committed to making that vision a reality."
                  </p>
                  <p className="mt-4 font-semibold" style={{ color: "var(--primary)" }}>— Momodou Darboe, Founder & CEO</p>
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
                  We envision a future where Africa leads the global digital revolution, powered by a 
                  workforce of skilled professionals trained in world-class institutions. Interlink Global 
                  College aims to be at the forefront of this transformation, nurturing talent that drives 
                  innovation and economic growth across the continent.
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
              {coreValues.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={index} className={`fade-up fade-up-delay-${index + 1} p-6 rounded-xl transition-all duration-300 hover:-translate-y-2`} style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-4" style={{ background: "var(--accent-light)" }}>
                      <Icon size={24} style={{ color: "var(--primary)" }} />
                    </div>
                    <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>{value.title}</h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{value.description}</p>
                  </div>
                );
              })}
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
                {milestones.map((milestone, index) => {
                  const Icon = milestone.icon;
                  return (
                    <div key={index} className={`fade-up fade-up-delay-${(index % 3) + 1} relative flex flex-col md:flex-row ${index % 2 === 0 ? 'md:pr-[50%]' : 'md:pl-[50%] md:justify-end'}`}>
                      <div className="md:absolute md:left-1/2 md:transform md:-translate-x-1/2 z-10">
                        <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto" style={{ background: "var(--primary)" }}>
                          <Icon size={20} color="white" />
                        </div>
                      </div>
                      <div className={`bg-white rounded-xl p-6 mt-4 md:mt-0 ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'} flex-1`} style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                        <div className="text-sm font-bold mb-2" style={{ color: "var(--accent)" }}>{milestone.year}</div>
                        <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>{milestone.title}</h3>
                        <p className="text-sm" style={{ color: "var(--text-muted)" }}>{milestone.description}</p>
                      </div>
                    </div>
                  );
                })}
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
              {testimonials.map((testimonial, index) => (
                <div key={index} className={`fade-up fade-up-delay-${index + 1} p-6 rounded-xl`} style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                  <div className="flex items-center gap-3 mb-4">
                    <img src={testimonial.avatar} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <div className="font-semibold text-sm" style={{ color: "var(--primary)" }}>{testimonial.name}</div>
                      <div className="text-xs" style={{ color: "var(--text-light)" }}>{testimonial.role}</div>
                    </div>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>"{testimonial.text}"</p>
                </div>
              ))}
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
                  <img key={index} src={partner} alt="Partner logo" className="opacity-60 hover:opacity-100 transition-opacity max-h-12 w-auto mx-auto" />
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
      <Footer />
    </>
  );
}

// Helper component for the quote icon
function FaQuoteLeft({ size, style, ...props }) {
  return (
    <svg {...props} style={style} width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z"/>
    </svg>
  );
}