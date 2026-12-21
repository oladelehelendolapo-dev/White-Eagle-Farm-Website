export default function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="relative overflow-hidden bg-forest-900 py-16 text-white sm:py-24">
      <svg className="absolute inset-0 h-full w-full opacity-[.07]" aria-hidden="true">
        <defs>
          <pattern id="hero-rows" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
            <path d="M0 18h36" stroke="#fff" strokeWidth="1.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-rows)" />
      </svg>
      <div className="container-x relative animate-fade-up">
        <p className="eyebrow !text-gold-300 before:!bg-gold-300">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight !text-white sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-lg text-forest-100">{text}</p>
      </div>
    </section>
  );
}
