import { useState, useEffect } from "react";
import { useFadeUp } from "../hooks/useFadeUp.js";
import { useCourses, useCourseStats } from "../hooks/useCourses.js";
import { transformCourse } from "../api/transforms.js";
import { EnrollModal } from "../components/common/EnrollModal.jsx";
import {
  FaClock,
  FaArrowRight,
  FaCheckCircle,
  FaGraduationCap,
  FaChartLine,
  FaUsers,
  FaLaptopCode,
  FaBookOpen,
  FaCertificate,
  FaAward,
  FaSearch,
  FaFilter,
  FaTimes
} from 'react-icons/fa';

export default function CoursesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [enrollCourse, setEnrollCourse] = useState(null);

  useFadeUp();

  // ── API data ───────────────────────────────────────────────
  const { data: coursesData } = useCourses();
  const { data: statsData } = useCourseStats();

  const rawCourses = coursesData
    ? (Array.isArray(coursesData) ? coursesData : coursesData.results || [])
    : null;

  const courses = rawCourses ? rawCourses.map(transformCourse) : [];

  // Build filter list from live data
  const courseFilters = [
    { label: "All Programs", value: "all" },
    ...(rawCourses && rawCourses.length > 0
      ? Array.from(new Set(courses.map((c) => c.category))).map((cat) => {
          const found = courses.find((c) => c.category === cat);
          return { label: found ? found.tagLabel : cat, value: cat };
        })
      : []),
  ];

  const stats = [
    {
      icon: FaGraduationCap,
      value: statsData?.total_students != null
        ? `${Number(statsData.total_students).toLocaleString()}+`
        : "—",
      label: "Graduates",
    },
    {
      icon: FaBookOpen,
      value: statsData?.total_courses != null
        ? `${statsData.total_courses}+`
        : "—",
      label: "Programs",
    },
    { icon: FaUsers, value: "—", label: "Expert Teachers" },
    { icon: FaAward, value: "—", label: "Success Rate" },
  ];

  // ── Filter / search ────────────────────────────────────────
  const filteredCourses = courses.filter(course => {
    const matchesCategory = activeFilter === "all" || course.category === activeFilter;
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      course.title.toLowerCase().includes(term) ||
      course.desc.toLowerCase().includes(term) ||
      course.modules.some(m => m.toLowerCase().includes(term));
    return matchesCategory && matchesSearch;
  });

  const featuredCourses = courses.filter(c => c.is_featured).slice(0, 3);
  const displayFeatured = featuredCourses.length > 0 ? featuredCourses : courses.slice(0, 3);

  // ── Handlers ───────────────────────────────────────────────
  const handleViewDetails = (course) => setSelectedCourse(course);
  const closeDetails = () => setSelectedCourse(null);

  useEffect(() => {
    document.body.style.overflow = selectedCourse ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [selectedCourse]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") { closeDetails(); setEnrollCourse(null); }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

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
                <FaGraduationCap size={14} className="text-white/90" />
                <span className="text-white/90 text-[11px] font-semibold uppercase tracking-wider">Our Programs</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Explore Our<br />
                <span className="text-[#94BDD1]">Programs & Courses</span>
              </h1>
              <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
                From beginner certificates to advanced diplomas — we have a program designed for every stage of your journey.
              </p>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="py-[60px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={index} className="text-center fade-up">
                    <div className="inline-flex items-center justify-center w-14 h-14 rounded-full mb-3" style={{ background: "var(--accent-light)" }}>
                      <Icon size={28} style={{ color: "var(--primary)" }} />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold mb-1" style={{ color: "var(--primary)" }}>{stat.value}</div>
                    <div className="text-sm" style={{ color: "var(--text-muted)" }}>{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section className="py-[60px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12 fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                Featured Programs
              </div>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                Most Popular Courses
              </h2>
              <p className="text-base max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
                Our most sought-after programs that have helped hundreds of students launch successful careers.
              </p>
            </div>
            {!rawCourses ? (
              <div className="grid md:grid-cols-3 gap-6">
                {[0,1,2].map((i) => <div key={i} className="rounded-2xl animate-pulse" style={{ background: "var(--bg)", border: "1px solid var(--border)", height: "320px" }} />)}
              </div>
            ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {displayFeatured.map((course, index) => {
                const Icon = course.bannerIcon;
                return (
                  <div
                    key={course.id}
                    className={`fade-up fade-up-delay-${index + 1} group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer`}
                    style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                    onClick={() => handleViewDetails(course)}
                  >
                    <div className={`h-48 flex flex-col items-center justify-center relative ${course.bannerClass}`}>
                      <Icon size={64} strokeWidth={1} style={{ color: "white", opacity: 0.9 }} />
                      <div className="absolute top-4 right-4">
                        <span className={`${course.tagClass} text-[10px] font-bold uppercase px-2 py-1 rounded-full`}>
                          {course.tagLabel}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                          <FaClock size={12} />
                          <span>{course.duration}</span>
                        </div>
                        <div className="font-bold text-lg" style={{ color: "var(--primary)" }}>{course.price}</div>
                      </div>
                      <h3 className="text-lg font-bold mb-2" style={{ color: "var(--primary)" }}>{course.title}</h3>
                      <p className="text-sm mb-4 line-clamp-2" style={{ color: "var(--text-muted)" }}>{course.desc}</p>
                      <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                        <div className="flex flex-wrap gap-1">
                          {course.modules.slice(0, 2).map((module, idx) => (
                            <span key={idx} className="text-[10px] px-2 py-1 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                              {module}
                            </span>
                          ))}
                          {course.modules.length > 2 && (
                            <span className="text-[10px] px-2 py-1 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                              +{course.modules.length - 2}
                            </span>
                          )}
                        </div>
                        <FaArrowRight size={16} style={{ color: "var(--accent)" }} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            )}
          </div>
        </section>

        {/* All Courses Section */}
        <section className="py-[80px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12 fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                All Programs
              </div>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                Find Your Perfect Program
              </h2>
              <p className="text-base max-w-2xl mx-auto" style={{ color: "var(--text-muted)" }}>
                Browse through our complete catalog of courses and find the one that matches your career goals.
              </p>
            </div>

            {/* Search and Filter Bar */}
            <div className="mb-8 fade-up">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                {/* Search Bar */}
                <div className="relative flex-1 max-w-md">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2" size={16} style={{ color: "var(--text-muted)" }} />
                  <input
                    type="text"
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 rounded-xl outline-none transition-all"
                    style={{ border: "1px solid var(--border)", background: "var(--white)", color: "var(--text)" }}
                    onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                    onBlur={(e) => e.target.style.borderColor = "var(--border)"}
                  />
                </div>

                {/* Mobile Filter Toggle */}
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="md:hidden flex items-center gap-2 px-4 py-2 rounded-xl"
                  style={{ background: "var(--primary)", color: "var(--accent)" }}
                >
                  <FaFilter size={14} />
                  {showFilters ? "Hide Filters" : "Show Filters"}
                </button>

                {/* Filter Chips - Desktop */}
                <div className="hidden md:flex flex-wrap gap-2">
                  {courseFilters.map((filter) => (
                    <button
                      key={filter.value}
                      onClick={() => setActiveFilter(filter.value)}
                      className="px-4 py-2 rounded-full text-sm font-medium transition-all"
                      style={
                        activeFilter === filter.value
                          ? { background: "var(--primary)", color: "var(--accent)", boxShadow: "0 2px 8px rgba(8,55,80,0.2)" }
                          : { background: "var(--white)", border: "1px solid var(--border)", color: "var(--text-muted)" }
                      }
                      onMouseEnter={(e) => {
                        if (activeFilter !== filter.value) e.currentTarget.style.background = "var(--accent-light)";
                      }}
                      onMouseLeave={(e) => {
                        if (activeFilter !== filter.value) e.currentTarget.style.background = "var(--white)";
                      }}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Filter Chips - Mobile */}
              {showFilters && (
                <div className="md:hidden flex flex-wrap gap-2 mt-4">
                  {courseFilters.map((filter) => (
                    <button
                      key={filter.value}
                      onClick={() => { setActiveFilter(filter.value); setShowFilters(false); }}
                      className="px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                      style={
                        activeFilter === filter.value
                          ? { background: "var(--primary)", color: "var(--accent)" }
                          : { background: "var(--white)", border: "1px solid var(--border)", color: "var(--text-muted)" }
                      }
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
              )}

              {/* Results Count */}
              <div className="mt-4 text-sm" style={{ color: "var(--text-muted)" }}>
                Found {filteredCourses.length} course{filteredCourses.length !== 1 ? 's' : ''}
              </div>
            </div>

            {/* Courses Grid */}
            {!rawCourses ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[0,1,2,3,4,5].map((i) => (
                  <div key={i} className="rounded-2xl animate-pulse" style={{ background: "var(--white)", border: "1px solid var(--border)", height: "260px" }} />
                ))}
              </div>
            ) : filteredCourses.length > 0 ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course, index) => {
                  const Icon = course.bannerIcon;
                  return (
                    <div
                      key={course.id}
                      className={`fade-up fade-up-delay-${(index % 3) + 1} group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2`}
                      style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                    >
                      <div className={`h-40 flex items-center justify-center relative ${course.bannerClass}`}>
                        <Icon size={56} strokeWidth={1} style={{ color: "white", opacity: 0.9 }} />
                        <div className="absolute top-3 right-3">
                          <span className={`${course.tagClass} text-[10px] font-bold uppercase px-2 py-1 rounded-full`}>
                            {course.tagLabel}
                          </span>
                        </div>
                      </div>
                      <div className="p-5">
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center gap-2 text-xs" style={{ color: "var(--text-muted)" }}>
                            <FaClock size={12} />
                            <span>{course.duration}</span>
                          </div>
                          <div className="font-bold text-lg" style={{ color: "var(--primary)" }}>{course.price}</div>
                        </div>
                        <h3 className="text-lg font-bold mb-2 line-clamp-1" style={{ color: "var(--primary)" }}>{course.title}</h3>
                        <p className="text-sm mb-3 line-clamp-2" style={{ color: "var(--text-muted)" }}>{course.desc}</p>
                        {course.modules.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mb-4">
                            {course.modules.slice(0, 3).map((module, idx) => (
                              <span key={idx} className="text-[10px] px-2 py-1 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                                {module}
                              </span>
                            ))}
                            {course.modules.length > 3 && (
                              <span className="text-[10px] px-2 py-1 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                                +{course.modules.length - 3}
                              </span>
                            )}
                          </div>
                        )}
                        <div className="flex gap-2 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                          <button
                            onClick={() => handleViewDetails(course)}
                            className="flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all"
                            style={{ border: "1px solid var(--border)", color: "var(--primary)" }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent-light)"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                          >
                            View Details
                          </button>
                          <button
                            onClick={() => setEnrollCourse(course)}
                            className="flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all"
                            style={{ background: "var(--primary)", color: "var(--accent)" }}
                            onMouseEnter={(e) => { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; }}
                          >
                            Enroll Now
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 fade-up">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold mb-2" style={{ color: "var(--primary)" }}>No courses found</h3>
                <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
                  We couldn't find any courses matching your criteria.
                </p>
                <button
                  onClick={() => { setSearchTerm(""); setActiveFilter("all"); }}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                  style={{ background: "var(--primary)", color: "var(--accent)" }}
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-[80px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="text-center mb-12 fade-up">
              <div className="text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)" }}>
                Why Choose Us
              </div>
              <h2 className="text-3xl md:text-4xl mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                What Makes Our Programs Special
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center fade-up">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--accent-light)" }}>
                  <FaCertificate size={28} style={{ color: "var(--primary)" }} />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>Industry-Recognized Certificates</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  All our certificates are nationally recognized and valued by employers.
                </p>
              </div>
              <div className="text-center fade-up fade-up-delay-1">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--accent-light)" }}>
                  <FaLaptopCode size={28} style={{ color: "var(--primary)" }} />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>Hands-On Learning</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Learn by doing with real-world projects and practical assignments.
                </p>
              </div>
              <div className="text-center fade-up fade-up-delay-2">
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4" style={{ background: "var(--accent-light)" }}>
                  <FaChartLine size={28} style={{ color: "var(--primary)" }} />
                </div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>Career Support</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Job placement assistance, resume workshops, and interview preparation.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-[80px] px-[5%]" style={{ background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)" }}>
          <div className="max-w-[800px] mx-auto text-center">
            <div className="fade-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Not Sure Which Program Fits You?
              </h2>
              <p className="text-white/80 text-base mb-8">
                Our admissions team is here to help you choose the right program based on your goals and experience level.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all hover:-translate-y-1"
                  style={{ background: "white", color: "var(--primary)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent)"; e.currentTarget.style.color = "var(--primary)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "var(--primary)"; }}
                >
                  Talk to an Advisor <FaArrowRight size={14} />
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all hover:-translate-y-1"
                  style={{ border: "2px solid white", color: "white" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "white"; e.currentTarget.style.color = "var(--primary)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "white"; }}
                >
                  Request Info
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Course Details Modal */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.8)", backdropFilter: "blur(4px)" }} onClick={closeDetails}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()} style={{ boxShadow: "var(--shadow-xl)" }}>
            <div className="sticky top-0 bg-white border-b p-4 flex items-center justify-between" style={{ borderColor: "var(--border)" }}>
              <h2 className="text-xl font-bold" style={{ color: "var(--primary)" }}>Course Details</h2>
              <button onClick={closeDetails} className="w-8 h-8 rounded-full flex items-center justify-center transition-colors" style={{ background: "var(--bg-alt)", color: "var(--text-muted)" }}>
                <FaTimes />
              </button>
            </div>
            <div className="p-6">
              <div className={`h-32 flex items-center justify-center rounded-xl mb-6 ${selectedCourse.bannerClass}`}>
                {(() => { const Icon = selectedCourse.bannerIcon; return <Icon size={64} strokeWidth={1} style={{ color: "white", opacity: 0.9 }} />; })()}
              </div>

              <h3 className="text-2xl font-bold mb-2" style={{ color: "var(--primary)" }}>{selectedCourse.title}</h3>
              <div className="flex items-center gap-4 mb-4">
                <span className={`${selectedCourse.tagClass} text-xs font-bold uppercase px-2 py-1 rounded-full`}>{selectedCourse.tagLabel}</span>
                <div className="flex items-center gap-1 text-sm" style={{ color: "var(--text-muted)" }}>
                  <FaClock size={14} />
                  <span>{selectedCourse.duration}</span>
                </div>
                <div className="font-bold text-lg" style={{ color: "var(--primary)" }}>{selectedCourse.price}</div>
              </div>

              <p className="text-base mb-6 leading-relaxed" style={{ color: "var(--text-muted)" }}>{selectedCourse.desc}</p>

              {selectedCourse.modules.length > 0 && (
                <div className="mb-6">
                  <h4 className="font-semibold mb-3" style={{ color: "var(--primary)" }}>What You'll Learn:</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedCourse.modules.map((module, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                        <FaCheckCircle size={14} style={{ color: "var(--accent)" }} />
                        <span>{module}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => { setEnrollCourse(selectedCourse); closeDetails(); }}
                  className="flex-1 py-3 rounded-xl font-semibold transition-all"
                  style={{ background: "var(--primary)", color: "var(--accent)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; }}
                >
                  Enroll Now
                </button>
                <button
                  onClick={closeDetails}
                  className="flex-1 py-3 rounded-xl font-semibold transition-all"
                  style={{ border: "1px solid var(--border)", color: "var(--primary)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent-light)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Enrollment Modal */}
      {enrollCourse && <EnrollModal course={enrollCourse} onClose={() => setEnrollCourse(null)} />}
    </>
  );
}
