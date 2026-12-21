import { useState } from "react";
import PageHero from "../components/PageHero";
import SmartImage from "../components/SmartImage";
import Lightbox from "../components/Lightbox";
import CtaBand from "../components/CtaBand";
import { galleryItems } from "../data/gallery";
import { useSeo } from "../lib/useSeo";

export default function Gallery() {
  useSeo(
    "Gallery | White Eagle Agricultural Services, Ado-Ekiti",
    "Gallery of fresh eggs, live chickens, turkeys and poultry defeathering from White Eagle Agricultural Services in Ado-Ekiti, Ekiti State.",
  );
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <PageHero eyebrow="Gallery" title="Our poultry and services." text="Select any image to view it larger." />
      <section className="section">
        <div className="container-x grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-6">
          {galleryItems.map((g, i) => (
            <button key={g.src} type="button" onClick={() => setOpen(i)} aria-label={`Open image: ${g.caption}`} className={`group relative overflow-hidden rounded-2xl text-left ${i === 0 ? "col-span-2" : ""} ${i < 3 ? "lg:col-span-2" : "lg:col-span-3"}`}>
              <SmartImage src={g.src} variant={g.illustration} alt={g.alt} className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                {g.caption}
              </span>
            </button>
          ))}
        </div>
      </section>
      {open !== null && <Lightbox items={galleryItems} index={open} onClose={() => setOpen(null)} onChange={setOpen} />}
      <CtaBand />
    </>
  );
}
