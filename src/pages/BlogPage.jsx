import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaSearch, 
  FaTag, 
  FaCalendar, 
  FaUser, 
  FaClock, 
  FaEye, 
  FaHeart, 
  FaComment,
  FaShare,
  FaArrowRight,
  FaFilter,
  FaTimes,
  FaBookmark,
  FaRegBookmark,
  FaTwitter,
  FaFacebook,
  FaLinkedin,
  FaWhatsapp,
  FaCopy,
  FaCheck,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import { useFadeUp } from '../hooks/useFadeUp';

export default function BlogPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedPost, setSelectedPost] = useState(null);
  const [bookmarkedPosts, setBookmarkedPosts] = useState([]);
  const [copiedShare, setCopiedShare] = useState(false);
  const postsPerPage = 6;

  useFadeUp();

  // Categories
  const categories = [
    { id: "all", name: "All Posts", count: 0 },
    { id: "career", name: "Career Tips", count: 0 },
    { id: "web-dev", name: "Web Development", count: 0 },
    { id: "design", name: "Design", count: 0 },
    { id: "tech-news", name: "Tech News", count: 0 },
    { id: "student-life", name: "Student Life", count: 0 },
    { id: "success-stories", name: "Success Stories", count: 0 },
    { id: "industry", name: "Industry Insights", count: 0 }
  ];

  // Tags
  const allTags = [
    "Programming", "JavaScript", "React", "Python", "Web Design", "UI/UX",
    "Career Growth", "Job Search", "Interview Tips", "Student Success",
    "Tech Trends", "AI", "Cybersecurity", "Remote Work"
  ];

  // Blog Posts Data
  const blogPosts = [
    {
      id: 1,
      title: "5 Essential Tech Skills Employers Are Looking for in 2025",
      excerpt: "The job market is evolving fast. Here are the most in-demand digital skills that will give you a competitive edge this year and beyond.",
      content: `
        <p>The technology landscape is changing faster than ever. As we move through 2025, employers are seeking candidates who possess a specific set of technical and soft skills that drive innovation and productivity.</p>
        
        <h2>1. Artificial Intelligence and Machine Learning</h2>
        <p>AI isn't just a buzzword anymore—it's becoming essential across industries. Understanding how to work with AI tools, prompt engineering, and basic ML concepts gives you a significant advantage.</p>
        
        <h2>2. Cloud Computing</h2>
        <p>With businesses migrating to the cloud, skills in AWS, Azure, and Google Cloud are highly sought after. Understanding cloud architecture and deployment is crucial.</p>
        
        <h2>3. Cybersecurity Fundamentals</h2>
        <p>As cyber threats increase, every tech professional needs basic security knowledge. Companies value employees who understand security best practices.</p>
        
        <h2>4. Data Analysis and Visualization</h2>
        <p>Data-driven decision making is standard. Skills in SQL, Python, and tools like Tableau help you stand out.</p>
        
        <h2>5. Soft Skills: Communication and Adaptability</h2>
        <p>Technical skills alone aren't enough. Employers want team players who can communicate effectively and adapt to new challenges.</p>
      `,
      category: "career",
      tags: ["Career Growth", "Job Search", "Tech Trends"],
      author: "Kebba Marong",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      authorRole: "Career Advisor",
      date: "2025-04-28",
      readTime: "5 min read",
      views: 1245,
      likes: 89,
      comments: 23,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
      featured: true
    },
    {
      id: 2,
      title: "Why Every Business Needs a Mobile-Friendly Website in 2025",
      excerpt: "Mobile internet usage now accounts for over 60% of all web traffic. Here's why responsive design is no longer optional for any business.",
      content: `
        <p>Mobile devices have become the primary way people access the internet. In 2025, having a mobile-friendly website isn't just nice to have—it's essential for business survival.</p>
        
        <h2>Mobile Traffic Dominates</h2>
        <p>Over 60% of all web traffic now comes from mobile devices. If your website isn't optimized for mobile, you're losing potential customers.</p>
        
        <h2>Google's Mobile-First Indexing</h2>
        <p>Google primarily uses the mobile version of your site for indexing and ranking. Poor mobile experience means poor search rankings.</p>
        
        <h2>User Experience Matters</h2>
        <p>Mobile users expect fast loading times, easy navigation, and touch-friendly interfaces. A poor mobile experience drives customers to competitors.</p>
        
        <h2>Higher Conversion Rates</h2>
        <p>Mobile-optimized sites see higher conversion rates. Users are more likely to make purchases or fill out forms when the experience is seamless.</p>
        
        <h2>Competitive Advantage</h2>
        <p>Many businesses still neglect mobile optimization. A great mobile experience sets you apart from competitors.</p>
      `,
      category: "web-dev",
      tags: ["Web Design", "Responsive Design", "JavaScript"],
      author: "Lamin Fatty",
      authorAvatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80",
      authorRole: "Web Developer",
      date: "2025-04-14",
      readTime: "4 min read",
      views: 892,
      likes: 56,
      comments: 12,
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
      featured: false
    },
    {
      id: 3,
      title: "Interlink Celebrates Record 300 Graduates at Annual Ceremony",
      excerpt: "This year's graduation ceremony was our biggest yet, with 300 students receiving their certificates and diplomas across all programs.",
      content: `
        <p>Interlink Global College hosted its largest graduation ceremony to date, celebrating 300 graduates across certificate, diploma, and advanced diploma programs.</p>
        
        <h2>A Milestone Achievement</h2>
        <p>The ceremony marked a significant milestone for the college, which has seen steady growth since its founding in 2015. This year's graduating class represents our most diverse cohort yet.</p>
        
        <h2>Student Success Stories</h2>
        <p>Among the graduates are students who have already secured positions at leading tech companies, started their own businesses, or advanced in their current careers.</p>
        
        <h2>Looking Ahead</h2>
        <p>Interlink continues to expand its programs and facilities to meet growing demand for digital skills training.</p>
      `,
      category: "success-stories",
      tags: ["Student Success", "Graduation", "Community"],
      author: "Admin Team",
      authorAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&q=80",
      authorRole: "Administration",
      date: "2025-03-30",
      readTime: "3 min read",
      views: 2100,
      likes: 156,
      comments: 45,
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
      featured: true
    },
    {
      id: 4,
      title: "10 Tips for Landing Your First Tech Job",
      excerpt: "Breaking into tech can be challenging. These practical tips will help you stand out to employers and land your dream role.",
      content: `<p>Detailed content about landing your first tech job...</p>`,
      category: "career",
      tags: ["Job Search", "Interview Tips", "Career Growth"],
      author: "Fatou Jallow",
      authorAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
      authorRole: "Career Coach",
      date: "2025-03-15",
      readTime: "7 min read",
      views: 1567,
      likes: 112,
      comments: 28,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80",
      featured: false
    },
    {
      id: 5,
      title: "The Rise of AI in Web Development",
      excerpt: "How artificial intelligence is transforming the way we build websites and applications.",
      content: `<p>Detailed content about AI in web development...</p>`,
      category: "tech-news",
      tags: ["AI", "Web Development", "Technology"],
      author: "Alpha Bah",
      authorAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80",
      authorRole: "Tech Instructor",
      date: "2025-03-10",
      readTime: "6 min read",
      views: 2341,
      likes: 189,
      comments: 52,
      image: "https://images.unsplash.com/photo-1488229297570-58520851e868?w=800&q=80",
      featured: false
    },
    {
      id: 6,
      title: "Student Spotlight: From Beginner to Professional Developer",
      excerpt: "Meet Modou Jallow, who went from knowing nothing about coding to landing a job as a junior developer.",
      content: `<p>Detailed content about student success story...</p>`,
      category: "success-stories",
      tags: ["Student Success", "Programming", "Inspiration"],
      author: "Aminata Barry",
      authorAvatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80",
      authorRole: "Content Writer",
      date: "2025-02-28",
      readTime: "5 min read",
      views: 987,
      likes: 78,
      comments: 19,
      image: "https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=80",
      featured: false
    },
    {
      id: 7,
      title: "Design Trends to Watch in 2025",
      excerpt: "From glassmorphism to bold typography, discover the design trends shaping the digital landscape.",
      content: `<p>Detailed content about design trends...</p>`,
      category: "design",
      tags: ["UI/UX", "Web Design", "Trends"],
      author: "Amadou Manneh",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      authorRole: "Design Instructor",
      date: "2025-02-20",
      readTime: "4 min read",
      views: 765,
      likes: 54,
      comments: 11,
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
      featured: false
    },
    {
      id: 8,
      title: "A Day in the Life of an Interlink Student",
      excerpt: "Follow Musa through his typical day as a Web Development Bootcamp student.",
      content: `<p>Detailed content about student life...</p>`,
      category: "student-life",
      tags: ["Student Life", "Web Development", "Community"],
      author: "Musa Jallow",
      authorAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
      authorRole: "Student",
      date: "2025-02-15",
      readTime: "4 min read",
      views: 654,
      likes: 43,
      comments: 8,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80",
      featured: false
    },
    {
      id: 9,
      title: "The Future of Remote Work in Tech",
      excerpt: "How remote work is reshaping the tech industry and what it means for your career.",
      content: `<p>Detailed content about remote work...</p>`,
      category: "industry",
      tags: ["Remote Work", "Career Growth", "Tech Trends"],
      author: "Kebba Marong",
      authorAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80",
      authorRole: "Career Advisor",
      date: "2025-02-10",
      readTime: "6 min read",
      views: 1432,
      likes: 98,
      comments: 34,
      image: "https://images.unsplash.com/photo-1581091226033-d5c48150dbaa?w=800&q=80",
      featured: false
    }
  ];

  // Update category counts
  categories.forEach(category => {
    if (category.id !== "all") {
      category.count = blogPosts.filter(post => post.category === category.id).length;
    } else {
      category.count = blogPosts.length;
    }
  });

  // Filter posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
    const matchesTag = selectedTag === "all" || post.tags.includes(selectedTag);
    return matchesSearch && matchesCategory && matchesTag;
  });

  // Pagination
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  // Featured posts
  const featuredPosts = blogPosts.filter(post => post.featured).slice(0, 2);

  // Handle bookmark
  const toggleBookmark = (postId) => {
    if (bookmarkedPosts.includes(postId)) {
      setBookmarkedPosts(bookmarkedPosts.filter(id => id !== postId));
    } else {
      setBookmarkedPosts([...bookmarkedPosts, postId]);
    }
  };

  // Handle share
  const sharePost = async (post) => {
    const shareUrl = `${window.location.origin}/blog/${post.id}`;
    await navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 25
      }
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: {
        duration: 0.2
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section 
        className="relative pt-[100px] pb-[60px] px-[5%] overflow-hidden"
        style={{ background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)" }}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative max-w-[1200px] mx-auto text-center z-10"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 bg-white/10 backdrop-blur-sm">
            <span className="text-white/90 text-[11px] font-semibold uppercase tracking-wider">Our Blog</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
            Insights &<br />
            <span className="text-[#94BDD1]">Stories</span>
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
            Stay up to date with tips, industry insights, and news from our college community.
          </p>
        </motion.div>
      </section>

      {/* Search and Filter Bar */}
      <section className="py-[40px] px-[5%]" style={{ background: "var(--bg)" }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="relative flex-1 max-w-md"
            >
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2" size={16} style={{ color: "var(--text-muted)" }} />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2 rounded-xl outline-none transition-all"
                style={{ border: "1px solid var(--border)", background: "var(--white)", color: "var(--text)" }}
                onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                onBlur={(e) => e.target.style.borderColor = "var(--border)"}
              />
            </motion.div>

            {/* Mobile Filter Toggle */}
            <motion.button
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center gap-2 px-4 py-2 rounded-xl"
              style={{ background: "var(--primary)", color: "var(--accent)" }}
            >
              <FaFilter size={14} />
              {showFilters ? "Hide Filters" : "Show Filters"}
            </motion.button>
          </div>

          {/* Filters Panel */}
          <AnimatePresence>
            {(showFilters || window.innerWidth >= 768) && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="mt-6 overflow-hidden"
              >
                <div className="flex flex-wrap gap-6">
                  {/* Categories */}
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--primary)" }}>Categories</h3>
                    <div className="flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <button
                          key={category.id}
                          onClick={() => {
                            setSelectedCategory(category.id);
                            setCurrentPage(1);
                          }}
                          className="px-3 py-1.5 rounded-full text-xs transition-all"
                          style={{
                            background: selectedCategory === category.id ? "var(--primary)" : "var(--white)",
                            color: selectedCategory === category.id ? "var(--accent)" : "var(--text-muted)",
                            border: selectedCategory === category.id ? "none" : "1px solid var(--border)"
                          }}
                        >
                          {category.name} ({category.count})
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--primary)" }}>Popular Tags</h3>
                    <div className="flex flex-wrap gap-2">
                      {allTags.slice(0, 8).map((tag) => (
                        <button
                          key={tag}
                          onClick={() => {
                            setSelectedTag(selectedTag === tag ? "all" : tag);
                            setCurrentPage(1);
                          }}
                          className="px-3 py-1.5 rounded-full text-xs transition-all flex items-center gap-1"
                          style={{
                            background: selectedTag === tag ? "var(--primary)" : "var(--white)",
                            color: selectedTag === tag ? "var(--accent)" : "var(--text-muted)",
                            border: selectedTag === tag ? "none" : "1px solid var(--border)"
                          }}
                        >
                          <FaTag size={10} />
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Results Count */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-4 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            Found {filteredPosts.length} article{filteredPosts.length !== 1 ? 's' : ''}
          </motion.div>
        </div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && searchTerm === "" && selectedCategory === "all" && (
        <section className="py-[40px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[1200px] mx-auto">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl md:text-3xl font-bold mb-8 text-center"
              style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}
            >
              Featured Stories
            </motion.h2>
            <div className="grid md:grid-cols-2 gap-6">
              {featuredPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl overflow-hidden cursor-pointer"
                  style={{ background: "var(--bg)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                  onClick={() => setSelectedPost(post)}
                >
                  <div className="h-64 overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3 text-xs" style={{ color: "var(--text-muted)" }}>
                      <span className="flex items-center gap-1">
                        <FaCalendar size={12} />
                        {formatDate(post.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaClock size={12} />
                        {post.readTime}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-[#0a4565] transition-colors" style={{ color: "var(--primary)" }}>
                      {post.title}
                    </h3>
                    <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>{post.excerpt}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={post.authorAvatar} alt={post.author} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <div className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{post.author}</div>
                          <div className="text-xs" style={{ color: "var(--text-muted)" }}>{post.authorRole}</div>
                        </div>
                      </div>
                      <button className="flex items-center gap-1 text-sm font-semibold transition-all group-hover:gap-2" style={{ color: "var(--accent)" }}>
                        Read More <FaArrowRight size={12} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts Grid */}
      <section className="py-[60px] px-[5%]" style={{ background: "var(--bg)" }}>
        <div className="max-w-[1200px] mx-auto">
          {filteredPosts.length > 0 ? (
            <>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {currentPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    variants={itemVariants}
                    whileHover={{ y: -5 }}
                    className="group rounded-2xl overflow-hidden cursor-pointer"
                    style={{ background: "var(--white)", border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={post.image} 
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(post.id);
                        }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transition-all hover:scale-110"
                      >
                        {bookmarkedPosts.includes(post.id) ? (
                          <FaBookmark size={14} style={{ color: "var(--primary)" }} />
                        ) : (
                          <FaRegBookmark size={14} style={{ color: "var(--primary)" }} />
                        )}
                      </button>
                    </div>
                    <div className="p-5" onClick={() => setSelectedPost(post)}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                          {categories.find(c => c.id === post.category)?.name}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold mb-2 line-clamp-2 group-hover:text-[#0a4565] transition-colors" style={{ color: "var(--primary)" }}>
                        {post.title}
                      </h3>
                      <p className="text-sm mb-3 line-clamp-2" style={{ color: "var(--text-muted)" }}>{post.excerpt}</p>
                      <div className="flex items-center justify-between text-xs mb-3" style={{ color: "var(--text-muted)" }}>
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1">
                            <FaCalendar size={10} />
                            {formatDate(post.date)}
                          </span>
                          <span className="flex items-center gap-1">
                            <FaClock size={10} />
                            {post.readTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="flex items-center gap-1">
                            <FaEye size={10} />
                            {post.views}
                          </span>
                          <span className="flex items-center gap-1">
                            <FaHeart size={10} />
                            {post.likes}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                        <div className="flex items-center gap-2">
                          <img src={post.authorAvatar} alt={post.author} className="w-6 h-6 rounded-full object-cover" />
                          <span className="text-xs" style={{ color: "var(--primary)" }}>{post.author}</span>
                        </div>
                        <button className="flex items-center gap-1 text-xs font-semibold transition-all group-hover:gap-2" style={{ color: "var(--accent)" }}>
                          Read More <FaArrowRight size={10} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Pagination */}
              {totalPages > 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex justify-center items-center gap-2 mt-12"
                >
                  <button
                    onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                    disabled={currentPage === 1}
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all disabled:opacity-40"
                    style={{ border: "1px solid var(--border)", color: "var(--primary)" }}
                  >
                    <FaChevronLeft size={14} />
                  </button>
                  {[...Array(totalPages)].map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentPage(idx + 1)}
                      className="w-10 h-10 rounded-lg flex items-center justify-center transition-all"
                      style={{
                        background: currentPage === idx + 1 ? "var(--primary)" : "var(--white)",
                        color: currentPage === idx + 1 ? "var(--accent)" : "var(--text-muted)",
                        border: "1px solid var(--border)"
                      }}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                    disabled={currentPage === totalPages}
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all disabled:opacity-40"
                    style={{ border: "1px solid var(--border)", color: "var(--primary)" }}
                  >
                    <FaChevronRight size={14} />
                  </button>
                </motion.div>
              )}
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: "var(--primary)" }}>No articles found</h3>
              <p className="text-sm mb-4" style={{ color: "var(--text-muted)" }}>
                Try adjusting your search or filter criteria.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                  setSelectedTag("all");
                  setCurrentPage(1);
                }}
                className="px-4 py-2 rounded-lg text-sm font-medium transition-all"
                style={{ background: "var(--primary)", color: "var(--accent)" }}
              >
                Clear Filters
              </button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-[60px] px-[5%]" style={{ background: "linear-gradient(135deg, var(--primary) 0%, #0a4565 100%)" }}>
        <div className="max-w-[800px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
              Subscribe to Our Newsletter
            </h2>
            <p className="text-white/80 text-base mb-6">
              Get the latest articles, tips, and updates delivered straight to your inbox.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-4 py-3 rounded-xl flex-1 max-w-md outline-none"
                style={{ background: "white", color: "var(--text)" }}
              />
              <button
                className="px-6 py-3 rounded-xl font-semibold transition-all"
                style={{ background: "var(--accent)", color: "var(--primary)" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Blog Post Modal */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] overflow-y-auto"
            style={{ background: "rgba(0,0,0,0.9)", backdropFilter: "blur(8px)" }}
            onClick={() => setSelectedPost(null)}
          >
            <motion.div
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="min-h-screen flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" style={{ boxShadow: "var(--shadow-xl)" }}>
                {/* Modal Header */}
                <div className="relative h-64 md:h-80">
                  <img 
                    src={selectedPost.image} 
                    alt={selectedPost.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => setSelectedPost(null)}
                    className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/70 transition-all"
                  >
                    <FaTimes size={20} />
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-4 flex-wrap">
                    <span className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                      {categories.find(c => c.id === selectedPost.category)?.name}
                    </span>
                    <div className="flex items-center gap-3 text-xs" style={{ color: "var(--text-muted)" }}>
                      <span className="flex items-center gap-1">
                        <FaCalendar size={12} />
                        {formatDate(selectedPost.date)}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaClock size={12} />
                        {selectedPost.readTime}
                      </span>
                      <span className="flex items-center gap-1">
                        <FaEye size={12} />
                        {selectedPost.views} views
                      </span>
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                    {selectedPost.title}
                  </h2>

                  <div 
                    className="prose prose-sm max-w-none mb-6"
                    dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                    style={{ color: "var(--text-muted)" }}
                  />

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {selectedPost.tags.map((tag) => (
                      <span key={tag} className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--bg-alt)", color: "var(--text-muted)" }}>
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Author Section */}
                  <div className="flex items-center justify-between pt-6 border-t" style={{ borderColor: "var(--border)" }}>
                    <div className="flex items-center gap-3">
                      <img src={selectedPost.authorAvatar} alt={selectedPost.author} className="w-12 h-12 rounded-full object-cover" />
                      <div>
                        <div className="font-semibold" style={{ color: "var(--primary)" }}>{selectedPost.author}</div>
                        <div className="text-xs" style={{ color: "var(--text-muted)" }}>{selectedPost.authorRole}</div>
                      </div>
                    </div>
                    
                    {/* Share Buttons */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => sharePost(selectedPost)}
                        className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110"
                        style={{ background: "var(--accent-light)", color: "var(--primary)" }}
                      >
                        {copiedShare ? <FaCheck size={16} /> : <FaShare size={14} />}
                      </button>
                      <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(selectedPost.title)}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: "var(--accent-light)", color: "#1DA1F2" }}>
                        <FaTwitter size={16} />
                      </a>
                      <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: "var(--accent-light)", color: "#1877F2" }}>
                        <FaFacebook size={16} />
                      </a>
                      <a href={`https://wa.me/?text=${encodeURIComponent(selectedPost.title)}`} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: "var(--accent-light)", color: "#25D366" }}>
                        <FaWhatsapp size={16} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        
        .prose p {
          margin-bottom: 1rem;
          line-height: 1.7;
        }
        
        .prose h2 {
          font-size: 1.5rem;
          font-weight: bold;
          margin: 1.5rem 0 1rem;
          color: var(--primary);
        }
        
        .prose h3 {
          font-size: 1.25rem;
          font-weight: bold;
          margin: 1.25rem 0 0.75rem;
          color: var(--primary);
        }
        
        .prose ul, .prose ol {
          margin: 1rem 0;
          padding-left: 1.5rem;
        }
        
        .prose li {
          margin: 0.5rem 0;
        }
      `}</style>
    </>
  );
}