import { Link } from "react-router-dom";
import { BadgeCheck, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { mapsLinkUrl, navLinks, phones, siteConfig, whatsappLink, whatsappPhones } from "../data/siteConfig";

export default function Footer() {
  const socials = siteConfig.social.filter((s) => s.href);
  return (
    <footer className="bg-forest-950 text-forest-100">
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-forest-200">
            Fresh eggs, live chickens, turkeys and other poultry products, plus poultry defeathering. Based in Adebayo, Ado-Ekiti, Ekiti State.
          </p>
          <p className="mt-5 inline-flex items-start gap-2 rounded-xl border border-gold-400/40 bg-white/5 px-4 py-3 text-sm text-gold-300">
            <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Registered with the {siteConfig.cac.body}<br /><strong className="text-white">{siteConfig.cac.number}</strong></span>
          </p>
          {socials.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-3 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/20 px-4 py-2 hover:bg-white/10">{s.label}</a>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="font-display text-lg text-white">Explore</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((l) => (
              <li key={l.to}><Link to={l.to} className="text-forest-200 hover:text-gold-300">{l.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-lg text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm text-forest-200">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
              <a href={mapsLinkUrl} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">{siteConfig.address.full}</a>
            </li>
            {phones.map((p) => (
              <li key={p.national} className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={`tel:${p.tel}`} className="hover:text-gold-300">{p.display}</a>
              </li>
            ))}
            {siteConfig.email && (
              <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" /><a href={`mailto:${siteConfig.email}`} className="break-all hover:text-gold-300">{siteConfig.email}</a></li>
            )}
            {whatsappPhones.length > 0 && (
              <li className="flex gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-400" aria-hidden="true" />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-gold-300">Chat on WhatsApp</a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-forest-300">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved. · CAC {siteConfig.cac.number}
      </div>
    </footer>
  );
}
