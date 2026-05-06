import { useState, useEffect } from "react";
import { Nav } from "../components/common/Nav.jsx";
import { useFadeUp } from "../hooks/useFadeUp.js";
import { 
  FaFilePdf, 
  FaFileWord, 
  FaFileExcel, 
  FaFilePowerpoint,
  FaFileImage,
  FaFileAlt,
  FaVideo,
  FaDownload,
  FaShare,
  FaCopy,
  FaCheck,
  FaSearch,
  FaFilter,
  FaFolder,
  FaClock,
  FaUser,
  FaEye,
  FaCalendar,
  FaTags,
  FaLink,
  FaStar,
  FaStarHalfAlt,
  FaRegStar,
  FaArrowRight,
  FaTimes,
  FaExternalLinkAlt,
  FaUpload
} from 'react-icons/fa';

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [copiedId, setCopiedId] = useState(null);
  const [selectedResource, setSelectedResource] = useState(null);
  const [recentDownloads, setRecentDownloads] = useState([]);
  const [userRating, setUserRating] = useState({});

  useFadeUp();

  // Categories
  const categories = [
    { id: "all", name: "All Resources", icon: FaFolder, count: 0 },
    { id: "lecture_notes", name: "Lecture Notes", icon: FaFileAlt, count: 0 },
    { id: "assignments", name: "Assignments", icon: FaFileWord, count: 0 },
    { id: "exams", name: "Past Exams", icon: FaFilePdf, count: 0 },
    { id: "slides", name: "Presentation Slides", icon: FaFilePowerpoint, count: 0 },
    { id: "tutorials", name: "Video Tutorials", icon: FaVideo, count: 0 },
    { id: "ebooks", name: "E-Books", icon: FaFilePdf, count: 0 },
    { id: "software", name: "Software Tools", icon: FaFileImage, count: 0 }
  ];

  // Courses
  const courses = [
    { id: "all", name: "All Courses" },
    { id: "computer_literacy", name: "Certificate in Computer Literacy" },
    { id: "it_business", name: "Diploma in IT & Business Computing" },
    { id: "advanced_it", name: "Advanced Diploma in IT" },
    { id: "web_dev", name: "Web Development Bootcamp" },
    { id: "python", name: "Python Programming Essentials" },
    { id: "graphic_design", name: "Professional Graphic Design" },
    { id: "english", name: "English Language Course" },
    { id: "cybersecurity", name: "Cybersecurity Awareness" }
  ];

  // Resources Data
  const resources = [
    // Computer Literacy
    {
      id: 1,
      title: "Introduction to Computers - Lecture 1",
      description: "Comprehensive notes covering computer hardware, software, and basic operations.",
      category: "lecture_notes",
      course: "computer_literacy",
      type: "pdf",
      fileName: "intro_to_computers.pdf",
      fileSize: "2.4 MB",
      fileUrl: "#",
      author: "Mr. Alpha Bah",
      date: "2025-01-15",
      downloads: 245,
      rating: 4.5,
      tags: ["Hardware", "Software", "Basics"],
      thumbnail: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=100&q=80"
    },
    {
      id: 2,
      title: "Windows OS Fundamentals",
      description: "Learn how to navigate Windows operating system, file management, and system settings.",
      category: "lecture_notes",
      course: "computer_literacy",
      type: "pdf",
      fileName: "windows_fundamentals.pdf",
      fileSize: "3.1 MB",
      fileUrl: "#",
      author: "Mr. Alpha Bah",
      date: "2025-01-20",
      downloads: 189,
      rating: 4.0,
      tags: ["Windows", "OS", "File Management"]
    },
    {
      id: 3,
      title: "MS Word Complete Tutorial",
      description: "Step-by-step guide to mastering Microsoft Word for professional document creation.",
      category: "tutorials",
      course: "computer_literacy",
      type: "video",
      fileName: "ms_word_tutorial.mp4",
      fileSize: "45 MB",
      fileUrl: "#",
      author: "Ms. Manga",
      date: "2025-01-25",
      downloads: 312,
      rating: 4.8,
      tags: ["MS Word", "Documentation", "Productivity"]
    },
    {
      id: 4,
      title: "Excel Formulas & Functions",
      description: "Practical exercises for learning Excel formulas, functions, and data analysis.",
      category: "assignments",
      course: "computer_literacy",
      type: "excel",
      fileName: "excel_practice.xlsx",
      fileSize: "1.2 MB",
      fileUrl: "#",
      author: "Ms. Manga",
      date: "2025-01-28",
      downloads: 167,
      rating: 4.2,
      tags: ["Excel", "Formulas", "Data Analysis"]
    },

    // Web Development
    {
      id: 5,
      title: "HTML5 & CSS3 Complete Guide",
      description: "Comprehensive guide to building modern websites with HTML5 and CSS3.",
      category: "ebooks",
      course: "web_dev",
      type: "pdf",
      fileName: "html_css_guide.pdf",
      fileSize: "5.7 MB",
      fileUrl: "#",
      author: "Mr. Alieu Camara",
      date: "2025-02-01",
      downloads: 456,
      rating: 4.9,
      tags: ["HTML", "CSS", "Web Design"]
    },
    {
      id: 6,
      title: "JavaScript Fundamentals",
      description: "Learn JavaScript from scratch with practical examples and exercises.",
      category: "lecture_notes",
      course: "web_dev",
      type: "pdf",
      fileName: "javascript_fundamentals.pdf",
      fileSize: "3.8 MB",
      fileUrl: "#",
      author: "Mr. Alieu Camara",
      date: "2025-02-05",
      downloads: 389,
      rating: 4.7,
      tags: ["JavaScript", "Programming", "Web Dev"]
    },
    {
      id: 7,
      title: "React.js Workshop Materials",
      description: "Complete React.js workshop materials including code examples and projects.",
      category: "slides",
      course: "web_dev",
      type: "powerpoint",
      fileName: "react_workshop.pptx",
      fileSize: "8.2 MB",
      fileUrl: "#",
      author: "Mr. Alieu Camara",
      date: "2025-02-10",
      downloads: 278,
      rating: 4.6,
      tags: ["React", "Frontend", "JavaScript"]
    },
    {
      id: 8,
      title: "Build a Portfolio Website",
      description: "Video tutorial showing how to build a professional portfolio website from scratch.",
      category: "tutorials",
      course: "web_dev",
      type: "video",
      fileName: "portfolio_tutorial.mp4",
      fileSize: "120 MB",
      fileUrl: "#",
      author: "Mr. Alieu Camara",
      date: "2025-02-15",
      downloads: 234,
      rating: 4.8,
      tags: ["Portfolio", "HTML/CSS", "Projects"]
    },

    // Python Programming
    {
      id: 9,
      title: "Python Programming Exercises",
      description: "100+ Python programming exercises for beginners to advanced level.",
      category: "assignments",
      course: "python",
      type: "pdf",
      fileName: "python_exercises.pdf",
      fileSize: "2.1 MB",
      fileUrl: "#",
      author: "Mr. Alpha Bah",
      date: "2025-02-20",
      downloads: 201,
      rating: 4.4,
      tags: ["Python", "Exercises", "Programming"]
    },
    {
      id: 10,
      title: "Mid-Term Examination - Python",
      description: "Past mid-term examination paper with answers.",
      category: "exams",
      course: "python",
      type: "pdf",
      fileName: "python_midterm.pdf",
      fileSize: "1.5 MB",
      fileUrl: "#",
      author: "Mr. Alpha Bah",
      date: "2025-02-25",
      downloads: 156,
      rating: 4.0,
      tags: ["Exam", "Python", "Assessment"]
    },
    {
      id: 11,
      title: "Data Analysis with Pandas",
      description: "Learn data manipulation and analysis using Python Pandas library.",
      category: "lecture_notes",
      course: "python",
      type: "pdf",
      fileName: "pandas_analysis.pdf",
      fileSize: "4.2 MB",
      fileUrl: "#",
      author: "Mr. Alpha Bah",
      date: "2025-03-01",
      downloads: 178,
      rating: 4.5,
      tags: ["Pandas", "Data Analysis", "Python"]
    },

    // Graphic Design
    {
      id: 12,
      title: "Photoshop CC 2025 Guide",
      description: "Complete guide to Adobe Photoshop CC with practical design projects.",
      category: "ebooks",
      course: "graphic_design",
      type: "pdf",
      fileName: "photoshop_guide.pdf",
      fileSize: "12.5 MB",
      fileUrl: "#",
      author: "Mr. Amadou Manneh",
      date: "2025-03-05",
      downloads: 312,
      rating: 4.7,
      tags: ["Photoshop", "Design", "Adobe"]
    },
    {
      id: 13,
      title: "Logo Design Project",
      description: "Design a professional logo for a fictional company. Includes brief and resources.",
      category: "assignments",
      course: "graphic_design",
      type: "pdf",
      fileName: "logo_design_project.pdf",
      fileSize: "3.4 MB",
      fileUrl: "#",
      author: "Mr. Amadou Manneh",
      date: "2025-03-10",
      downloads: 145,
      rating: 4.3,
      tags: ["Logo", "Branding", "Design"]
    },
    {
      id: 14,
      title: "Color Theory Presentation",
      description: "Understanding color psychology and combinations for effective design.",
      category: "slides",
      course: "graphic_design",
      type: "powerpoint",
      fileName: "color_theory.pptx",
      fileSize: "6.8 MB",
      fileUrl: "#",
      author: "Mr. Amadou Manneh",
      date: "2025-03-12",
      downloads: 189,
      rating: 4.6,
      tags: ["Color Theory", "Design", "Typography"]
    },

    // Cybersecurity
    {
      id: 15,
      title: "Network Security Basics",
      description: "Introduction to network security concepts, threats, and protection measures.",
      category: "lecture_notes",
      course: "cybersecurity",
      type: "pdf",
      fileName: "network_security.pdf",
      fileSize: "3.9 MB",
      fileUrl: "#",
      author: "Mr. Omar Ceesay",
      date: "2025-03-15",
      downloads: 234,
      rating: 4.8,
      tags: ["Network", "Security", "Firewall"]
    },
    {
      id: 16,
      title: "Cybersecurity Awareness Video",
      description: "Learn about common cyber threats and how to protect yourself online.",
      category: "tutorials",
      course: "cybersecurity",
      type: "video",
      fileName: "security_awareness.mp4",
      fileSize: "85 MB",
      fileUrl: "#",
      author: "Mr. Omar Ceesay",
      date: "2025-03-18",
      downloads: 267,
      rating: 4.9,
      tags: ["Awareness", "Phishing", "Safety"]
    },
    {
      id: 17,
      title: "Final Exam - Cybersecurity",
      description: "Comprehensive final examination covering all course topics.",
      category: "exams",
      course: "cybersecurity",
      type: "pdf",
      fileName: "cybersecurity_final.pdf",
      fileSize: "2.8 MB",
      fileUrl: "#",
      author: "Mr. Omar Ceesay",
      date: "2025-03-20",
      downloads: 167,
      rating: 4.4,
      tags: ["Exam", "Security", "Assessment"]
    },

    // IT Business
    {
      id: 18,
      title: "Database Management Systems",
      description: "Complete guide to SQL and database design principles.",
      category: "lecture_notes",
      course: "it_business",
      type: "pdf",
      fileName: "database_systems.pdf",
      fileSize: "4.5 MB",
      fileUrl: "#",
      author: "Mr. Momodou Darboe",
      date: "2025-03-22",
      downloads: 198,
      rating: 4.5,
      tags: ["SQL", "Databases", "Design"]
    },
    {
      id: 19,
      title: "Business Communication Skills",
      description: "Learn effective business writing, presentation, and communication strategies.",
      category: "lecture_notes",
      course: "it_business",
      type: "pdf",
      fileName: "business_comm.pdf",
      fileSize: "2.9 MB",
      fileUrl: "#",
      author: "Mr. Momodou Darboe",
      date: "2025-03-25",
      downloads: 145,
      rating: 4.3,
      tags: ["Communication", "Business", "Writing"]
    },

    // English
    {
      id: 20,
      title: "English Grammar Handbook",
      description: "Complete guide to English grammar, punctuation, and writing style.",
      category: "ebooks",
      course: "english",
      type: "pdf",
      fileName: "english_grammar.pdf",
      fileSize: "3.2 MB",
      fileUrl: "#",
      author: "Ms. Fatou Jallow",
      date: "2025-03-28",
      downloads: 234,
      rating: 4.6,
      tags: ["Grammar", "Writing", "English"]
    },
    {
      id: 21,
      title: "Business Writing Workshop",
      description: "Learn to write professional emails, reports, and business documents.",
      category: "slides",
      course: "english",
      type: "powerpoint",
      fileName: "business_writing.pptx",
      fileSize: "5.1 MB",
      fileUrl: "#",
      author: "Ms. Fatou Jallow",
      date: "2025-03-30",
      downloads: 156,
      rating: 4.4,
      tags: ["Business", "Writing", "Professional"]
    }
  ];

  // Get file icon based on type
  const getFileIcon = (type) => {
    const icons = {
      pdf: FaFilePdf,
      word: FaFileWord,
      excel: FaFileExcel,
      powerpoint: FaFilePowerpoint,
      image: FaFileImage,
      video: FaVideo,
      default: FaFileAlt
    };
    return icons[type] || icons.default;
  };

  // Get file color
  const getFileColor = (type) => {
    const colors = {
      pdf: "#ef4444",
      word: "#3b82f6",
      excel: "#10b981",
      powerpoint: "#f59e0b",
      video: "#8b5cf6",
      default: "#6b7280"
    };
    return colors[type] || colors.default;
  };

  // Copy share link
  const copyShareLink = async (resourceId) => {
    const shareUrl = `${window.location.origin}/resources/${resourceId}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(resourceId);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy: ", err);
    }
  };

  // Handle download
  const handleDownload = (resource) => {
    setRecentDownloads(prev => [resource, ...prev].slice(0, 5));
    // Simulate download
    window.open(resource.fileUrl, '_blank');
  };

  // Handle rating
  const handleRating = (resourceId, rating) => {
    setUserRating(prev => ({ ...prev, [resourceId]: rating }));
  };

  // Filter resources
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || resource.category === selectedCategory;
    const matchesCourse = selectedCourse === "all" || resource.course === selectedCourse;
    return matchesSearch && matchesCategory && matchesCourse;
  });

  // Update category counts
  categories.forEach(category => {
    if (category.id !== "all") {
      category.count = resources.filter(r => r.category === category.id).length;
    } else {
      category.count = resources.length;
    }
  });

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Render stars
  const renderStars = (rating, resourceId, interactive = false) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const currentRating = userRating[resourceId] || rating;
    
    if (interactive) {
      return (
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleRating(resourceId, star)}
              className="transition-transform hover:scale-110"
            >
              {star <= currentRating ? (
                <FaStar size={14} style={{ color: "#fbbf24" }} />
              ) : (
                <FaRegStar size={14} style={{ color: "#d1d5db" }} />
              )}
            </button>
          ))}
        </div>
      );
    }
    
    return (
      <div className="flex items-center gap-1">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            i < fullStars ? (
              <FaStar key={i} size={12} style={{ color: "#fbbf24" }} />
            ) : i === fullStars && hasHalfStar ? (
              <FaStarHalfAlt key={i} size={12} style={{ color: "#fbbf24" }} />
            ) : (
              <FaRegStar key={i} size={12} style={{ color: "#d1d5db" }} />
            )
          ))}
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
            {/* Sidebar - Filters */}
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
                      onBlur={(e) => e.target.style.borderColor = "var(--border)"}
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
                      const Icon = category.icon;
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.id)}
                          className="w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all text-sm"
                          style={{
                            background: selectedCategory === category.id ? "var(--accent-light)" : "transparent",
                            color: selectedCategory === category.id ? "var(--primary)" : "var(--text-muted)",
                            border: selectedCategory === category.id ? "1px solid var(--accent)" : "none"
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
                    {courses.map(course => (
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

            {/* Main Content - Resources Grid */}
            <div className="flex-1">
              {/* Results Info */}
              <div className="mb-6 fade-up">
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Found <strong>{filteredResources.length}</strong> resources
                </p>
              </div>

              {/* Resources Grid */}
              {filteredResources.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-6">
                  {filteredResources.map((resource, index) => {
                    const FileIcon = getFileIcon(resource.type);
                    const fileColor = getFileColor(resource.type);
                    const category = categories.find(c => c.id === resource.category);
                    const CategoryIcon = category?.icon || FaFileAlt;
                    
                    return (
                      <div
                        key={resource.id}
                        className={`fade-up fade-up-delay-${(index % 4) + 1} group rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-2 cursor-pointer`}
                        style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                      >
                        {/* Resource Header */}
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

                        {/* Resource Body */}
                        <div className="p-4">
                          <p className="text-sm mb-3 line-clamp-2" style={{ color: "var(--text-muted)" }}>{resource.description}</p>
                          
                          {/* Tags */}
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {resource.tags.slice(0, 3).map((tag, idx) => (
                              <span key={idx} className="text-[9px] px-2 py-0.5 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                                #{tag}
                              </span>
                            ))}
                          </div>

                          {/* Meta Info */}
                          <div className="flex flex-wrap gap-3 mb-3 text-xs" style={{ color: "var(--text-muted)" }}>
                            <div className="flex items-center gap-1">
                              <FaUser size={10} />
                              <span>{resource.author}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <FaCalendar size={10} />
                              <span>{formatDate(resource.date)}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <FaEye size={10} />
                              <span>{resource.downloads} downloads</span>
                            </div>
                          </div>

                          {/* Rating */}
                          <div className="mb-3">
                            {renderStars(resource.rating, resource.id)}
                          </div>

                          {/* Actions */}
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
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedCategory("all");
                      setSelectedCourse("all");
                    }}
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
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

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
      `}</style>
    </>
  );
}