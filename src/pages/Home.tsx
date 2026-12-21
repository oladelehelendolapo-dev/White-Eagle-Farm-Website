import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Egg, Feather, MapPin, Phone } from "lucide-react";
import SmartImage from "../components/SmartImage";
import Illustration from "../components/Illustration";
import ProductCard from "../components/ProductCard";
import ServiceFeature from "../components/ServiceFeature";
import CtaBand from "../components/CtaBand";
import { products } from "../data/products";
import { services } from "../data/services";
import { galleryItems } from "../data/gallery";
import { primaryPhone, siteConfig } from "../data/siteConfig";
import { useSeo } from "../lib/useSeo";

const strengths = [
  { icon: BadgeCheck, title: "CAC-Registered", text: `Registered with the ${siteConfig.cac.body}, ${siteConfig.cac.number}.` },
  { icon: Egg, title: "Poultry Products", text: "Fresh eggs, live chickens, turkeys and other poultry products." },
  { icon: Feather, title: "Poultry Defeathering", text: "We defeather poultry birds for customers." },
  { icon: Phone, title: "Easy to Reach", text: "Call or WhatsApp us directly to make an enquiry." },
  { icon: MapPin, title: "Based in Ado-Ekiti", text: "Find us at Adebayo, Ado-Ekiti, Ekiti State." },
];

export default function Home() {
  useSeo(
    "White Eagle Agricultural Services & Farm Products | Eggs, Poultry & Defeathering in Ado-Ekiti",
    "Fresh eggs, live chickens, turkeys and poultry defeathering in Ado-Ekiti, Ekiti State, Nigeria. CAC-registered (RC 8278878). Call or WhatsApp to enquire.",
  );

  const [heroPhoto, setHeroPhoto] = useState<"loading" | "ok" | "missing">("loading");
  useEffect(() => {
    const img = new Image();
    img.onload = () => setHeroPhoto("ok");
    img.onerror = () => setHeroPhoto("missing");
    img.src = "/images/hero.jpg";
  }, []);

  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-br from-forest-950 via-forest-900 to-forest-800 text-white">
        {heroPhoto === "ok" ? (
          <>
            <img src="/images/hero.jpg" alt="White Eagle poultry in Ado-Ekiti, Ekiti State" className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950/90 via-forest-900/70 to-forest-900/30" aria-hidden="true" />
          </>
        ) : (
          <svg className="absolute inset-0 -z-10 h-full w-full opacity-[.07]" aria-hidden="true">
            <defs>
              <pattern id="home-rows" width="36" height="36" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
                <path d="M0 18h36" stroke="#fff" strokeWidth="1.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#home-rows)" />
          </svg>
        )}
        <div className="container-x grid min-h-[78vh] items-center gap-10 py-20 lg:grid-cols-2">
          <div className="animate-fade-up">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold-300/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-300">
              <BadgeCheck className="h-4 w-4" aria-hidden="true" /> CAC Registered · {siteConfig.cac.number}
            </p>
            <h1 className="text-4xl font-semibold leading-[1.1] !text-white sm:text-6xl">
              Quality Poultry Products. <span className="text-gold-300">Dependable Poultry Defeathering.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-forest-100">
              Fresh eggs, live chickens, turkeys and other poultry products, and poultry defeathering for customers, from Adebayo, Ado-Ekiti.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/products" className="btn-gold">Explore Our Products <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <a href={`tel:${primaryPhone.tel}`} className="btn-light"><Phone className="h-4 w-4" aria-hidden="true" /> Call {primaryPhone.display}</a>
            </div>
          </div>
          {heroPhoto === "missing" && (
            <div className="hidden aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl lg:block" aria-hidden="true">
              <Illustration variant="hero" />
            </div>
          )}
        </div>
      </section>

      {/* Intro */}
      <section className="section bg-white">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Welcome</p>
            <h2 className="h-section">White Eagle Agricultural Services &amp; Farm Products</h2>
            <p className="mt-5 leading-relaxed text-charcoal-700">
              White Eagle is a CAC-registered agricultural business in Adebayo, Ado-Ekiti. We supply fresh eggs, live chickens, turkeys and other poultry products, and we defeather poultry birds for customers.
            </p>
            <p className="mt-4 leading-relaxed text-charcoal-700">
              To find out about availability or to arrange poultry defeathering, call or message us.
            </p>
            <Link to="/about" className="btn-outline mt-7">Learn More About Us</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <SmartImage src="/images/about-1.jpg" variant="chicken" alt="A chicken from White Eagle" className="aspect-[3/4] w-full rounded-2xl" />
            <SmartImage src="/images/about-2.jpg" variant="eggs" alt="Fresh eggs from White Eagle" className="mt-10 aspect-[3/4] w-full rounded-2xl" />
          </div>
        </div>
      </section>

      {/* Products */}
      <section className="section bg-cream-100">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Our Products</p>
              <h2 className="h-section">Poultry Products</h2>
              <p className="mt-2 text-sm text-charcoal-700/80">Call or WhatsApp us to confirm availability.</p>
            </div>
            <Link to="/products" className="btn-outline">View Product Catalogue</Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Service */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="mb-10">
            <p className="eyebrow">Our Service</p>
            <h2 className="h-section">Poultry Defeathering</h2>
          </div>
          <div className="space-y-8">
            {services.map((s) => <ServiceFeature key={s.id} service={s} />)}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section bg-forest-900 text-white">
        <div className="container-x">
          <p className="eyebrow !text-gold-300 before:!bg-gold-300">Why Choose Us</p>
          <h2 className="h-section max-w-xl !text-white">Why choose White Eagle</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {strengths.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:bg-white/10">
                <Icon className="h-7 w-7 text-gold-300" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-semibold !text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-forest-200">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-white">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Gallery</p>
              <h2 className="h-section">Our Poultry &amp; Services</h2>
            </div>
            <Link to="/gallery" className="btn-outline">Open Gallery</Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {galleryItems.slice(0, 4).map((g, i) => (
              <Link key={g.src} to="/gallery" aria-label={`View gallery: ${g.caption}`} className={`group overflow-hidden rounded-2xl ${i === 0 ? "md:col-span-2 md:row-span-2" : ""}`}>
                <SmartImage src={g.src} variant={g.illustration} alt={g.alt} className="aspect-square h-full w-full transition duration-500 group-hover:scale-105" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
