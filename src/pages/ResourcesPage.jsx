import { useState } from "react";
import { useFadeUp } from "../hooks/useFadeUp.js";
import { useResources, useResourceCategories } from "../hooks/useResources.js";
import {
  FaFilePdf,
  FaFileWord,
  FaFileExcel,
  FaFilePowerpoint,
  FaFileImage,
  FaFileAlt,
  FaVideo,
  FaDownload,
  FaCopy,
  FaCheck,
  FaSearch,
  FaFilter,
  FaFolder,
  FaUser,
  FaEye,
  FaCalendar,
  FaStar,
  FaStarHalfAlt,
  FaRegStar
} from 'react-icons/fa';



// ── Helpers ───────────────────────────────────────────────────────────────────
const getFileIcon = (type) => ({
  pdf: FaFilePdf, word: FaFileWord, excel: FaFileExcel,
  powerpoint: FaFilePowerpoint, image: FaFileImage, video: FaVideo,
}[type] || FaFileAlt);

// Map API resource shape to what the UI expects
function transformResource(r) {
  return {
    id:          r.id,
    title:       r.title || '',
    description: r.description || r.excerpt || '',
    category:    r.category_slug || r.category || '',
    course:      r.course_slug   || r.course   || '',
    type:        r.file_type     || r.type     || 'pdf',
    fileName:    r.file_name     || r.fileName || '',
    fileSize:    r.file_size     || r.fileSize || '',
    fileUrl:     r.file          || r.file_url || r.fileUrl || '',
    author:      typeof r.author === 'string' ? r.author : (r.author?.name || ''),
    date:        r.published_at  || r.date     || '',
    downloads:   r.downloads     || r.download_count || 0,
    rating:      r.rating        || r.average_rating || 0,
    tags:        Array.isArray(r.tags) ? r.tags : [],
    thumbnail:   r.thumbnail     || '',
    slug:        r.slug          || '',
  };
}

