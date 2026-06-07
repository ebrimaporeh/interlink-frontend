import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaSearch,
  FaTag,
  FaCalendar,
  FaClock,
  FaEye,
  FaHeart,
  FaShare,
  FaArrowRight,
  FaFilter,
  FaTimes,
  FaBookmark,
  FaRegBookmark,
  FaTwitter,
  FaFacebook,
  FaWhatsapp,
  FaCheck,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';
import { useFadeUp } from '../hooks/useFadeUp';
import { useBlogPosts, useBlogCategories } from '../hooks/useBlog';
import { transformBlogPost } from '../api/transforms';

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

  // ── API data ───────────────────────────────────────────────────────────────
  const { data: postsData, isLoading: postsLoading } = useBlogPosts({ is_published: true });
  const { data: categoriesData } = useBlogCategories();

  const rawPosts = postsData
    ? (Array.isArray(postsData) ? postsData : postsData.results || [])
    : null;

  const blogPosts = rawPosts
    ? rawPosts.map((p, i) => transformBlogPost(p, i))
    : [];

  const apiCategories = categoriesData
    ? (Array.isArray(categoriesData) ? categoriesData : categoriesData.results || [])
    : null;

  const categories = apiCategories
    ? [
        { id: "all", name: "All Posts", count: blogPosts.length },
        ...apiCategories.map((c) => ({
          id: c.slug || c.id,
          name: c.name,
          count: blogPosts.filter(
            (p) => p.category === c.name || p.category === c.slug
          ).length,
        })),
      ]
    : [{ id: "all", name: "All Posts", count: blogPosts.length }];

  // Tags derived from actual posts
  const allTags = [...new Set(blogPosts.flatMap((p) => p.tags || []))].slice(0, 8);

  // ── Filter / search ────────────────────────────────────────────────────────
  const filteredPosts = blogPosts.filter((post) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      post.title.toLowerCase().includes(term) ||
      post.excerpt.toLowerCase().includes(term) ||
      (post.tags || []).some((t) => t.toLowerCase().includes(term));
    const matchesCategory =
      selectedCategory === "all" ||
      post.category === selectedCategory ||
      post.tagLabel === selectedCategory;
    const matchesTag =
      selectedTag === "all" || (post.tags || []).includes(selectedTag);
    return matchesSearch && matchesCategory && matchesTag;
  });

  // Pagination
  const indexOfLastPost  = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentPosts     = filteredPosts.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages       = Math.ceil(filteredPosts.length / postsPerPage);

  // Featured posts
  const featuredPosts = blogPosts.filter((p) => p.is_featured || p.featured).slice(0, 2);

  // ── Handlers ───────────────────────────────────────────────────────────────
  const toggleBookmark = (postId) => {
    setBookmarkedPosts((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  const sharePost = async (post) => {
    const shareUrl = `${window.location.origin}/blog/${post.slug || post.id}`;
    await navigator.clipboard.writeText(shareUrl);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    // If already formatted (e.g. "Apr 28, 2025") just return it
    if (isNaN(Date.parse(dateString))) return dateString;
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric',
    });
  };

  // ── Animation variants ─────────────────────────────────────────────────────
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300, damping: 25 } },
    exit:    { opacity: 0, scale: 0.8, transition: { duration: 0.2 } },
  };

  // Helper: find category display name for a post
  const getCategoryName = (post) => {
    const found = categories.find(
      (c) => c.id === post.category || c.name === post.category
    );
    return found ? found.name : (post.tagLabel || post.category || '');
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
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="w-full pl-10 pr-4 py-2 rounded-xl outline-none transition-all"
                style={{ border: "1px solid var(--border)", background: "var(--white)", color: "var(--text)" }}
                onFocus={(e) => e.target.style.borderColor = "var(--accent)"}
                onBlur={(e)  => e.target.style.borderColor = "var(--border)"}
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
                          onClick={() => { setSelectedCategory(category.id); setCurrentPage(1); }}
                          className="px-3 py-1.5 rounded-full text-xs transition-all"
                          style={{
                            background: selectedCategory === category.id ? "var(--primary)" : "var(--white)",
                            color:      selectedCategory === category.id ? "var(--accent)"  : "var(--text-muted)",
                            border:     selectedCategory === category.id ? "none"            : "1px solid var(--border)",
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
                      {allTags.map((tag) => (
                        <button
                          key={tag}
                          onClick={() => { setSelectedTag(selectedTag === tag ? "all" : tag); setCurrentPage(1); }}
                          className="px-3 py-1.5 rounded-full text-xs transition-all flex items-center gap-1"
                          style={{
                            background: selectedTag === tag ? "var(--primary)" : "var(--white)",
                            color:      selectedTag === tag ? "var(--accent)"  : "var(--text-muted)",
                            border:     selectedTag === tag ? "none"            : "1px solid var(--border)",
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
                  {post.image ? (
                    <div className="h-64 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="h-64 flex items-center justify-center" style={{ background: post.bgGradient }} />
                  )}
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
                        {post.authorAvatar ? (
                          <img src={post.authorAvatar} alt={post.authorName} className="w-8 h-8 rounded-full object-cover" />
                        ) : (
                          <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: post.authorBg, color: post.authorColor }}>
                            {post.authorInitial}
                          </div>
                        )}
                        <div>
                          <div className="text-sm font-semibold" style={{ color: "var(--primary)" }}>{post.authorName}</div>
                          {post.authorRole && <div className="text-xs" style={{ color: "var(--text-muted)" }}>{post.authorRole}</div>}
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
          {postsLoading && blogPosts.length === 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0,1,2,3,4,5].map((i) => (
                <div key={i} className="rounded-2xl animate-pulse" style={{ background: "var(--white)", border: "1px solid var(--border)", height: "340px" }} />
              ))}
            </div>
          ) : filteredPosts.length > 0 ? (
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
                      {post.image ? (
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center" style={{ background: post.bgGradient }} />
                      )}
                      <button
                        onClick={(e) => { e.stopPropagation(); toggleBookmark(post.id); }}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center transition-all hover:scale-110"
                      >
                        {bookmarkedPosts.includes(post.id)
                          ? <FaBookmark size={14} style={{ color: "var(--primary)" }} />
                          : <FaRegBookmark size={14} style={{ color: "var(--primary)" }} />
                        }
                      </button>
                    </div>
                    <div className="p-5" onClick={() => setSelectedPost(post)}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ background: "var(--accent-light)", color: "var(--primary)" }}>
                          {getCategoryName(post)}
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
                          {post.views > 0 && (
                            <span className="flex items-center gap-1">
                              <FaEye size={10} />
                              {post.views}
                            </span>
                          )}
                          {post.likes > 0 && (
                            <span className="flex items-center gap-1">
                              <FaHeart size={10} />
                              {post.likes}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t" style={{ borderColor: "var(--border)" }}>
                        <div className="flex items-center gap-2">
                          {post.authorAvatar ? (
                            <img src={post.authorAvatar} alt={post.authorName} className="w-6 h-6 rounded-full object-cover" />
                          ) : (
                            <div className="w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs" style={{ background: post.authorBg, color: post.authorColor }}>
                              {post.authorInitial}
                            </div>
                          )}
                          <span className="text-xs" style={{ color: "var(--primary)" }}>{post.authorName}</span>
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
                    onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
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
                        color:      currentPage === idx + 1 ? "var(--accent)"  : "var(--text-muted)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {idx + 1}
                    </button>
                  ))}
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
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
                onClick={() => { setSearchTerm(""); setSelectedCategory("all"); setSelectedTag("all"); setCurrentPage(1); }}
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
                  {selectedPost.image ? (
                    <img
                      src={selectedPost.image}
                      alt={selectedPost.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full" style={{ background: selectedPost.bgGradient }} />
                  )}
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
                      {getCategoryName(selectedPost)}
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
                      {selectedPost.views > 0 && (
                        <span className="flex items-center gap-1">
                          <FaEye size={12} />
                          {selectedPost.views} views
                        </span>
                      )}
                    </div>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-bold mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                    {selectedPost.title}
                  </h2>

                  {selectedPost.content ? (
                    <div
                      className="prose prose-sm max-w-none mb-6"
                      dangerouslySetInnerHTML={{ __html: selectedPost.content }}
                      style={{ color: "var(--text-muted)" }}
                    />
                  ) : (
                    <p className="text-base mb-6 leading-relaxed" style={{ color: "var(--text-muted)" }}>
                      {selectedPost.excerpt}
                    </p>
                  )}

                  {/* Tags */}
                  {(selectedPost.tags || []).length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedPost.tags.map((tag) => (
                        <span key={tag} className="text-xs px-2 py-1 rounded-full" style={{ background: "var(--bg-alt)", color: "var(--text-muted)" }}>
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Author + Share */}
                  <div className="flex items-center justify-between pt-6 border-t" style={{ borderColor: "var(--border)" }}>
                    <div className="flex items-center gap-3">
                      {selectedPost.authorAvatar ? (
                        <img src={selectedPost.authorAvatar} alt={selectedPost.authorName} className="w-12 h-12 rounded-full object-cover" />
                      ) : (
                        <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold" style={{ background: selectedPost.authorBg, color: selectedPost.authorColor }}>
                          {selectedPost.authorInitial}
                        </div>
                      )}
                      <div>
                        <div className="font-semibold" style={{ color: "var(--primary)" }}>{selectedPost.authorName}</div>
                        {selectedPost.authorRole && <div className="text-xs" style={{ color: "var(--text-muted)" }}>{selectedPost.authorRole}</div>}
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
        .prose p  { margin-bottom: 1rem; line-height: 1.7; }
        .prose h2 { font-size: 1.5rem; font-weight: bold; margin: 1.5rem 0 1rem; color: var(--primary); }
        .prose h3 { font-size: 1.25rem; font-weight: bold; margin: 1.25rem 0 0.75rem; color: var(--primary); }
        .prose ul, .prose ol { margin: 1rem 0; padding-left: 1.5rem; }
        .prose li { margin: 0.5rem 0; }
      `}</style>
    </>
  );
}
