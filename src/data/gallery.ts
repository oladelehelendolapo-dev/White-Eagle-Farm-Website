/** Gallery images. Add photos to /public/images/ and keep the matching `illustration` as a fallback. */
import type { IllustrationVariant } from "../components/Illustration";

export interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  illustration: IllustrationVariant;
}

export const galleryItems: GalleryItem[] = [
  { src: "/images/gallery-1.jpg", alt: "Fresh eggs in a basket", caption: "Fresh eggs", illustration: "eggs" },
  { src: "/images/gallery-2.jpg", alt: "A live chicken", caption: "Live chickens", illustration: "chicken" },
  { src: "/images/gallery-3.jpg", alt: "A turkey", caption: "Turkeys", illustration: "turkey" },
  { src: "/images/gallery-4.jpg", alt: "Poultry defeathering", caption: "Poultry defeathering", illustration: "defeather" },
  { src: "/images/gallery-5.jpg", alt: "Poultry products on a tray", caption: "Other poultry products", illustration: "poultry" },
];
