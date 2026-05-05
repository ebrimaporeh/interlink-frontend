import { useEffect } from "react";

export function Lightbox({ item, onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleKey);
    };
  }, [onClose]);

  return (
    <div className="lightbox open" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="lightbox-inner">
        <button className="lightbox-close" onClick={onClose}>✕</button>
        {item.type === "video" ? (
          <video src={item.src} poster={item.poster} controls autoPlay className="max-w-full max-h-full rounded-xl" />
        ) : (
          <img src={item.src} alt={item.alt} className="max-w-full max-h-full rounded-xl" />
        )}
      </div>
    </div>
  );
}