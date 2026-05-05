import { useState } from "react";
import { galleryItems } from "../../data/data.js";
import { Lightbox } from "../common/Lightbox.jsx";

export function GallerySection() {
  const [lightboxItem, setLightboxItem] = useState(null);

  return (
    <section id="gallery" className="py-[100px] px-[5%]" style={{ background: "var(--bg)" }}>
      <div className="max-w-[1200px] mx-auto">
        <div className="text-center mb-14 fade-up">
          <div className="section-label-centered flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] mb-3" style={{ color: "var(--accent)", filter: "brightness(0.7)" }}>
            Campus Life
          </div>
          <h2 className="mb-4" style={{ fontFamily: "'DM Serif Display', serif", fontSize: "clamp(2rem,3.2vw,2.9rem)", color: "var(--primary)", letterSpacing: "-0.02em" }}>
            Life at Interlink Global
          </h2>
          <p className="font-light mx-auto" style={{ fontSize: 17, color: "var(--text-muted)", lineHeight: 1.8, maxWidth: 560 }}>
            A peek inside our vibrant campus — modern labs, collaborative spaces, and a community that learns and grows together.
          </p>
        </div>

        <div className="gallery-masonry fade-up">
          {galleryItems.map((item, i) => (
            <div key={i} className="gallery-item" onClick={() => setLightboxItem(item)}>
              {item.type === "video" ? (
                <>
                  <span className="vid-badge">▶ Video</span>
                  <video muted loop autoPlay playsInline poster={item.poster}>
                    <source src={item.src} type="video/mp4" />
                  </video>
                </>
              ) : (
                <img src={item.src} alt={item.alt} loading="lazy" />
              )}
              <div className="gallery-caption">
                <h4>{item.caption}</h4>
                <p>{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {lightboxItem && <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />}
    </section>
  );
}