export default function ResourcesPage() {
  const [searchTerm,       setSearchTerm]       = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCourse,   setSelectedCourse]   = useState("all");
  const [copiedId,         setCopiedId]         = useState(null);
  const [recentDownloads,  setRecentDownloads]  = useState([]);
  const [userRating,       setUserRating]       = useState({});

  useFadeUp();

  // ── API data ───────────────────────────────────────────────
  const { data: resourcesData } = useResources({ ordering: '-created_at' });
  const { data: categoriesData } = useResourceCategories();

  const rawResources   = resourcesData
    ? (Array.isArray(resourcesData)   ? resourcesData   : resourcesData.results   || [])
    : null;
  const rawCategories  = categoriesData
    ? (Array.isArray(categoriesData)  ? categoriesData  : categoriesData.results  || [])
    : null;

  const resources = rawResources ? rawResources.map(transformResource) : [];

  const categories = rawCategories
    ? [
        { id: "all", name: "All Resources", icon: FaFolder, count: resources.length },
        ...rawCategories.map((c) => ({
          id:    c.slug || c.id,
          name:  c.name,
          icon:  FaFileAlt,
          count: resources.filter((r) => r.category === (c.slug || c.id)).length,
        })),
      ]
    : [{ id: "all", name: "All Resources", icon: FaFolder, count: resources.length }];

  const courses = [{ id: "all", name: "All Courses" }];

  // ── Filter / search ────────────────────────────────────────
  const filteredResources = resources.filter((resource) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      resource.title.toLowerCase().includes(term) ||
      resource.description.toLowerCase().includes(term) ||
      resource.tags.some((t) => t.toLowerCase().includes(term));
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory;
    const matchesCourse   = selectedCourse   === "all" || resource.course   === selectedCourse;
    return matchesSearch && matchesCategory && matchesCourse;
  });

  // ── Handlers ───────────────────────────────────────────────
  const copyShareLink = async (resourceId) => {
    try {
      await navigator.clipboard.writeText(`${window.location.origin}/resources/${resourceId}`);
      setCopiedId(resourceId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch { /* ignore */ }
  };

  const handleDownload = (resource) => {
    setRecentDownloads((prev) => [resource, ...prev].slice(0, 5));
    if (!resource.fileUrl) return;
    const a = document.createElement('a');
    a.href = resource.fileUrl;
    a.download = resource.fileName || resource.title || 'download';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleRating = (resourceId, rating) => {
    setUserRating((prev) => ({ ...prev, [resourceId]: rating }));
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    if (isNaN(Date.parse(dateString))) return dateString;
    return new Date(dateString).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const renderStars = (rating, resourceId, interactive = false) => {
    const fullStars    = Math.floor(rating);
    const hasHalfStar  = rating % 1 !== 0;
    const currentRating = userRating[resourceId] || rating;
    if (interactive) {
      return (
        <div className="flex gap-1">
          {[1,2,3,4,5].map((star) => (
            <button key={star} onClick={() => handleRating(resourceId, star)} className="transition-transform hover:scale-110">
              {star <= currentRating
                ? <FaStar    size={14} style={{ color: "#fbbf24" }} />
                : <FaRegStar size={14} style={{ color: "#d1d5db" }} />}
            </button>
          ))}
        </div>
      );
    }
    return (
      <div className="flex items-center gap-1">
        <div className="flex">
          {[...Array(5)].map((_, i) =>
            i < fullStars         ? <FaStar        key={i} size={12} style={{ color: "#fbbf24" }} /> :
            i === fullStars && hasHalfStar ? <FaStarHalfAlt key={i} size={12} style={{ color: "#fbbf24" }} /> :
                                   <FaRegStar     key={i} size={12} style={{ color: "#d1d5db" }} />
          )}
        </div>
        <span className="text-xs" style={{ color: "var(--text-muted)" }}>({rating})</span>
      </div>
    );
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
                <FaDownload size={14} className="text-white/90" />
                <span className="text-white/90 text-[11px] font-semibold uppercase tracking-wider">Learning Resources</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Access Your<br />
                <span className="text-[#94BDD1]">Learning Materials</span>
              </h1>
              <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
                Download lecture notes, assignments, past exams, and other resources to support your learning journey.
              </p>
            </div>
          </div>
        </section>

        {/* Quick Stats */}
        <section className="py-[40px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center fade-up">
                <div className="text-2xl font-bold" style={{ color: "var(--primary)" }}>{resources.length}+</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>Resources Available</div>
              </div>
              <div className="text-center fade-up fade-up-delay-1">
                <div className="text-2xl font-bold" style={{ color: "var(--primary)" }}>{categories.length - 1}</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>Categories</div>
              </div>
              <div className="text-center fade-up fade-up-delay-2">
                <div className="text-2xl font-bold" style={{ color: "var(--primary)" }}>2,500+</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>Total Downloads</div>
              </div>
              <div className="text-center fade-up fade-up-delay-3">
                <div className="text-2xl font-bold" style={{ color: "var(--primary)" }}>100%</div>
                <div className="text-xs" style={{ color: "var(--text-muted)" }}>Free Access</div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-[1400px] mx-auto px-[5%] py-[60px]">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                {/* Search */}
                <div className="fade-up">
                  <div className="relative">
                    <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2" size={16} style={{ color: "var(--text-muted)" }} />
                    <input
                      type="text"
                      placeholder="Search resources..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 rounded-xl outline-none transition-all"
                      style={{ border: "1px solid var(--border)", background: "var(--white)", color: "var(--text)" }}
                      onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                      onBlur={(e)  => e.target.style.borderColor = "var(--border)"}
                    />
                  </div>
                </div>

                {/* Categories */}
                <div className="fade-up fade-up-delay-1">
                  <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--primary)" }}>
                    <FaFilter size={14} /> Categories
                  </h3>
                  <div className="space-y-2">
                    {categories.map((category) => {
                      const Icon = category.icon || FaFileAlt;
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm"
                          style={{
                            background: selectedCategory === category.id ? "var(--accent-light)" : "transparent",
                            color:      selectedCategory === category.id ? "var(--primary)"      : "var(--text-muted)",
                            border:     selectedCategory === category.id ? "1px solid var(--accent)" : "none",
                          }}
                        >
                          <div className="flex items-center gap-2">
                            <Icon size={14} />
                            <span>{category.name}</span>
                          </div>
                          <span className="text-xs">{category.count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Courses Filter */}
                <div className="fade-up fade-up-delay-2">
                  <h3 className="font-semibold mb-3" style={{ color: "var(--primary)" }}>Courses</h3>
                  <select
                    value={selectedCourse}
                    onChange={(e) => setSelectedCourse(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg outline-none transition-all text-sm"
                    style={{ border: "1px solid var(--border)", background: "var(--white)", color: "var(--text)" }}
                  >
                    {courses.map((course) => (
                      <option key={course.id} value={course.id}>{course.name}</option>
                    ))}
                  </select>
                </div>

                {/* Recent Downloads */}
                {recentDownloads.length > 0 && (
                  <div className="fade-up fade-up-delay-3">
                    <h3 className="font-semibold mb-3 flex items-center gap-2" style={{ color: "var(--primary)" }}>
                      <FaDownload size={14} /> Recent Downloads
                    </h3>
                    <div className="space-y-2">
                      {recentDownloads.map((resource, idx) => (
                        <div key={idx} className="text-xs p-2 rounded-lg" style={{ background: "var(--bg-alt)" }}>
                          <div className="font-medium" style={{ color: "var(--primary)" }}>{resource.title}</div>
                          <div className="text-[10px]" style={{ color: "var(--text-muted)" }}>Downloaded just now</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
              <div className="mb-6 fade-up">
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Found <strong>{filteredResources.length}</strong> resources
                </p>
              </div>

              {filteredResources.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredResources.map((resource, index) => {
                    const FileIcon    = getFileIcon(resource.type);
                    const category    = categories.find((c) => c.id === resource.category);
                    const CategoryIcon = category?.icon || FaFileAlt;
                    return (
                      <div
                        key={resource.id}
                        className={`fade-up fade-up-delay-${(index % 4) + 1} group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer`}
                        style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                      >
                        {/* Header */}
                        <div className="relative p-4" style={{ background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)" }}>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                                <FileIcon size={24} color="white" />
                              </div>
                              <div>
                                <div className="flex items-center gap-2">
                                  <CategoryIcon size={10} style={{ color: "var(--accent)" }} />
                                  <span className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: "var(--accent)" }}>
                                    {category?.name}
                                  </span>
                                </div>
                                <h3 className="text-white font-semibold text-sm mt-1 line-clamp-2">{resource.title}</h3>
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-xs font-bold text-white">{resource.fileSize}</div>
                              <div className="text-[10px] text-white/70">{resource.type.toUpperCase()}</div>
                            </div>
                          </div>
                        </div>

                        {/* Body */}
                        <div className="p-4">
                          <p className="text-sm mb-3 line-clamp-2" style={{ color: "var(--text-muted)" }}>{resource.description}</p>

                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {resource.tags.slice(0, 3).map((tag, idx) => (
                              <span key={idx} className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                                #{tag}
                              </span>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-3 mb-3 text-xs" style={{ color: "var(--text-muted)" }}>
                            <div className="flex items-center gap-1"><FaUser size={10} /><span>{resource.author}</span></div>
                            <div className="flex items-center gap-1"><FaCalendar size={10} /><span>{formatDate(resource.date)}</span></div>
                            <div className="flex items-center gap-1"><FaEye size={10} /><span>{resource.downloads} downloads</span></div>
                          </div>

                          {resource.rating > 0 && (
                            <div className="mb-3">{renderStars(resource.rating, resource.id)}</div>
                          )}

                          <div className="flex gap-2 pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                            <button
                              onClick={() => handleDownload(resource)}
                              className="flex-1 py-2 rounded-lg text-sm font-semibold transition-all flex items-center justify-center gap-2"
                              style={{ background: "var(--primary)", color: "var(--accent)" }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; }}
                            >
                              <FaDownload size={12} /> Download
                            </button>
                            <button
                              onClick={() => copyShareLink(resource.id)}
                              className="px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2"
                              style={{ border: "1px solid var(--border)", color: "var(--primary)" }}
                              onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent-light)"; }}
                              onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                            >
                              {copiedId === resource.id ? <FaCheck size={12} /> : <FaCopy size={12} />}
                              {copiedId === resource.id ? "Copied!" : "Share"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 fade-up">
                  <div className="text-6xl mb-4">📚</div>
                  <h3 className="text-xl font-bold mb-2" style={{ color: "var(--primary)" }}>No resources found</h3>
                  <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
                    Try adjusting your search or filter criteria.
                  </p>
                  <button
                    onClick={() => { setSearchTerm(""); setSelectedCategory("all"); setSelectedCourse("all"); }}
                    className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                    style={{ background: "var(--primary)", color: "var(--accent)" }}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        .line-clamp-1 { display:-webkit-box; -webkit-line-clamp:1; -webkit-box-orient:vertical; overflow:hidden; }
        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        .fade-up { animation:fadeUp 0.6s ease-out forwards; opacity:0; }
        .fade-up-delay-1{animation-delay:.1s} .fade-up-delay-2{animation-delay:.2s}
        .fade-up-delay-3{animation-delay:.3s} .fade-up-delay-4{animation-delay:.4s}
      `}</style>
    </>
  );
}
