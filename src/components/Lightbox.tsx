import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SmartImage from "./SmartImage";
import type { GalleryItem } from "../data/gallery";

interface Props {
  items: GalleryItem[];
  index: number;
  onClose: () => void;
  onChange: (i: number) => void;
}

export default function Lightbox({ items, index, onClose, onChange }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const prev = () => onChange((index - 1 + items.length) % items.length);
  const next = () => onChange((index + 1) % items.length);

  useEffect(() => {
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Image viewer" className="fixed inset-0 z-[70] flex flex-col bg-black/90 p-4" onClick={onClose}>
      <div className="flex justify-end">
        <button ref={closeRef} onClick={onClose} aria-label="Close image viewer" className="flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10">
          <X className="h-6 w-6" />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
        <button onClick={prev} aria-label="Previous image" className="absolute left-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/70">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <SmartImage key={item.src} src={item.src} variant={item.illustration} alt={item.alt} className="max-h-[75vh] w-full max-w-4xl rounded-xl !object-contain aspect-[4/3]" eager />
        <button onClick={next} aria-label="Next image" className="absolute right-0 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/40 text-white hover:bg-black/70">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>
      <p className="py-3 text-center text-sm text-white/80" onClick={(e) => e.stopPropagation()}>
        {item.caption} · {index + 1} / {items.length}
      </p>
    </div>
  );
}
