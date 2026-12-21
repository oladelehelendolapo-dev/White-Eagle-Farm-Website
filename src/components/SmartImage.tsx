import { useState } from "react";
import { Leaf } from "lucide-react";
import Illustration, { type IllustrationVariant } from "./Illustration";

interface Props {
  src: string;
  alt: string;
  className?: string;
  eager?: boolean;
  /** Illustration shown until a real photo exists at `src`. */
  variant?: IllustrationVariant;
}

/**
 * Shows the photo at `src`. If the file hasn't been added to /public/images yet,
 * it shows the matching illustration (or a plain placeholder) so the layout never breaks.
 */
export default function SmartImage({ src, alt, className = "", eager = false, variant }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed && variant) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <Illustration variant={variant} label={alt} />
      </div>
    );
  }
  if (failed) {
    return (
      <div
        role="img"
        aria-label={`${alt} (photo placeholder)`}
        className={`${className.includes("absolute") ? "" : "relative"} flex items-center justify-center overflow-hidden bg-gradient-to-br from-forest-700 via-forest-600 to-forest-800 ${className}`}
      >
        {!className.includes("absolute") && <Leaf className="h-8 w-8 text-gold-300/80" aria-hidden="true" />}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
