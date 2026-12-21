# White Eagle Agricultural Services & Farm Products: Website

React + TypeScript + Tailwind CSS + React Router + Lucide icons (built with Vite).
Business: CAC-registered (RC 8278878) poultry business in Adebayo, Ado-Ekiti. Products: fresh eggs, live chickens, turkeys, other poultry products. Service: poultry defeathering.

## Run locally (Node.js 18+)
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into /dist
npm run preview    # test the production build
```

## Where to edit
| File | Controls |
|---|---|
| `src/data/siteConfig.ts` | Phone numbers, **which numbers are WhatsApp-enabled**, CAC number, address, email, hours, social links, About text, form endpoint, domain |
| `src/data/products.ts` | Product catalogue (no prices or stock shown) |
| `src/data/services.ts` | Services (currently poultry defeathering only) |
| `src/data/gallery.ts` | Gallery items |

### Confirm WhatsApp numbers
In `siteConfig.ts`, each phone is listed with `true`/`false` for WhatsApp:
```ts
export const phones = [
  toPhone("08066081755", true),
  toPhone("08034862504", true),
];
```
Set `false` for any number that is not on WhatsApp. The floating button and the product/service WhatsApp buttons use the first `true` number; the Contact page lists every `true` number. If all are `false`, WhatsApp buttons disappear automatically.

### Items intentionally left empty (not supplied)
- **Email**: set `email` in `siteConfig.ts`; it then appears in the footer and Contact page.
- **Opening hours**: fill `hours`; a schedule then appears on the Contact page.
- **Company story / mission / vision**: fill `about` in `siteConfig.ts`; the section appears on About Us.
- **Social links**, **domain** (`siteUrl`).

### Photos
Drop real photos into `public/images/` (file names in the README.txt there). Until a photo exists, a matching illustration is shown. Replace these with your own photos of your eggs, birds and defeathering work for the best result.

## Contact form
No backend exists, so the form validates but cannot send by itself. It never shows a fake success: until configured it says nothing was sent and offers Call / WhatsApp buttons. To activate: create a free form at formspree.io (or Getform / Web3Forms), paste the endpoint into `formEndpoint` in `siteConfig.ts`, rebuild.

## Orders and inventory
Customers enquire by phone, WhatsApp or the form. There is no online checkout or stock management (that would need a backend and a payment provider such as Paystack/Flutterwave).

## Deploy
Build output is `dist/`. SPA redirect files are included (`public/_redirects` for Netlify/Cloudflare, `vercel.json` for Vercel).
- **Netlify / Cloudflare Pages / Vercel:** connect the repo (or drag-and-drop `dist/` on Netlify). Build command `npm run build`, output directory `dist`.
- **cPanel / traditional hosting:** upload the contents of `dist/` to `public_html` and add a rewrite rule sending all paths to `index.html`.
After deploying, set `siteUrl`, create a Google Business Profile for the Adebayo address, and submit the site to Google Search Console for local visibility. Structured data (phone, address) is already in `index.html`.
