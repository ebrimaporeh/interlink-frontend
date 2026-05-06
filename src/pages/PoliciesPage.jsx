import { useState } from "react";
import { Nav } from "../components/common/Nav.jsx";
import { Footer } from "../components/sections/Footer.jsx";
import { useFadeUp } from "../hooks/useFadeUp.js";
import { 
  FaShieldAlt, 
  FaBook, 
  FaChalkboardTeacher, 
  FaUserGraduate, 
  FaUniversity,
  FaFileAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaClock,
  FaPhone,
  FaEnvelope,
  FaPrint,
  FaDownload,
  FaShare,
  FaCopy,
  FaCheck,
  FaGavel,
  FaBalanceScale,
  FaHandshake,
  FaUsers,
  FaLaptop,
  FaWifi,
  FaParking,
  FaDollarSign,
  FaCalendarAlt,
  FaUserShield,
  FaClipboardList,
  FaGraduationCap,
  FaIdCard,
  FaBriefcase,
  FaHeartbeat,
  FaFireExtinguisher,
  FaBuilding,
  FaQuoteLeft
} from 'react-icons/fa';

export default function PoliciesPage() {
  const [activeTab, setActiveTab] = useState("school");
  const [copiedText, setCopiedText] = useState(null);
  
  useFadeUp();

  const copyToClipboard = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedText(type);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Tab Configuration
  const tabs = [
    { id: "school", label: "School Policies", icon: FaUniversity },
    { id: "naqaa", label: "NAQAA Policies", icon: FaShieldAlt },
    { id: "classroom", label: "Classroom Rules", icon: FaChalkboardTeacher },
    { id: "student", label: "Student Code of Conduct", icon: FaUserGraduate },
    { id: "academic", label: "Academic Policies", icon: FaBook },
    { id: "safety", label: "Health & Safety", icon: FaHeartbeat }
  ];

  // School Policies Content
  const schoolPolicies = {
    intro: "Interlink Global College is committed to providing a safe, inclusive, and high-quality learning environment. The following policies govern the operations of our institution.",
    sections: [
      {
        title: "Admissions Policy",
        icon: FaUserGraduate,
        content: [
          "Open admission to all qualified individuals regardless of race, color, religion, gender, or national origin",
          "Minimum requirements: completion of secondary education or equivalent",
          "Provisional admission available for mature students (25+ years) without formal qualifications",
          "Application fee: D500 (non-refundable)",
          "Admission decisions communicated within 5 business days",
          "Transfer students accepted with credit evaluation"
        ]
      },
      {
        title: "Fees and Payment Policy",
        icon: FaDollarSign,
        content: [
          "Tuition fees due before semester commencement",
          "Installment plans available (50% upfront, balance within 60 days)",
          "Late payment penalty: D100 per week after grace period",
          "Refund policy: 80% refund before course start, 50% within first week, no refund after second week",
          "Scholarships available for deserving students",
          "Financial aid counseling provided"
        ]
      },
      {
        title: "Attendance Policy",
        icon: FaClock,
        content: [
          "Minimum 80% attendance required for certification",
          "Late arrivals exceeding 15 minutes marked as absent",
          "Medical emergencies require doctor's note",
          "Up to 3 excused absences per semester permitted",
          "Excessive absenteeism leads to course withdrawal",
          "Make-up assignments required for missed classes"
        ]
      },
      {
        title: "Leave and Withdrawal Policy",
        icon: FaCalendarAlt,
        content: [
          "Official withdrawal forms must be submitted to registrar",
          "Semester withdrawal deadline: end of week 6",
          "Medical leave up to 2 semesters permitted",
          "Tuition credit issued for approved medical withdrawals",
          "Re-admission requires submitting new application",
          "Academic standing affects re-admission eligibility"
        ]
      },
      {
        title: "Grievance and Complaint Policy",
        icon: FaBalanceScale,
        content: [
          "Students may file formal complaints through Student Affairs office",
          "Written complaints reviewed within 5 business days",
          "Appeals process available for disputed decisions",
          "Confidentiality maintained throughout process",
          "External arbitration available for unresolved issues",
          "No retaliation against complainants"
        ]
      },
      {
        title: "Privacy and Data Protection",
        icon: FaUserShield,
        content: [
          "Student records protected under Data Privacy Act",
          "Information shared only with explicit consent or legal requirement",
          "Access to personal data available upon request",
          "Data retention for 5 years after graduation",
          "Annual security audits conducted",
          "Breach notification policy in place"
        ]
      }
    ]
  };

  // NAQAA Policies (National Accreditation and Quality Assurance Authority)
  const naqaaPolicies = {
    intro: "Interlink Global College is fully accredited by NAQAA - The Gambia's national accreditation body. We adhere to all NAQAA standards and guidelines for quality education.",
    sections: [
      {
        title: "Accreditation Standards",
        icon: FaShieldAlt,
        content: [
          "Compliance with National Qualifications Framework (NQF)",
          "Regular curriculum review and update cycle",
          "Qualified instructors with minimum bachelor's degree",
          "Adequate learning resources and facilities",
          "Student support services and guidance counseling",
          "Quality assurance committee oversight"
        ]
      },
      {
        title: "Program Approval Requirements",
        icon: FaClipboardList,
        content: [
          "All programs submitted to NAQAA for approval",
          "Learning outcomes aligned with national standards",
          "Credit hour requirements meet NAQAA guidelines",
          "Assessment methods validated by external reviewers",
          "Program review conducted every 3 years",
          "New program proposals require market analysis"
        ]
      },
      {
        title: "Assessment and Grading Policy",
        icon: FaCheckCircle,
        content: [
          "Continuous assessment: 40%, final examination: 60%",
          "Grading scale: A (80-100%), B (70-79%), C (60-69%), D (50-59%), F (below 50%)",
          "External moderation of final examinations",
          "Grade appeals process available",
          "Transcripts issued with NAQAA seal",
          "Academic integrity strictly enforced"
        ]
      },
      {
        title: "Faculty Qualifications",
        icon: FaChalkboardTeacher,
        content: [
          "Minimum master's degree for degree programs",
          "Industry experience required for vocational courses",
          "Teaching certification mandatory",
          "Continuous professional development (40 hours/year)",
          "Annual performance evaluation",
          "Faculty-student ratio maintained at 1:25"
        ]
      },
      {
        title: "Institutional Audit Requirements",
        icon: FaBuilding,
        content: [
          "Annual self-assessment report submitted",
          "External audit every 3 years",
          "Random compliance checks conducted",
          "Non-compliance rectification timeline: 30 days",
          "Public disclosure of accreditation status",
          "Student satisfaction surveys required"
        ]
      },
      {
        title: "Quality Assurance Mechanisms",
        icon: FaCheckCircle,
        content: [
          "Internal quality assurance committee",
          "Student feedback collection each semester",
          "Alumni tracer studies conducted annually",
          "Peer review of teaching methods",
          "Benchmarking against international standards",
          "Continuous improvement action plans"
        ]
      }
    ]
  };

  // Classroom Rules
  const classroomRules = {
    intro: "To create an optimal learning environment, all students must adhere to the following classroom rules and expectations.",
    sections: [
      {
        title: "General Conduct",
        icon: FaHandshake,
        content: [
          "Arrive on time and prepared for class",
          "Show respect to instructors and fellow students",
          "No disruptive behavior during lectures",
          "Raise hand before speaking or asking questions",
          "Use appropriate language at all times",
          "No food or drinks (except water) in computer labs"
        ]
      },
      {
        title: "Electronics Policy",
        icon: FaLaptop,
        content: [
          "Laptops only for class-related activities",
          "Mobile phones must be silent and stored away",
          "No headphones during lectures",
          "Recording lectures requires instructor permission",
          "School devices must be handled with care",
          "Report any equipment issues immediately"
        ]
      },
      {
        title: "Participation and Engagement",
        icon: FaUsers,
        content: [
          "Active participation in class discussions required",
          "Complete pre-class readings and assignments",
          "Collaborate respectfully in group work",
          "Ask questions when clarification needed",
          "Share knowledge with fellow students",
          "Provide constructive feedback to peers"
        ]
      },
      {
        title: "Assignment Submissions",
        icon: FaClipboardList,
        content: [
          "Submit assignments by stated deadlines",
          "Late submissions penalized 10% per day",
          "Use specified format for submissions",
          "Plagiarism check on all written work",
          "Keep copies of all submitted work",
          "Extensions granted only for valid medical reasons"
        ]
      },
      {
        title: "Computer Lab Rules",
        icon: FaWifi,
        content: [
          "No installation of unauthorized software",
          "Save work frequently - no autosave guarantee",
          "Log off after each session",
          "No access of inappropriate websites",
          "Report technical issues to lab assistant",
          "Food and drinks strictly prohibited"
        ]
      },
      {
        title: "Consequences of Violations",
        icon: FaExclamationTriangle,
        content: [
          "First offense: Verbal warning",
          "Second offense: Written warning and parent/guardian notification",
          "Third offense: Detention and behavior contract",
          "Severe violations: Immediate suspension",
          "Accumulated violations may lead to expulsion",
          "Appeals process available for serious penalties"
        ]
      }
    ]
  };

  // Student Code of Conduct
  const studentCode = {
    intro: "As a student of Interlink Global College, you are expected to uphold the highest standards of academic integrity and personal conduct.",
    sections: [
      {
        title: "Academic Integrity",
        icon: FaBook,
        content: [
          "No plagiarism, cheating, or unauthorized collaboration",
          "Proper citation of all sources in assignments",
          "Original work required for all submissions",
          "No sharing of exam content with other students",
          "No impersonation in online or in-person assessments",
          "First offense: zero on assignment, second: course failure"
        ]
      },
      {
        title: "Respect for Diversity",
        icon: FaUsers,
        content: [
          "Respect all cultures, religions, and backgrounds",
          "No discrimination or harassment tolerated",
          "Use inclusive language in all communications",
          "Celebrate diversity as a learning opportunity",
          "Report any bias incidents to administration",
          "Zero tolerance for hate speech or actions"
        ]
      },
      {
        title: "Campus Facilities Use",
        icon: FaBuilding,
        content: [
          "Keep facilities clean and report damage",
          "Use library for quiet study only",
          "Respect study room time limits",
          "No littering or vandalism",
          "Student ID required for facility access",
          "Lost and found at security desk"
        ]
      },
      {
        title: "Dress Code",
        icon: FaIdCard,
        content: [
          "Business casual attire appropriate for learning",
          "No offensive or inappropriate graphics/text",
          "No hats during class sessions",
          "Closed-toe shoes required in labs",
          "Professional appearance for presentations",
          "Campus attire applies to all areas"
        ]
      },
      {
        title: "Social Media Policy",
        icon: FaShare,
        content: [
          "No posting of confidential college information",
          "Respect privacy of fellow students and staff",
          "Use appropriate language in online interactions",
          "Report cyberbullying to administration",
          "College logo use requires permission",
          "Disciplinary action for online misconduct"
        ]
      },
      {
        title: "Disciplinary Process",
        icon: FaGavel,
        content: [
          "Investigation of all reported violations",
          "Student right to present their side of events",
          "Warning system for minor infractions",
          "Parental notification for serious violations",
          "Appeals committee for contested decisions",
          "Permanent record of disciplinary actions"
        ]
      }
    ]
  };

  // Academic Policies
  const academicPolicies = {
    intro: "These academic policies ensure fair and consistent treatment of all students in their educational journey.",
    sections: [
      {
        title: "Grading System",
        icon: FaCheckCircle,
        content: [
          "A (80-100%): Excellent - Outstanding performance",
          "B (70-79%): Good - Above average performance",
          "C (60-69%): Satisfactory - Meets expectations",
          "D (50-59%): Passing - Below average but passing",
          "F (below 50%): Fail - No credit awarded",
          "Incomplete granted for medical or emergency reasons"
        ]
      },
      {
        title: "Examination Policies",
        icon: FaClipboardList,
        content: [
          "No communication between students during exams",
          "No unauthorized materials in exam hall",
          "Arrive 15 minutes before exam start",
          "ID required for entry to examination",
          "No bathroom breaks in first/last 30 minutes",
          "Exam results released within 2 weeks"
        ]
      },
      {
        title: "Academic Probation and Dismissal",
        icon: FaExclamationTriangle,
        content: [
          "Probation when GPA falls below 2.0 (C average)",
          "One semester probationary period",
          "Academic improvement plan required",
          "Dismissal after two consecutive probation semesters",
          "Appeal for extenuating circumstances",
          "Re-admission possible after one semester break"
        ]
      },
      {
        title: "Credit Transfer Policy",
        icon: FaBriefcase,
        content: [
          "Transfer credits from accredited institutions accepted",
          "Maximum 30% of program credits from transfers",
          "Minimum grade C required for transfer",
          "Official transcripts required for evaluation",
          "Course equivalency determined by department",
          "No fee for credit transfer evaluation"
        ]
      },
      {
        title: "Graduation Requirements",
        icon: FaGraduationCap,
        content: [
          "Complete all required courses with passing grades",
          "Minimum GPA of 2.0 for graduation",
          "Apply for graduation one semester early",
          "Clear all financial obligations",
          "Return all borrowed materials",
          "Attend graduation ceremony (mandatory)"
        ]
      }
    ]
  };

  // Health and Safety Policies
  const safetyPolicies = {
    intro: "Interlink Global College prioritizes the health, safety, and well-being of all students, staff, and visitors.",
    sections: [
      {
        title: "Emergency Procedures",
        icon: FaFireExtinguisher,
        content: [
          "Fire drills conducted monthly",
          "Evacuation routes posted in all rooms",
          "Assembly point: Main parking lot",
          "First aid kits in each classroom",
          "Emergency contacts available at reception",
          "Lockdown procedures for security threats"
        ]
      },
      {
        title: "Health Requirements",
        icon: FaHeartbeat,
        content: [
          "Medical insurance recommended for all students",
          "Sick students must stay home",
          "Medical certificate required for prolonged absence",
          "First aid trained staff on duty",
          "Hand sanitizer available throughout campus",
          "COVID-19 protocols as mandated"
        ]
      },
      {
        title: "Campus Security",
        icon: FaUserShield,
        content: [
          "Security personnel on duty 24/7",
          "CCTV surveillance in common areas",
          "Visitor registration at main entrance",
          "Student ID required after 6 PM",
          "Personal belongings not monitored",
          "Report suspicious activity immediately"
        ]
      },
      {
        title: "Inclusive Access",
        icon: FaUsers,
        content: [
          "Wheelchair accessible facilities",
          "Special accommodations for disabilities",
          "Elevator access to all floors",
          "Reserved parking for disabled",
          "Assistive technology available",
          "Extended time for exams when needed"
        ]
      },
      {
        title: "Mental Health Support",
        icon: FaHeartbeat,
        content: [
          "Counseling services available free",
          "Confidential mental health support",
          "Stress management workshops offered",
          "Peer support programs available",
          "Emergency mental health hotline",
          "No stigma - support encouraged"
        ]
      }
    ]
  };

  // Get current policy content
  const getCurrentContent = () => {
    switch(activeTab) {
      case "school": return schoolPolicies;
      case "naqaa": return naqaaPolicies;
      case "classroom": return classroomRules;
      case "student": return studentCode;
      case "academic": return academicPolicies;
      case "safety": return safetyPolicies;
      default: return schoolPolicies;
    }
  };

  const currentContent = getCurrentContent();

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
              <button
                onClick={() => window.print()}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all"
                style={{ background: "var(--white)", border: "1px solid var(--border)", color: "var(--primary)" }}
              >
                <FaPrint size={14} /> Print
              </button>
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all"
                style={{ background: "var(--white)", border: "1px solid var(--border)", color: "var(--primary)" }}
              >
                <FaDownload size={14} /> Download PDF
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
                    className={`flex items-center gap-2 px-6 py-3 text-sm font-semibold transition-all relative ${
                      activeTab === tab.id ? "text-[#083750]" : "text-[#6b7280] hover:text-[#083750]"
                    }`}
                    style={{
                      borderBottom: activeTab === tab.id ? "2px solid var(--accent)" : "none",
                      color: activeTab === tab.id ? "var(--primary)" : "var(--text-muted)"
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
                <div>
                  <p className="text-white/90 text-base leading-relaxed">
                    {currentContent.intro}
                  </p>
                </div>
              </div>
            </div>

            {/* Policy Sections */}
            <div className="space-y-6">
              {currentContent.sections.map((section, index) => {
                const SectionIcon = section.icon;
                return (
                  <div
                    key={index}
                    className={`fade-up fade-up-delay-${Math.min(index % 4, 3) + 1} rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1`}
                    style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                  >
                    {/* Section Header */}
                    <div className="px-6 py-4 flex items-center gap-3" style={{ background: "var(--accent-light)", borderBottom: "1px solid var(--border)" }}>
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "var(--primary)" }}>
                        <SectionIcon size={18} color="white" />
                      </div>
                      <h2 className="text-lg font-bold" style={{ color: "var(--primary)" }}>{section.title}</h2>
                    </div>

                    {/* Section Content */}
                    <div className="p-6">
                      <ul className="space-y-3">
                        {section.content.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <FaCheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: "var(--accent)" }} />
                            <span className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Copy Section Button */}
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

            {/* Acknowledgment Section */}
            <div className="fade-up mt-10 p-6 rounded-2xl text-center" style={{ background: "var(--white)", border: "2px solid var(--accent)" }}>
              <h3 className="font-bold mb-2" style={{ color: "var(--primary)" }}>Policy Acknowledgment</h3>
              <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
                By enrolling at Interlink Global College, students agree to abide by all policies outlined above.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <button className="px-6 py-2 rounded-lg text-sm font-semibold transition-all" style={{ background: "var(--primary)", color: "var(--accent)" }}>
                  Acknowledge & Accept
                </button>
                <button className="px-6 py-2 rounded-lg text-sm font-semibold transition-all" style={{ border: "1px solid var(--border)", color: "var(--primary)" }}>
                  Contact for Clarification
                </button>
              </div>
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

      <Footer />

      <style jsx>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .fade-up {
          animation: fadeUp 0.6s ease-out forwards;
          opacity: 0;
        }
        
        .fade-up-delay-1 { animation-delay: 0.1s; }
        .fade-up-delay-2 { animation-delay: 0.2s; }
        .fade-up-delay-3 { animation-delay: 0.3s; }
        .fade-up-delay-4 { animation-delay: 0.4s; }
        
        @media print {
          .nav-scrolled, footer, .quick-actions, .policy-acknowledgment {
            display: none;
          }
          body {
            print-color-adjust: exact;
          }
        }
      `}</style>
    </>
  );
}