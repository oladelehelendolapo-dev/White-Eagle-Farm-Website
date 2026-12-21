import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, phones, siteConfig } from "../data/siteConfig";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-full px-3 py-2 text-sm font-medium transition ${
      isActive ? "bg-forest-50 text-forest-800" : "text-charcoal-700 hover:text-forest-700"
    }`;

  return (
    <header className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-card" : "border-b border-forest-900/5"}`}>
      <div className="hidden bg-forest-900 text-xs text-forest-100 sm:block">
        <div className="container-x flex h-9 items-center justify-between">
          <span>CAC Registered · {siteConfig.cac.number}</span>
          <span className="flex items-center gap-5">
            {phones.map((p) => (
              <a key={p.national} href={`tel:${p.tel}`} className="inline-flex items-center gap-1.5 hover:text-gold-300">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" /> {p.display}
              </a>
            ))}
          </span>
        </div>
      </div>

      <div className="container-x flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="White Eagle home"><Logo /></Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkClass}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn-primary hidden sm:inline-flex">Make an Enquiry</Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-forest-800 hover:bg-forest-50 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-forest-900/10 bg-white lg:hidden">
          <div className="container-x flex flex-col gap-1 py-4">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-3 text-base font-medium ${isActive ? "bg-forest-50 text-forest-800" : "text-charcoal-800"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn-primary mt-3">Make an Enquiry</Link>
            {phones.map((p) => (
              <a key={p.national} href={`tel:${p.tel}`} className="btn-outline">
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {p.display}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
