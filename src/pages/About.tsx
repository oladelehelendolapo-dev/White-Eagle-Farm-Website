import { BadgeCheck, Egg, Feather, MapPin } from "lucide-react";
import PageHero from "../components/PageHero";
import SmartImage from "../components/SmartImage";
import CtaBand from "../components/CtaBand";
import { siteConfig } from "../data/siteConfig";
import { useSeo } from "../lib/useSeo";

export default function About() {
  useSeo(
    "About Us | White Eagle Agricultural Services, Ado-Ekiti (CAC RC 8278878)",
    "White Eagle Agricultural Services & Farm Products is a CAC-registered poultry business in Adebayo, Ado-Ekiti, Ekiti State, Nigeria.",
  );
  const { story, mission, vision } = siteConfig.about;
  const statements = [
    { title: "Our Story", text: story },
    { title: "Our Mission", text: mission },
    { title: "Our Vision", text: vision },
  ].filter((s) => s.text.trim());

  return (
    <>
      <PageHero eyebrow="About Us" title="A poultry and agricultural business in Ado-Ekiti." text="White Eagle Agricultural Services & Farm Products is based in Adebayo, Ado-Ekiti, Ekiti State." />

      <section className="section">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <SmartImage src="/images/about-1.jpg" variant="chicken" alt="A chicken from White Eagle" className="aspect-[4/3] w-full rounded-3xl" />
          <div>
            <p className="eyebrow">Who We Are</p>
            <h2 className="h-section">Company introduction</h2>
            <p className="mt-5 leading-relaxed text-charcoal-700">
              White Eagle Agricultural Services &amp; Farm Products supplies fresh eggs, live chickens, turkeys and other poultry products, and offers poultry defeathering for customers.
            </p>
            <p className="mt-4 flex gap-2 leading-relaxed text-charcoal-700">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-forest-600" aria-hidden="true" />
              <span>{siteConfig.address.full}</span>
            </p>

            <div className="mt-7 flex items-start gap-4 rounded-2xl border border-gold-400/50 bg-cream-100 p-5">
              <BadgeCheck className="h-8 w-8 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-gold-600">Registered Business</p>
                <p className="mt-1 font-medium text-forest-900">Registered with the {siteConfig.cac.body}</p>
                <p className="font-display text-xl font-semibold text-forest-900">Registration Number: {siteConfig.cac.number}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-cream-100">
        <div className="container-x">
          <p className="eyebrow">What We Do</p>
          <h2 className="h-section">Our products and service</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-card">
              <Egg className="h-8 w-8 text-gold-500" aria-hidden="true" />
              <h3 className="mt-4 text-2xl font-semibold">Poultry Products</h3>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-charcoal-700">
                <li>Fresh eggs</li>
                <li>Live chickens</li>
                <li>Turkeys</li>
                <li>Other poultry products</li>
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-8 shadow-card">
              <Feather className="h-8 w-8 text-gold-500" aria-hidden="true" />
              <h3 className="mt-4 text-2xl font-semibold">Poultry Defeathering</h3>
              <p className="mt-3 text-charcoal-700">We defeather poultry birds for customers.</p>
            </div>
          </div>
        </div>
      </section>

      {statements.length > 0 && (
        <section className="section">
          <div className="container-x grid gap-6 md:grid-cols-3">
            {statements.map((s) => (
              <div key={s.title} className="rounded-3xl border border-forest-900/10 p-8">
                <h2 className="text-2xl font-semibold">{s.title}</h2>
                <p className="mt-3 leading-relaxed text-charcoal-700">{s.text}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
