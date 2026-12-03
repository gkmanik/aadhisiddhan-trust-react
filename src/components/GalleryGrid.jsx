import React, { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import galleryPhotos from "virtual:gallery-photos";

const photos = galleryPhotos.map(photo => ({
  ...photo,
  src: `${import.meta.env.BASE_URL}${photo.src}`,
}));
const categories = ["All", ...new Set(photos.map(photo => photo.category))];

export default function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState(null);
  const filtered = filter === "All" ? photos : photos.filter(p => p.category === filter);
  const move = (step) => setActive(current => current === null || filtered.length === 0
    ? null
    : (current + step + filtered.length) % filtered.length);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen || filtered.length === 0) return;
    const handleKeyDown = event => {
      if (event.key === "Escape") {
        event.preventDefault();
        setActive(null);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        const step = event.key === "ArrowLeft" ? -1 : 1;
        setActive(current => current === null ? null : (current + step + filtered.length) % filtered.length);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, filtered.length]);
  return <>
    {categories.length > 2 && <div className="filter-row">{categories.map(f => <button key={f} className={filter===f?"filter active":"filter"} onClick={()=>{setFilter(f);setActive(null)}}>{f}</button>)}</div>}
    {photos.length === 0 && <p className="gallery-note">{"Photos from our activities will be added soon."}</p>}
    <div className="gallery-grid">{filtered.map((p,i)=><button className="gallery-photo" key={p.src} onClick={()=>setActive(i)}><img src={p.src} alt={p.title} loading="lazy"/><span>{p.title}</span></button>)}</div>
    {active !== null && filtered[active] && <div className="lightbox" role="dialog" aria-label={"Photo viewer"} aria-modal="true" onClick={()=>setActive(null)}>
      <button className="lightbox-close" aria-label={"Close"} onClick={()=>setActive(null)}><X/></button>
      <button className="lightbox-arrow left" aria-label={"Previous"} onClick={e=>{e.stopPropagation();move(-1)}}><ChevronLeft/></button>
      <img src={filtered[active].src} alt={filtered[active].title} onClick={e=>e.stopPropagation()}/>
      <button className="lightbox-arrow right" aria-label={"Next"} onClick={e=>{e.stopPropagation();move(1)}}><ChevronRight/></button>
    </div>}
  </>;
}
