import { useState, useEffect, useCallback, useRef } from "react";
import { Nav } from "../components/common/Nav.jsx";
import { Footer } from "../components/sections/Footer.jsx";
import { useFadeUp } from "../hooks/useFadeUp.js";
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

export default function GalleryPage() {
  const [displayedItems, setDisplayedItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [lightboxItem, setLightboxItem] = useState(null);
  const [page, setPage] = useState(1);
  const [likedItems, setLikedItems] = useState({});
  const lastItemRef = useRef();
  const allItemsRef = useRef([]);

  const ITEMS_PER_PAGE = 12;

  // Generate all gallery items
  const generateImageItems = () => {
    const imageCategories = [
      // Students in computer lab (professional)
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&q=85',
      'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=85',
      'https://images.unsplash.com/photo-1571260899304-425eee4c7efc?w=800&q=85',
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=85',
      'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=800&q=85',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=85',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=85',
      'https://images.unsplash.com/photo-1544531585-9847b68c8c86?w=800&q=85',
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=85',
      'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=85',
      
      // Coding and programming
      'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=800&q=85',
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=85',
      'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&q=85',
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=85',
      'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=85',
      
      // Students collaborating
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=85',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=85',
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=85',
      'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=800&q=85',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=85',
      
      // Graduation and success
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=85',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=85',
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=85',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=85',
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=85',
      
      // Modern workspace and tech
      'https://images.unsplash.com/photo-1488229297570-58520851e868?w=800&q=85',
      'https://images.unsplash.com/photo-1496065187959-7f07b8353c55?w=800&q=85',
      'https://images.unsplash.com/photo-1496307653780-42ee777d4833?w=800&q=85',
      'https://images.unsplash.com/photo-1504384764586-bb4cdc1707b0?w=800&q=85',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=85',
      
      // Campus and facilities
      'https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=85',
      'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=85',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=85',
      'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=85',
      'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&q=85',
      
      // More diverse student activities
      'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=85',
      'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=85',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=85',
      'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=85',
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=800&q=85',
      
      // Technology and innovation
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=85',
      'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=85',
      'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&q=85',
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=85',
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=85',
    ];

    const videoItems = [
      {
        id: 1000,
        type: 'video',
        src: 'https://player.vimeo.com/external/371563622.sd.mp4?s=5e8b2b9f5b8c5a6b7c8d9e0f1a2b3c4d5e6f7a8b&profile_id=164&oauth2_token_id=57447761',
        poster: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=800&q=85',
        caption: 'Campus Life & Student Experience',
        sub: 'Take a virtual tour of our campus',
        likes: Math.floor(Math.random() * 100),
        date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString()
      },
      {
        id: 1001,
        type: 'video',
        src: 'https://player.vimeo.com/external/371563622.sd.mp4?s=5e8b2b9f5b8c5a6b7c8d9e0f1a2b3c4d5e6f7a8b&profile_id=164&oauth2_token_id=57447761',
        poster: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=85',
        caption: 'Coding Bootcamp Highlights',
        sub: 'Watch our students in action',
        likes: Math.floor(Math.random() * 100),
        date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString()
      },
      {
        id: 1002,
        type: 'video',
        src: 'https://player.vimeo.com/external/371563622.sd.mp4?s=5e8b2b9f5b8c5a6b7c8d9e0f1a2b3c4d5e6f7a8b&profile_id=164&oauth2_token_id=57447761',
        poster: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=85',
        caption: 'Team Projects & Collaboration',
        sub: 'Building real-world solutions together',
        likes: Math.floor(Math.random() * 100),
        date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString()
      },
      {
        id: 1003,
        type: 'video',
        src: 'https://player.vimeo.com/external/371563622.sd.mp4?s=5e8b2b9f5b8c5a6b7c8d9e0f1a2b3c4d5e6f7a8b&profile_id=164&oauth2_token_id=57447761',
        poster: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=800&q=85',
        caption: 'Graduation Ceremony 2024',
        sub: 'Celebrating our graduates\' success',
        likes: Math.floor(Math.random() * 100),
        date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString()
      },
      {
        id: 1004,
        type: 'video',
        src: 'https://player.vimeo.com/external/371563622.sd.mp4?s=5e8b2b9f5b8c5a6b7c8d9e0f1a2b3c4d5e6f7a8b&profile_id=164&oauth2_token_id=57447761',
        poster: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=85',
        caption: 'Student Testimonials',
        sub: 'Hear from our successful graduates',
        likes: Math.floor(Math.random() * 100),
        date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString()
      }
    ];

    const images = imageCategories.map((url, index) => ({
      id: index,
      type: 'image',
      src: url,
      alt: `Gallery image ${index + 1}`,
      caption: ['Innovation Lab', 'Student Collaboration', 'Coding Session', 'Graduation Day', 'Team Work'][index % 5],
      sub: ['State-of-the-art facilities', 'Group learning in action', 'Hands-on programming', 'Celebrating success', 'Building the future'][index % 5],
      likes: Math.floor(Math.random() * 100),
      date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toLocaleDateString()
    }));

    return [...images, ...videoItems];
  };

  // Initialize all items on mount
  useEffect(() => {
    allItemsRef.current = generateImageItems();
  }, []);

  // Load more items function
  const loadMoreItems = useCallback(() => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    
    // Simulate loading delay for smooth experience
    setTimeout(() => {
      const start = (page - 1) * ITEMS_PER_PAGE;
      const end = start + ITEMS_PER_PAGE;
      const newItems = allItemsRef.current.slice(start, end);
      
      if (newItems.length > 0) {
        setDisplayedItems(prev => [...prev, ...newItems]);
        setPage(prev => prev + 1);
      }
      
      if (end >= allItemsRef.current.length) {
        setHasMore(false);
      }
      
      setLoading(false);
    }, 800);
  }, [page, loading, hasMore]);

  // Initial load
  useEffect(() => {
    if (allItemsRef.current.length > 0 && displayedItems.length === 0) {
      loadMoreItems();
    }
  }, [loadMoreItems, displayedItems.length]);

  // Setup intersection observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMoreItems();
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );

    const currentLastItem = lastItemRef.current;

    if (currentLastItem) {
      observer.observe(currentLastItem);
    }

    return () => {
      if (currentLastItem) {
        observer.unobserve(currentLastItem);
      }
    };
  }, [hasMore, loading, loadMoreItems]);

  const handleLike = (id) => {
    setLikedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const openLightbox = (item) => {
    setLightboxItem(item);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightboxItem(null);
    document.body.style.overflow = "";
  };

  useFadeUp();

  // Get counts for stats
  const totalPhotos = allItemsRef.current.filter(i => i?.type === 'image').length;
  const totalVideos = allItemsRef.current.filter(i => i?.type === 'video').length;
  const totalItems = allItemsRef.current.length;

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
              <div>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Showing <strong>{displayedItems.length}</strong> of <strong>{totalItems}</strong> moments
                </p>
              </div>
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
                    {/* Media Container */}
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
                            <FaVideo size={10} />
                            <span>Video</span>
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

                    {/* Caption and Actions */}
                    <div className="p-4">
                      <h3 className="font-semibold mb-1" style={{ color: "var(--primary)" }}>{item.caption}</h3>
                      <p className="text-xs mb-3" style={{ color: "var(--text-muted)" }}>{item.sub}</p>
                      <div className="flex items-center justify-between">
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
                        <span className="text-[10px]" style={{ color: "var(--text-light)" }}>{item.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Loading Indicator */}
            {loading && (
              <div className="flex justify-center items-center py-12">
                <div className="flex flex-col items-center gap-3">
                  <FaSpinner size={32} className="animate-spin" style={{ color: "var(--primary)" }} />
                  <p className="text-sm" style={{ color: "var(--text-muted)" }}>Loading more memories...</p>
                </div>
              </div>
            )}

            {/* Load More Trigger (Invisible element for infinite scroll) */}
            {hasMore && !loading && displayedItems.length > 0 && (
              <div ref={lastItemRef} className="h-20 flex justify-center items-center">
                <div className="w-8 h-8 rounded-full animate-pulse" style={{ background: "var(--accent-light)" }} />
              </div>
            )}

            {/* End of Content */}
            {!hasMore && displayedItems.length > 0 && (
              <div className="text-center py-12 fade-up">
                <div className="text-5xl mb-4">🎉</div>
                <h3 className="text-lg font-semibold mb-2" style={{ color: "var(--primary)" }}>You've reached the end!</h3>
                <p className="text-sm" style={{ color: "var(--text-muted)" }}>
                  Thank you for exploring our gallery. Check back for new updates!
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Call to Action */}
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

      {/* Lightbox Modal */}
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
        
        .columns-1 {
          column-count: 1;
        }
        
        .columns-2 {
          column-count: 2;
        }
        
        .columns-3 {
          column-count: 3;
        }
        
        .columns-4 {
          column-count: 4;
        }
        
        @media (min-width: 640px) {
          .sm\\:columns-2 {
            column-count: 2;
          }
        }
        
        @media (min-width: 1024px) {
          .lg\\:columns-3 {
            column-count: 3;
          }
        }
        
        @media (min-width: 1280px) {
          .xl\\:columns-4 {
            column-count: 4;
          }
        }
        
        .break-inside-avoid {
          break-inside: avoid;
          page-break-inside: avoid;
        }
        
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        
        .animate-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: .5;
          }
        }
      `}</style>
    </>
  );
}