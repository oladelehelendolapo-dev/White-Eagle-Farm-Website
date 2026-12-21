import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import SmartImage from "./SmartImage";
import { iconMap } from "../lib/icons";
import { phones, primaryWhatsApp, whatsappLink } from "../data/siteConfig";
import type { Service } from "../data/services";

export default function ServiceFeature({ service }: { service: Service }) {
  const Icon = iconMap[service.icon] ?? iconMap.feather;
  const msg = `Hello White Eagle Agricultural Services, I am interested in your ${service.title.toLowerCase()} service. Please provide more information.`;
  return (
    <article className="grid items-center gap-8 overflow-hidden rounded-3xl border border-forest-900/5 bg-white shadow-card lg:grid-cols-2">
      <SmartImage src={service.image} variant={service.illustration} alt={`${service.title} service by White Eagle, Ado-Ekiti`} className="aspect-[4/3] w-full lg:aspect-auto lg:h-full lg:min-h-[420px]" />
      <div className="p-7 sm:p-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-forest-50 text-forest-700">
          <Icon className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-3xl font-semibold">{service.title}</h3>
        <p className="mt-3 text-lg leading-relaxed text-charcoal-700">{service.description}</p>
        <p className="mt-4 text-sm leading-relaxed text-charcoal-700">
          To enquire, call or message us and tell us the type and number of birds you would like defeathered.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          {primaryWhatsApp ? (
            <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> Enquire on WhatsApp
            </a>
          ) : (
            <Link to="/contact" className="btn-primary">Make an Enquiry</Link>
          )}
          {phones.map((p) => (
            <a key={p.national} href={`tel:${p.tel}`} className="btn-outline">
              <Phone className="h-4 w-4" aria-hidden="true" /> {p.display}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}
