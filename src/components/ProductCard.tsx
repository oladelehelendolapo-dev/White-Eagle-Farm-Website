import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import SmartImage from "./SmartImage";
import { primaryPhone, primaryWhatsApp, whatsappLink } from "../data/siteConfig";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  const msg = `Hello White Eagle Agricultural Services, I would like to enquire about ${product.name}. Please provide more information.`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-forest-900/5 bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden">
        <SmartImage src={product.image} variant={product.illustration} alt={`${product.name} from White Eagle, Ado-Ekiti`} className="h-full w-full transition duration-500 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-forest-800">{product.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl font-semibold">{product.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal-700">{product.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {primaryWhatsApp ? (
            <a href={whatsappLink(msg)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp flex-1 px-4">
              <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp
            </a>
          ) : (
            <Link to="/contact" className="btn-primary flex-1 px-4">Enquire</Link>
          )}
          <a href={`tel:${primaryPhone.tel}`} aria-label={`Call ${primaryPhone.display} about ${product.name}`} className="btn-outline flex-1 px-4">
            <Phone className="h-4 w-4" aria-hidden="true" /> Call
          </a>
        </div>
      </div>
    </article>
  );
}
