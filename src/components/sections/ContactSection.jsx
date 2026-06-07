import { useState } from "react";
import { contactInfo, contactProgramOptions } from "../../data/data.js";
import { useContactForm } from "../../hooks/useContact.js";
import { useCourses } from "../../hooks/useCourses.js";

export function ContactSection() {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "", program: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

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

  const inputStyle = {
    width: "100%", borderRadius: 12, padding: "12px 16px",
    border: "1.5px solid var(--border)", background: "var(--bg)",
    color: "var(--text)", fontSize: 14, outline: "none",
    fontFamily: "'DM Sans', sans-serif",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="py-[100px] px-[5%]" style={{ background: "var(--bg)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[80px]">
          {/* Info */}
          <div className="fade-up">
            <div className="section-label flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)", filter: "brightness(0.7)" }}>
              Get in Touch
            </div>
            <h2 className="mb-4" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem,3.2vw,2.9rem)", color: "var(--primary)", letterSpacing: "-0.02em" }}>
              We'd Love to Hear From You
            </h2>
            <p className="font-light mb-8" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8 }}>
              Have a question about our programs? Ready to enroll? Reach out and our team will be happy to help.
            </p>
            <div className="flex flex-col gap-4">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4 p-4 rounded-2xl" style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}>
                  <div className="w-10 h-10 rounded-[10px] flex items-center justify-center text-lg flex-shrink-0" style={{ background: "var(--accent-light)" }}>
                    <info.icon size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wide mb-0.5" style={{ color: "var(--text-light)" }}>{info.label}</div>
                    <div className="text-[14px] font-medium" style={{ color: "var(--primary)" }}>{info.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="fade-up fade-up-delay-1">
            <div className="p-8 rounded-[22px]" style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-md)" }}>
              <h3 className="text-lg font-bold mb-6" style={{ color: "var(--primary)" }}>Send Us a Message</h3>

              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { key: "firstName", label: "First Name", placeholder: "Your first name" },
                      { key: "lastName",  label: "Last Name",  placeholder: "Your last name" },
                    ].map(({ key, label, placeholder }) => (
                      <div key={key} className="flex flex-col gap-1">
                        <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>{label}</label>
                        <input type="text" placeholder={placeholder} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} style={inputStyle} required />
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Email Address</label>
                    <input type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} required />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Phone Number</label>
                    <input type="tel" placeholder="+220 000 0000" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} style={inputStyle} />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Program of Interest</label>
                    <select value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })} style={{ ...inputStyle, appearance: "none" }}>
                      {programOptions.map((opt) => <option key={opt}>{opt}</option>)}
                    </select>
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-xs font-semibold" style={{ color: "var(--text-muted)" }}>Message</label>
                    <textarea
                      placeholder="Tell us how we can help you…"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      style={{ ...inputStyle, resize: "vertical" }}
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
                    className="w-full py-3.5 rounded-xl font-semibold text-sm mt-1 transition-all disabled:opacity-70"
                    style={{ background: "var(--primary)", color: "var(--accent)" }}
                    onMouseEnter={(e) => { if (!contactMutation.isPending) { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; } }}
                    onMouseLeave={(e) => { if (!contactMutation.isPending) { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; } }}
                  >
                    {contactMutation.isPending ? "Sending…" : "Send Message →"}
                  </button>
                </form>
              ) : (
                <div
                  className="rounded-xl p-5 text-sm font-medium text-center"
                  style={{ background: "rgba(45,140,108,0.08)", border: "1px solid rgba(45,140,108,0.2)", color: "#1a6a40" }}
                >
                  🎉 Thank you! Your message has been received. We'll be in touch within 24 hours.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
