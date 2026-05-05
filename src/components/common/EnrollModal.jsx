import { useState, useEffect } from "react";

export function EnrollModal({ course, onClose }) {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  const handleSubmit = () => {
    if (!form.firstName || !form.lastName || !form.email) {
      alert("Please fill in your name and email to continue.");
      return;
    }
    setSubmitted(true);
  };

  const handleOverlay = (e) => { if (e.target === e.currentTarget) onClose(); };

  return (
    <div className="modal-overlay open" onClick={handleOverlay}>
      <div
        className="bg-white rounded-2xl w-full max-w-md p-8 relative"
        style={{ boxShadow: "var(--shadow-lg)" }}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold" style={{ color: "var(--primary)" }}>
            Enroll in This Program
          </h3>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors"
            style={{ background: "var(--bg-alt)", color: "var(--text-muted)" }}
          >
            ✕
          </button>
        </div>

        {!submitted ? (
          <>
            <div
              className="rounded-xl p-4 mb-6 flex flex-col gap-1"
              style={{ background: "var(--accent-light)", border: "1px solid rgba(148,189,209,0.3)" }}
            >
              <strong style={{ color: "var(--primary)", fontSize: 15 }}>{course.title}</strong>
              <span style={{ color: "var(--text-muted)", fontSize: 13 }}>
                {course.duration} · {course.price}
              </span>
            </div>

            <div className="flex gap-3 mb-4">
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-xs font-600" style={{ color: "var(--text-muted)" }}>First Name</label>
                <input
                  type="text"
                  placeholder="Your first name"
                  value={form.firstName}
                  onChange={(e) => setForm({ ...form, firstName: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all"
                  style={{
                    border: "1.5px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
              </div>
              <div className="flex-1 flex flex-col gap-1">
                <label className="text-xs font-600" style={{ color: "var(--text-muted)" }}>Last Name</label>
                <input
                  type="text"
                  placeholder="Your last name"
                  value={form.lastName}
                  onChange={(e) => setForm({ ...form, lastName: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                  style={{
                    border: "1.5px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
              </div>
            </div>

            {[
              { label: "Email Address", type: "email", key: "email", placeholder: "you@example.com" },
              { label: "Phone Number", type: "tel", key: "phone", placeholder: "+220 000 0000" },
            ].map(({ label, type, key, placeholder }) => (
              <div key={key} className="flex flex-col gap-1 mb-4">
                <label className="text-xs font-600" style={{ color: "var(--text-muted)" }}>{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none"
                  style={{
                    border: "1.5px solid var(--border)",
                    background: "var(--bg)",
                    color: "var(--text)",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
              </div>
            ))}

            <button
              onClick={handleSubmit}
              className="w-full py-3 rounded-xl font-semibold text-sm mt-1 transition-all"
              style={{ background: "var(--primary)", color: "var(--accent)" }}
            >
              Submit Enrollment →
            </button>
          </>
        ) : (
          <div className="text-center py-6 flex flex-col items-center gap-4">
            <div className="text-5xl">🎓</div>
            <h3 className="text-xl font-bold" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
              Enrollment Received!
            </h3>
            <p style={{ color: "var(--text-muted)", fontSize: 14, lineHeight: 1.7 }}>
              Thank you for your interest in <strong>{course.title}</strong>. Our admissions team will contact you within 24 hours.
            </p>
            <button
              onClick={onClose}
              className="mt-2 px-8 py-3 rounded-xl font-semibold text-sm transition-all"
              style={{ background: "var(--primary)", color: "var(--accent)" }}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}