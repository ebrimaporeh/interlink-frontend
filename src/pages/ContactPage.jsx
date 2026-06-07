import { useState } from "react";
import { Nav } from "../components/common/Nav.jsx";
import { Footer } from "../components/sections/Footer.jsx";
import { contactInfo, contactProgramOptions } from "../data/data.js";
import { useFadeUp } from "../hooks/useFadeUp.js";
import { useContactForm } from "../hooks/useContact.js";
import { useCourses } from "../hooks/useCourses.js";
import { 
  FaMapMarkerAlt, 
  FaPhone, 
  FaEnvelope, 
  FaClock, 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedin, 
  FaWhatsapp,
  FaPaperPlane,
  FaCheckCircle,
  FaHeadset,
  FaRegClock,
  FaGlobe,
  FaShieldAlt,
  FaUserGraduate,
  FaArrowRight
} from 'react-icons/fa';

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    program: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  useFadeUp();

  const contactMutation = useContactForm();

  // Build program options from live courses or fall back to static list
  const { data: coursesData } = useCourses();
  const rawCourses = coursesData
    ? (Array.isArray(coursesData) ? coursesData : coursesData.results || [])
    : null;
  const programOptions = rawCourses && rawCourses.length > 0
    ? ["Select a program…", ...rawCourses.map((c) => c.title), "Other / General Inquiry"]
    : contactProgramOptions;

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      name: `${form.firstName} ${form.lastName}`.trim(),
      email: form.email,
      phone: form.phone,
      program: form.program,
      message: form.message,
    };
    contactMutation.mutate(payload, {
      onSuccess: () => setSubmitted(true),
    });
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const inputStyle = {
    width: "100%",
    borderRadius: 12,
    padding: "12px 16px",
    border: "1.5px solid var(--border)",
    background: "var(--bg)",
    color: "var(--text)",
    fontSize: 14,
    outline: "none",
    fontFamily: "'DM Sans', sans-serif",
    transition: "all 0.2s ease",
  };

  const faqItems = [
    {
      question: "How long does it take to complete a program?",
      answer: "Program durations vary from 6 weeks for short courses to 12 months for advanced diplomas. Most certificates take 3-4 months to complete."
    },
    {
      question: "Do you offer online classes?",
      answer: "Yes! We offer both in-person and hybrid learning options. Many of our programs can be completed entirely online with live instructor support."
    },
    {
      question: "What are the admission requirements?",
      answer: "Requirements vary by program. Most certificate programs only require basic literacy and a passion for learning. Advanced programs may have prerequisites."
    },
    {
      question: "Do you provide job placement assistance?",
      answer: "Absolutely! We have dedicated career services that help with resume writing, interview preparation, and job placement connections with our industry partners."
    },
    {
      question: "Can I pay in installments?",
      answer: "Yes, we offer flexible payment plans to make education accessible. Contact our admissions team for details about installment options."
    },
    {
      question: "Are your certificates internationally recognized?",
      answer: "Our certificates are nationally accredited and recognized by employers across the region. Many are also aligned with international standards."
    }
  ];

  const supportHours = [
    { day: "Monday - Friday", hours: "8:00 AM - 6:00 PM", available: true },
    { day: "Saturday", hours: "9:00 AM - 2:00 PM", available: true },
    { day: "Sunday", hours: "Closed", available: false }
  ];

  const quickContacts = [
    {
      icon: FaHeadset,
      label: "Admissions Hotline",
      value: "+220 7777 104",
      action: "tel:+2207777104",
      color: "#083750"
    },
    {
      icon: FaWhatsapp,
      label: "WhatsApp Support",
      value: "+220 7777 104",
      action: "https://wa.me/2207777104",
      color: "#25D366"
    },
    {
      icon: FaEnvelope,
      label: "Emergency Email",
      value: "urgent@interlinkglobal.edu",
      action: "mailto:urgent@interlinkglobal.edu",
      color: "#083750"
    }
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
                <span className="text-white/90 text-[11px] font-semibold uppercase tracking-wider">Get in Touch</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Let's Start a<br />
                <span className="text-[#94BDD1]">Conversation</span>
              </h1>
              <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
                Have questions about our programs? Ready to begin your journey? Our team is here to help 
                you every step of the way. Reach out to us through any channel below.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Contact Cards */}
        <section className="py-[60px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid md:grid-cols-3 gap-6 -mt-20 relative z-20">
              {quickContacts.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <div 
                    key={index} 
                    className={`fade-up fade-up-delay-${index + 1} bg-white rounded-xl p-6 text-center transition-all duration-300 hover:-translate-y-2 cursor-pointer`}
                    style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-lg)" }}
                    onClick={() => window.location.href = contact.action}
                  >
                    <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: `${contact.color}10` }}>
                      <Icon size={28} style={{ color: contact.color }} />
                    </div>
                    <div className="text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--text-light)" }}>{contact.label}</div>
                    <div className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{contact.value}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Contact Section */}
        <section className="py-[80px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="fade-up">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                  Contact Information
                </div>
                <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                  We'd Love to Hear From You
                </h2>
                <p className="text-base mb-8 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                  Whether you have a question about our programs, want to schedule a campus tour, 
                  or need assistance with enrollment, our team is ready to help.
                </p>
                
                <div className="space-y-6 mb-8">
                  {contactInfo.map((info, index) => {
                    const Icon = info.icon;
                    return (
                      <div key={index} className="flex items-start gap-4 p-4 rounded-xl transition-all hover:translate-x-2" style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
                        <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--accent-light)" }}>
                          <Icon size={22} style={{ color: "var(--primary)" }} />
                        </div>
                        <div className="flex-1">
                          <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: "var(--text-light)" }}>{info.label}</div>
                          <div className="text-base font-medium" style={{ color: "var(--primary)" }}>{info.value}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Map */}
                <div className="rounded-xl overflow-hidden mb-8" style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3962.549172763246!2d-16.6489513!3d13.446038!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDI2JzQ1LjciTiAxNsKwMzgnNTYuMiJX!5e0!3m2!1sen!2sgm!4v1645623456789!5m2!1sen!2sgm" 
                    width="100%" 
                    height="250" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy"
                    title="College Location"
                  ></iframe>
                </div>

                {/* Social Links */}
                <div>
                  <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--primary)" }}>Follow Us</h3>
                  <div className="flex gap-3">
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:-translate-y-1" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                      <FaFacebook size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:-translate-y-1" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                      <FaTwitter size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:-translate-y-1" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                      <FaInstagram size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:-translate-y-1" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                      <FaLinkedin size={18} />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:-translate-y-1" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                      <FaWhatsapp size={18} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Contact Form */}
              <div className="fade-up fade-up-delay-1">
                <div className="p-8 rounded-2xl" style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-md)" }}>
                  <h3 className="text-xl font-bold mb-6" style={{ color: "var(--primary)" }}>Send Us a Message</h3>

                  {!submitted ? (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid md:grid-cols-2 gap-4">
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>First Name *</label>
                          <input
                            type="text"
                            name="firstName"
                            placeholder="Your first name"
                            value={form.firstName}
                            onChange={handleChange}
                            style={inputStyle}
                            required
                            onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                            onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                          />
                        </div>
                        <div className="flex flex-col gap-1">
                          <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Last Name *</label>
                          <input
                            type="text"
                            name="lastName"
                            placeholder="Your last name"
                            value={form.lastName}
                            onChange={handleChange}
                            style={inputStyle}
                            required
                            onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                            onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                          style={inputStyle}
                          required
                          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          placeholder="+220 000 0000"
                          value={form.phone}
                          onChange={handleChange}
                          style={inputStyle}
                          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Program of Interest</label>
                        <select
                          name="program"
                          value={form.program}
                          onChange={handleChange}
                          style={{ ...inputStyle, appearance: "none", cursor: "pointer" }}
                          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                        >
                          {programOptions.map((opt, idx) => (
                            <option key={idx} value={opt}>{opt}</option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-1">
                        <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Message</label>
                        <textarea
                          name="message"
                          placeholder="Tell us how we can help you..."
                          value={form.message}
                          onChange={handleChange}
                          rows={5}
                          style={{ ...inputStyle, resize: "vertical" }}
                          onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                          onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                        />
                      </div>

                      {contactMutation.isError && (
                        <div className="rounded-xl p-3 text-sm" style={{ background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.2)", color: "#b91c1c" }}>
                          Something went wrong. Please try again or contact us directly.
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={contactMutation.isPending}
                        className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all disabled:opacity-70 flex items-center justify-center gap-2"
                        style={{ background: "var(--primary)", color: "var(--accent)" }}
                        onMouseEnter={(e) => { if (!contactMutation.isPending) { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; } }}
                        onMouseLeave={(e) => { if (!contactMutation.isPending) { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; } }}
                      >
                        {contactMutation.isPending ? (
                          <>Sending… <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div></>
                        ) : (
                          <>Send Message <FaPaperPlane size={14} /></>
                        )}
                      </button>

                      <p className="text-xs text-center mt-4" style={{ color: "var(--text-light)" }}>
                        By submitting this form, you agree to our privacy policy. We'll never share your information.
                      </p>
                    </form>
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "rgba(45,140,108,0.1)" }}>
                        <FaCheckCircle size={32} style={{ color: "#2d8c6c" }} />
                      </div>
                      <h3 className="text-xl font-bold mb-2" style={{ color: "var(--primary)" }}>Message Sent Successfully!</h3>
                      <p className="text-sm mb-6" style={{ color: "var(--text-muted)" }}>
                        Thank you for reaching out. Our team will get back to you within 24 hours.
                      </p>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          contactMutation.reset();
                          setForm({ firstName: "", lastName: "", email: "", phone: "", program: "", message: "" });
                        }}
                        className="px-6 py-2 rounded-xl text-sm font-semibold transition-all"
                        style={{ background: "var(--primary)", color: "var(--accent)" }}
                      >
                        Send Another Message
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Hours */}
        <section className="py-[80px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12 fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                Support Hours
              </div>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                When You Can Reach Us
              </h2>
              <p className="text-base max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
                Our support team is available during these hours to assist you with any questions or concerns.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {supportHours.map((item, index) => (
                <div key={index} className={`fade-up fade-up-delay-${index + 1} text-center p-6 rounded-xl transition-all hover:-translate-y-2`} style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                  <div className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3" style={{ background: "var(--accent-light)" }}>
                    <FaRegClock size={20} style={{ color: "var(--primary)" }} />
                  </div>
                  <h3 className="font-semibold mb-2" style={{ color: "var(--primary)" }}>{item.day}</h3>
                  <p className="text-sm" style={{ color: item.available ? "var(--primary)" : "var(--text-light)" }}>
                    {item.hours}
                  </p>
                  {!item.available && (
                    <span className="inline-block mt-2 text-xs px-2 py-1 rounded-full" style={{ background: "#fee2e2", color: "#dc2626" }}>
                      Closed
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-[80px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12 fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                Frequently Asked Questions
              </div>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                Got Questions? We've Got Answers
              </h2>
              <p className="text-base max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
                Find quick answers to common questions about our programs, admissions, and policies.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {faqItems.map((faq, index) => (
                <div key={index} className={`fade-up fade-up-delay-${(index % 3) + 1} p-6 rounded-xl transition-all hover:shadow-lg`} style={{ background: "var(--bg)", border: "1px solid var(--border)" }}>
                  <h3 className="font-semibold mb-2" style={{ color: "var(--primary)" }}>{faq.question}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-[80px] px-[5%]" style={{ background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)" }}>
          <div className="max-w-[800px] mx-auto text-center">
            <div className="fade-up">
              <FaUserGraduate size={48} className="mx-auto mb-4" style={{ color: "var(--accent)" }} />
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Ready to Start Your Journey?
              </h2>
              <p className="text-white/80 text-base mb-8">
                Take the first step toward a rewarding career in technology. Our admissions team is ready to guide you.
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
                  href="tel:+2207777104"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all hover:-translate-y-1"
                  style={{ border: "2px solid white", color: "white" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "var(--primary)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "white"; }}
                >
                  Call Now <FaPhone size={14} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}