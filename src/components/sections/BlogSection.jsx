import { useBlogPosts } from "../../hooks/useBlog.js";
import { transformBlogPost } from "../../api/transforms.js";
import { BookOpen } from "lucide-react";

export function BlogSection() {
  const { data: blogData, isLoading } = useBlogPosts({ is_published: true });

  const rawPosts = blogData
    ? (Array.isArray(blogData) ? blogData : blogData.results || [])
    : [];

  const items = rawPosts.map((p, i) => transformBlogPost(p, i));

  return (
    <section id="blog" className="py-[100px] px-[5%]" style={{ background: "var(--bg)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="mb-14 fade-up">
          <div className="section-label flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)", filter: "brightness(0.7)" }}>
            Insights & News
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem,3.2vw,2.9rem)", color: "var(--primary)", letterSpacing: "-0.02em" }}>
            Latest from Interlink
          </h2>
          <p className="font-light" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 560 }}>
            Stay up to date with tips, industry insights, and news from our college community.
          </p>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="rounded-[20px] animate-pulse" style={{ background: "var(--white)", border: "1px solid var(--border)", height: "340px" }} />
            ))}
          </div>
        ) : items.length === 0 ? null : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {items.map((post, i) => {
              const EmojiIcon = post.emoji || BookOpen;
              return (
                <div
                  key={post.id}
                  className={`fade-up fade-up-delay-${i} bg-white rounded-[20px] overflow-hidden flex flex-col transition-all duration-[250ms]`}
                  style={{ border: "1px solid var(--border)", boxShadow: "var(--shadow-sm)" }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "var(--shadow-sm)"; }}
                >
                  <div className="h-[160px] flex items-center justify-center text-5xl" style={{ background: post.bgGradient }}>
                    <EmojiIcon size={48} strokeWidth={1.5} color="white" />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full" style={post.tagStyle}>{post.tagLabel}</span>
                      <span className="text-xs" style={{ color: "var(--text-light)" }}>{post.date}</span>
                    </div>
                    <h3 className="mb-2 leading-[1.35]" style={{ fontFamily: "'DM Serif Display', serif", fontSize: 17, color: "var(--primary)" }}>{post.title}</h3>
                    <p className="text-[13px] leading-[1.65] flex-1 mb-5" style={{ color: "var(--text-muted)" }}>{post.excerpt}</p>
                    <div className="flex items-center gap-3 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                      <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm" style={{ background: post.authorBg, color: post.authorColor }}>
                        {post.authorInitial}
                      </div>
                      <div className="flex-1">
                        <div className="text-[13px] font-semibold" style={{ color: "var(--primary)" }}>{post.authorName}</div>
                        <div className="text-[11px]" style={{ color: "var(--text-light)" }}>{post.readTime}</div>
                      </div>
                      <a href="#" className="text-sm font-semibold no-underline transition-colors" style={{ color: "var(--primary)" }}
                        onMouseEnter={(e) => { e.target.style.color = "var(--accent)"; }}
                        onMouseLeave={(e) => { e.target.style.color = "var(--primary)"; }}
                      >
                        Read →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
