export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 64 64" className="h-10 w-10 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? "#d2b05c" : "#163f2c"} />
        <path d="M10 40c8-2 12-8 14-16 3 5 6 7 8 7 2 0 5-2 8-7 2 8 6 14 14 16-8 1-13-1-18-6-5 5-10 7-18 6z" fill={light ? "#0f2d1f" : "#d2b05c"} />
        <circle cx="32" cy="20" r="4" fill={light ? "#0f2d1f" : "#fdfbf6"} />
      </svg>
      <span className="leading-tight">
        <span className={`block font-display text-lg font-semibold ${light ? "text-white" : "text-forest-900"}`}>White Eagle</span>
        <span className={`block text-[10px] font-medium uppercase tracking-[0.16em] ${light ? "text-gold-300" : "text-gold-600"}`}>
          Agricultural Services &amp; Farm Products
        </span>
      </span>
    </span>
  );
}
