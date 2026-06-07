import { useState } from "react";
import { useFadeUp } from "../hooks/useFadeUp.js";
import { usePolicies, usePolicyCategories } from "../hooks/useContent.js";
import {
  FaFileAlt,
  FaCheckCircle,
  FaPhone,
  FaEnvelope,
  FaShare,
  FaCopy,
  FaCheck,
  FaQuoteLeft
} from 'react-icons/fa';


// Map an API policy to a static-style section object
function transformPolicySection(p) {
  return {
    title:   p.title || p.name || '',
    icon:    FaFileAlt,
    content: Array.isArray(p.content)
      ? p.content
      : (p.content ? [p.content] : []),
  };
}

export default function PoliciesPage() {
  const [activeTab,  setActiveTab]  = useState("school");
  const [copiedText, setCopiedText] = useState(null);

  useFadeUp();

  // ── API data ───────────────────────────────────────────────
  const { data: policiesData }    = usePolicies();
  console.log('policies data', policiesData)
  const { data: categoriesData }  = usePolicyCategories();

  const rawPolicies   = policiesData
    ? (Array.isArray(policiesData)   ? policiesData   : policiesData.results   || [])
    : null;
  const rawCategories = categoriesData
    ? (Array.isArray(categoriesData) ? categoriesData : categoriesData.results || [])
    : null;

  // Build tabs from API categories, excluding Health & Safety
  const tabs = rawCategories && rawCategories.length > 0
    ? rawCategories
        .filter((c) => c.name !== 'Health & Safety')
        .map((c) => ({
          id:    c.slug || String(c.id),
          label: c.name,
          icon:  FaFileAlt,
        }))
    : [];

  const safeTab = tabs.find((t) => t.id === activeTab) ? activeTab : (tabs[0]?.id || "");

  const getCurrentContent = () => {
    if (rawPolicies && rawPolicies.length > 0) {
      const currentTab = tabs.find((t) => t.id === safeTab);
      const inTab = rawPolicies.filter(
        (p) => String(p.category) === safeTab || p.category_name === currentTab?.label
      );
      if (inTab.length > 0) {
        return {
          intro:    currentTab?.label ? `Policies related to ${currentTab.label}` : '',
          sections: inTab.map(transformPolicySection),
        };
      }
    }
    return { intro: '', sections: [] };
  };

  const currentContent = getCurrentContent();

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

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
                <FaFileAlt size={14} className="text-white/90" />
                <span className="text-white/90 text-[11px] font-semibold uppercase tracking-wider">Policies & Guidelines</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Our Policies &<br />
                <span className="text-[#94BDD1]">Code of Conduct</span>
              </h1>
              <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
                Learn about our institutional policies, NAQAA requirements, classroom rules, and student code of conduct.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-[40px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => copyToClipboard(window.location.href, "page")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all"
                style={{ background: "var(--white)", border: "1px solid var(--border)", color: "var(--primary)" }}
              >
                {copiedText === "page" ? <FaCheck size={14} /> : <FaShare size={14} />}
                {copiedText === "page" ? "Copied!" : "Share Policies"}
              </button>
            </div>
          </div>
        </section>

        {/* Tabs Navigation */}
        <section className="px-[5%] pt-[20px]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-wrap gap-2 border-b" style={{ borderColor: "var(--border)" }}>
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all relative`}
                    style={{
                      borderBottom: safeTab === tab.id ? "2px solid var(--accent)" : "none",
                      color:        safeTab === tab.id ? "var(--primary)"          : "var(--text-muted)",
                    }}
                  >
                    <Icon size={16} />
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Policy Content */}
        <section className="py-[60px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            {/* Intro Card */}
            <div className="fade-up mb-10 p-8 rounded-2xl" style={{ background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)" }}>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center flex-shrink-0">
                  <FaQuoteLeft size={20} color="white" />
                </div>
                <p className="text-white/90 text-base leading-relaxed">
                  {currentContent.intro}
                </p>
              </div>
            </div>

            {/* Policy Sections */}
            <div className="space-y-6">
              {currentContent.sections.map((section, index) => {
                const SectionIcon = section.icon || FaFileAlt;
                return (
                  <div
                    key={index}
                    className={`fade-up fade-up-delay-${Math.min(index % 4, 3) + 1} rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1`}
                    style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                  >
                    <div className="px-6 py-4 flex items-center gap-3" style={{ background: "var(--accent-light)", borderBottom: "1px solid var(--border)" }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "var(--primary)" }}>
                        <SectionIcon size={18} color="white" />
                      </div>
                      <h2 className="text-lg font-bold" style={{ color: "var(--primary)" }}>{section.title}</h2>
                    </div>
                    <div className="p-6">
                      <ul className="space-y-3">
                        {section.content.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <FaCheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent)" }} />
                            <span className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <button
                        onClick={() => copyToClipboard(section.content.join("\n"), `section-${index}`)}
                        className="mt-4 flex items-center gap-2 text-xs transition-all hover:translate-x-1"
                        style={{ color: "var(--primary)" }}
                      >
                        {copiedText === `section-${index}` ? <FaCheck size={12} /> : <FaCopy size={12} />}
                        {copiedText === `section-${index}` ? "Copied!" : "Copy this section"}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            
          </div>
        </section>

        {/* Contact for Questions */}
        <section className="py-[60px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[800px] mx-auto text-center fade-up">
            <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
              Have Questions About Our Policies?
            </h2>
            <p className="text-base mb-8" style={{ color: "var(--text-muted)" }}>
              Our student affairs office is ready to help clarify any policies or address your concerns.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
                style={{ background: "var(--primary)", color: "var(--accent)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; }}
              >
                <FaEnvelope size={14} /> Contact Student Affairs
              </a>
              <a
                href="tel:+2207777104"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all"
                style={{ border: "1px solid var(--border)", color: "var(--primary)" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent-light)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
              >
                <FaPhone size={14} /> Call Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <style jsx>{`
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp 0.6s ease-out forwards; opacity:0; }
        .fade-up-delay-1{animation-delay:.1s} .fade-up-delay-2{animation-delay:.2s}
        .fade-up-delay-3{animation-delay:.3s} .fade-up-delay-4{animation-delay:.4s}
        @media print {
          .nav-scrolled, footer, .quick-actions, .policy-acknowledgment { display:none; }
          body { print-color-adjust:exact; }
        }
      `}</style>
    </>
  );
}
