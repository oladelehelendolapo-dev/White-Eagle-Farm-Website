import PageHero from "../components/PageHero";
import ServiceFeature from "../components/ServiceFeature";
import CtaBand from "../components/CtaBand";
import { services } from "../data/services";
import { useSeo } from "../lib/useSeo";

const steps = [
  { n: "1", title: "Call or message us", text: "Use either phone number, WhatsApp or the contact form." },
  { n: "2", title: "Tell us what you need", text: "Let us know the type and number of birds you would like defeathered." },
  { n: "3", title: "Get our response", text: "We will reply with the details you need." },
];

export default function Services() {
  useSeo(
    "Poultry Defeathering in Ado-Ekiti | White Eagle Agricultural Services",
    "White Eagle Agricultural Services defeathers poultry birds for customers in Ado-Ekiti, Ekiti State. Call or WhatsApp to enquire.",
  );
  return (
    <>
      <PageHero eyebrow="Our Service" title="Poultry defeathering for customers." text="White Eagle Agricultural Services defeathers poultry birds for customers in Ado-Ekiti and the surrounding area." />
      <section className="section">
        <div className="container-x space-y-8">
          {services.map((s) => <ServiceFeature key={s.id} service={s} />)}
        </div>
      </section>
      <section className="section bg-cream-100">
        <div className="container-x">
          <p className="eyebrow">How to Enquire</p>
          <h2 className="h-section">Three simple steps</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="rounded-2xl bg-white p-7 shadow-card">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 font-display text-lg text-gold-300">{s.n}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-charcoal-700">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
