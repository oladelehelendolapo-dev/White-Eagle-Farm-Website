import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { phones, primaryWhatsApp, whatsappLink } from "../data/siteConfig";

export default function CtaBand() {
  return (
    <section className="bg-forest-800 py-16 text-white sm:py-20">
      <div className="container-x flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight !text-white sm:text-4xl">
            Looking for Quality Poultry Products or Poultry Defeathering?
          </h2>
          <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-forest-100">
            {phones.map((p) => (
              <a key={p.national} href={`tel:${p.tel}`} className="inline-flex items-center gap-2 font-medium hover:text-gold-300">
                <Phone className="h-4 w-4" aria-hidden="true" /> {p.display}
              </a>
            ))}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link to="/contact" className="btn-gold">Get in Touch Today</Link>
          {primaryWhatsApp && (
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn-light">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp Us
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
