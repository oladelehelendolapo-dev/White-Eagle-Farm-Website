/**
 * CENTRAL SITE CONFIGURATION
 * Edit this file to update business details across the whole website.
 */

export interface Phone {
  national: string; // as dialled in Nigeria, e.g. 08066081755
  whatsapp: boolean; // true = show WhatsApp buttons for this number
  display: string;
  tel: string; // for tel: links
  wa: string; // for wa.me links
}

const toPhone = (national: string, whatsapp: boolean): Phone => ({
  national,
  whatsapp,
  display: `${national.slice(0, 4)} ${national.slice(4, 7)} ${national.slice(7)}`,
  tel: `+234${national.slice(1)}`,
  wa: `234${national.slice(1)}`,
});

/**
 * PHONE NUMBERS (confirmed by the business).
 * The second argument says whether the number is WhatsApp-enabled.
 * >>> TO CONFIRM: set to `false` for any number that is NOT on WhatsApp.
 *     WhatsApp buttons appear only for numbers marked `true`; the floating
 *     WhatsApp button and the product/service buttons use the FIRST `true` number.
 *     If every number is `false`, all WhatsApp buttons are hidden automatically.
 */
export const phones: Phone[] = [
  toPhone("08066081755", true),
  toPhone("08034862504", true),
];

export const primaryPhone = phones[0];
export const whatsappPhones = phones.filter((p) => p.whatsapp);
export const primaryWhatsApp: Phone | undefined = whatsappPhones[0];

export const siteConfig = {
  name: "White Eagle Agricultural Services & Farm Products",
  shortName: "White Eagle",
  tagline: "Agricultural Services & Farm Products",
  siteUrl: "https://www.example.com", // PLACEHOLDER: replace with your real domain after deploying

  cac: {
    body: "Corporate Affairs Commission (CAC)",
    number: "RC 8278878",
  },

  address: {
    line1: "Temidire Lane 3, off Nova Road",
    line2: "Adebayo, Ado-Ekiti",
    line3: "Ekiti State, Nigeria",
    full: "Temidire Lane 3, off Nova Road, Adebayo, Ado-Ekiti, Ekiti State, Nigeria",
  },

  /** No email address has been supplied. Add one (e.g. "info@yourdomain.com") and it will appear automatically. */
  email: "",

  /** No opening hours have been supplied. Add e.g. { day: "Monday – Friday", time: "…" } and a card will appear on the Contact page. */
  hours: [] as { day: string; time: string }[],

  /** Social links: leave href empty to hide. */
  social: [
    { label: "Facebook", href: "" },
    { label: "Instagram", href: "" },
    { label: "X (Twitter)", href: "" },
  ] as { label: string; href: string }[],

  /**
   * About page text. Only filled-in items are shown. None has been supplied yet,
   * so they are hidden. Add real text here when you have it.
   */
  about: {
    story: "",
    mission: "",
    vision: "",
  },

  /**
   * Contact form delivery. Create a free form at https://formspree.io (or similar)
   * and paste the endpoint here, e.g. "https://formspree.io/f/abcdwxyz".
   * While empty, the form validates input but will NOT pretend to send.
   */
  formEndpoint: "",

  whatsappDefaultMessage:
    "Hello White Eagle Agricultural Services, I am interested in your products/services. Please provide more information.",
};

export const whatsappLink = (
  message: string = siteConfig.whatsappDefaultMessage,
  phone: Phone | undefined = primaryWhatsApp,
) => (phone ? `https://wa.me/${phone.wa}?text=${encodeURIComponent(message)}` : "");

export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(siteConfig.address.full)}&output=embed`;
export const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.address.full)}`;

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/products", label: "Our Products" },
  { to: "/services", label: "Our Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];
