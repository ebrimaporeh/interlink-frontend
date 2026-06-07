import { useState, useEffect, useCallback, useRef, useMemo } from "react";
import { useFadeUp } from "../hooks/useFadeUp.js";
import { useGalleryItems } from "../hooks/useContent.js";
import { transformGalleryItem } from "../api/transforms.js";
import {
  FaPlay,
  FaTimes,
  FaSpinner,
  FaCamera,
  FaVideo,
  FaHeart,
  FaShare,
  FaDownload,
  FaExpand
} from 'react-icons/fa';

const ITEMS_PER_PAGE = 12;

export default function GalleryPage() {
  const [pageCount, setPageCount]        = useState(1);
  const [loading, setLoading]            = useState(false);
  const [lightboxItem, setLightboxItem]  = useState(null);
  const [likedItems, setLikedItems]      = useState({});
  const lastItemRef = useRef();

  useFadeUp();

  // ── API data ───────────────────────────────────────────────
  const { data: galleryData, isLoading: galleryLoading } = useGalleryItems();

  const rawItems = useMemo(() => {
    if (!galleryData) return null;
    return Array.isArray(galleryData) ? galleryData : galleryData.results || [];
  }, [galleryData]);

  // All items — no static fallback
  const sourceItems = useMemo(() => {
    if (!rawItems) return [];
    return rawItems.map(transformGalleryItem);
  }, [rawItems]);

  // ── Pagination (computed, no state for displayedItems) ─────
  const displayedItems = sourceItems.slice(0, pageCount * ITEMS_PER_PAGE);
  const hasMore        = displayedItems.length < sourceItems.length;

  // ── Infinite scroll ────────────────────────────────────────
  const loadMoreItems = useCallback(() => {
    if (loading || !hasMore) return;
    setLoading(true);
    setTimeout(() => {
      setPageCount((prev) => prev + 1);
      setLoading(false);
    }, 600);
  }, [loading, hasMore]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting && hasMore && !loading) loadMoreItems(); },
      { threshold: 0.1, rootMargin: "100px" }
    );
    const el = lastItemRef.current;
    if (el) observer.observe(el);
    return () => { if (el) observer.unobserve(el); };
  }, [hasMore, loading, loadMoreItems]);

  // ── Handlers ───────────────────────────────────────────────
  const handleLike = (id) => setLikedItems((prev) => ({ ...prev, [id]: !prev[id] }));

  useEffect(() => {
    document.body.style.overflow = lightboxItem ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightboxItem]);

  const openLightbox  = (item) => setLightboxItem(item);
  const closeLightbox = () => setLightboxItem(null);

  const totalPhotos = sourceItems.filter((i) => i?.type === 'image').length;
  const totalVideos = sourceItems.filter((i) => i?.type === 'video').length;
  const totalItems  = sourceItems.length;

  return (
    <>
      <main>
        {/* Hero */}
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
                <FaCamera size={14} className="text-white/90" />
                <span className="text-white/90 text-[11px] font-semibold uppercase tracking-wider">Visual Stories</span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white" style={{ fontFamily: "'DM Serif Display', serif" }}>
                Life at<br />
                <span className="text-[#94BDD1]">Interlink Global</span>
              </h1>
              <p className="text-white/80 text-lg max-w-2xl mx-auto leading-relaxed">
                A visual journey through our vibrant campus — state-of-the-art labs, collaborative spaces,
                and unforgettable moments of learning and celebration.
              </p>
            </div>
          </div>
        </section>

        {/* Gallery Stats */}
        <section className="py-[40px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1200px] mx-auto">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                {galleryLoading
                  ? "Loading gallery…"
                  : <>Showing <strong>{displayedItems.length}</strong> of <strong>{totalItems}</strong> moments</>}
              </p>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                  <FaCamera size={14} style={{ color: "var(--primary)" }} />
                  <span>{totalPhotos} Photos</span>
                </div>
                <div className="flex items-center gap-2 text-sm" style={{ color: "var(--text-muted)" }}>
                  <FaVideo size={14} style={{ color: "var(--primary)" }} />
                  <span>{totalVideos} Videos</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Masonry Gallery */}
        <section className="py-[40px] px-[5%]" style={{ background: "var(--bg)" }}>
          <div className="max-w-[1400px] mx-auto">

            {/* Loading skeleton */}
            {galleryLoading && displayedItems.length === 0 && (
              <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div
                    key={i}
                    className="break-inside-avoid mb-6 rounded-2xl animate-pulse"
                    style={{ background: "var(--border)", height: `${180 + (i % 3) * 60}px` }}
                  />
                ))}
              </div>
            )}

            {/* Empty state */}
            {!galleryLoading && sourceItems.length === 0 && (
              <div className="text-center py-20 fade-up">
                <FaCamera size={48} className="mx-auto mb-4" style={{ color: "var(--border)" }} />
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>No gallery items yet</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>Check back soon for photos and videos from campus.</p>
              </div>
            )}

            {/* Gallery grid */}
            {displayedItems.length > 0 && (
              <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
                {displayedItems.map((item, index) => (
                  <div
                    key={`${item.id}-${index}`}
                    className="break-inside-avoid mb-6 group cursor-pointer fade-up"
                    style={{ animationDelay: `${(index % 6) * 0.1}s` }}
                  >
                    <div
                      className="relative rounded-2xl overflow-hidden bg-white transition-all duration-500 hover:-translate-y-2"
                      style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                    >
                      <div className="relative overflow-hidden" style={{ aspectRatio: item.type === 'video' ? '16/9' : 'auto' }}>
                        {item.type === 'video' ? (
                          <>
                            <img
                              src={item.poster}
                              alt={item.caption}
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                              loading="lazy"
                            />
                            <div
                              className="absolute inset-0 bg-black/40 flex items-center justify-center transition-all duration-300 group-hover:bg-black/50"
                              onClick={() => openLightbox(item)}
                            >
                              <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center transform transition-transform duration-300 group-hover:scale-110">
                                <FaPlay size={24} style={{ color: "var(--primary)" }} />
                              </div>
                            </div>
                            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-lg text-xs text-white flex items-center gap-1">
                              <FaVideo size={10} /><span>Video</span>
                            </div>
                          </>
                        ) : (
                          <>
                            <img
                              src={item.src}
                              alt={item.alt}
                              className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                              loading="lazy"
                              onClick={() => openLightbox(item)}
                            />
                            <div
                              className="absolute inset-0 bg-black/0 transition-all duration-300 group-hover:bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100"
                              onClick={() => openLightbox(item)}
                            >
                              <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center transform transition-transform duration-300 hover:scale-110">
                                <FaExpand size={20} style={{ color: "var(--primary)" }} />
                              </div>
                            </div>
                          </>
                        )}
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold mb-1" style={{ color: "var(--primary)" }}>{item.caption}</h3>
                        <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>{item.sub}</p>
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => handleLike(item.id)}
                            className="flex items-center gap-1 text-sm transition-all hover:scale-110"
                            style={{ color: likedItems[item.id] ? "#ef4444" : "var(--text-muted)" }}
                          >
                            <FaHeart size={14} />
                            <span className="text-xs">{likedItems[item.id] ? (item.likes + 1) : item.likes}</span>
                          </button>
                          <button className="text-sm transition-all hover:scale-110" style={{ color: "var(--text-muted)" }}>
                            <FaShare size={14} />
                          </button>
                          <button className="text-sm transition-all hover:scale-110" style={{ color: "var(--text-muted)" }}>
                            <FaDownload size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {loading && (
              <div className="flex justify-center items-center py-12">
                <FaSpinner size={28} className="animate-spin" style={{ color: "var(--primary)" }} />
              </div>
            )}

            {hasMore && !loading && displayedItems.length > 0 && (
              <div ref={lastItemRef} className="h-20 flex justify-center items-center">
                <div className="w-8 h-8 rounded-full animate-pulse" style={{ background: "var(--accent-light)" }} />
              </div>
            )}

            {!hasMore && displayedItems.length > 0 && (
              <div className="text-center py-12 fade-up">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>You've reached the end!</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>Thank you for exploring our gallery.</p>
              </div>
            )}
          </div>
        </section>

        {/* CTA */}
        <section className="py-[80px] px-[5%]" style={{ background: "var(--white)" }}>
          <div className="max-w-[800px] mx-auto text-center">
            <div className="fade-up">
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'DM Serif Display', serif", color: "var(--primary)" }}>
                Want to See More?
              </h2>
              <p className="text-base mb-8" style={{ color: "var(--text-muted)" }}>
                Visit our campus for a personal tour or follow us on social media for daily updates and behind-the-scenes content.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all hover:-translate-y-1"
                  style={{ background: "var(--primary)", color: "var(--accent)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "#0a4565"; e.currentTarget.style.color = "white"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "var(--primary)"; e.currentTarget.style.color = "var(--accent)"; }}
                >
                  Schedule a Campus Tour
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all hover:-translate-y-1"
                  style={{ border: "1px solid var(--border)", color: "var(--primary)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "var(--accent-light)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                >
                  Follow on Instagram
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4"
          style={{ background: "rgba(0,0,0,0.95)", backdropFilter: "blur(8px)" }}
          onClick={closeLightbox}
        >
          <div className="relative max-w-6xl w-full max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
            >
              <FaTimes size={20} color="white" />
            </button>
            {lightboxItem.type === 'video' ? (
              <video
                src={lightboxItem.src}
                poster={lightboxItem.poster}
                controls
                autoPlay
                className="w-full h-full rounded-xl"
                style={{ maxHeight: "85vh" }}
              />
            ) : (
              <img
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                className="w-full h-auto rounded-xl"
                style={{ maxHeight: "85vh", objectFit: "contain" }}
              />
            )}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-xl">
              <h3 className="text-white text-xl font-semibold mb-1">{lightboxItem.caption}</h3>
              <p className="text-white/70 text-sm">{lightboxItem.sub}</p>
              <div className="flex gap-4 mt-3">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-white text-sm">
                  <FaHeart size={14} /> Like
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-white text-sm">
                  <FaShare size={14} /> Share
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-all text-white text-sm">
                  <FaDownload size={14} /> Download
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.6s ease-out forwards; opacity: 0; }
        .columns-1  { column-count: 1; }
        .columns-2  { column-count: 2; }
        .columns-3  { column-count: 3; }
        .columns-4  { column-count: 4; }
        @media (min-width: 640px)  { .sm\\:columns-2 { column-count: 2; } }
        @media (min-width: 1024px) { .lg\\:columns-3 { column-count: 3; } }
        @media (min-width: 1280px) { .xl\\:columns-4 { column-count: 4; } }
        .break-inside-avoid { break-inside: avoid; page-break-inside: avoid; }
        .animate-spin  { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-pulse { animation: pulse 2s cubic-bezier(0.4,0,0.6,1) infinite; }
        @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:.5; } }
      `}</style>
    </>
  );
}
