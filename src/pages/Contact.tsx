import { useState, type FormEvent } from "react";
import { AlertCircle, BadgeCheck, CheckCircle2, Clock, Loader2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import PageHero from "../components/PageHero";
import { mapsEmbedUrl, mapsLinkUrl, phones, primaryPhone, siteConfig, whatsappLink, whatsappPhones } from "../data/siteConfig";
import { useSeo } from "../lib/useSeo";

type Fields = { name: string; phone: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "success" | "error" | "not-configured";

const empty: Fields = { name: "", phone: "", email: "", subject: "", message: "" };

function validate(v: Fields): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  const digits = v.phone.replace(/[^\d]/g, "");
  if (digits.length < 7 || digits.length > 15 || !/^[+\d\s()-]+$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (v.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Please enter a subject.";
  if (v.message.trim().length < 10) e.message = "Please enter a message of at least 10 characters.";
  return e;
}

export default function Contact() {
  useSeo(
    "Contact Us | White Eagle Agricultural Services, Ado-Ekiti",
    "Contact White Eagle Agricultural Services & Farm Products at Temidire Lane 3, off Nova Road, Adebayo, Ado-Ekiti, Ekiti State. Call 08066081755 or 08034862504, or WhatsApp us.",
  );
  const [values, setValues] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");

  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const summary = `Name: ${values.name}\nPhone: ${values.phone}\nEmail: ${values.email}\nSubject: ${values.subject}\n\n${values.message}`;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (!siteConfig.formEndpoint) {
      setStatus("not-configured");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("success");
      setValues(empty);
    } catch {
      setStatus("error");
    }
  }

  const field = (id: keyof Fields, label: string, type = "text", autoComplete?: string, required = true) => (
    <div>
      <label htmlFor={`f-${id}`} className="mb-1.5 block text-sm font-medium">{label} {required ? <span className="text-red-600" aria-hidden="true">*</span> : <span className="text-xs font-normal text-charcoal-700/70">(optional)</span>}</label>
      <input
        id={`f-${id}`} name={id} type={type} autoComplete={autoComplete} value={values[id]} onChange={set(id)}
        aria-invalid={!!errors[id]} aria-describedby={errors[id] ? `e-${id}` : undefined} required={required}
        className={`input ${errors[id] ? "input-error" : ""}`}
      />
      {errors[id] && <p id={`e-${id}`} className="mt-1 text-sm text-red-600">{errors[id]}</p>}
    </div>
  );

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk about what you need." text="Send an enquiry, call us, or message us on WhatsApp." />


      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-semibold">Send an enquiry</h2>
            {status === "success" && (
              <div role="status" className="mt-5 flex gap-3 rounded-2xl bg-forest-50 p-5 text-forest-900">
                <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Thank you. Your message has been sent and we will get back to you.</p>
              </div>
            )}
            {status === "error" && (
              <div role="alert" className="mt-5 flex gap-3 rounded-2xl bg-red-50 p-5 text-red-800">
                <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                <p>Sorry, your message could not be sent. Please try again, or contact us on WhatsApp or by phone.</p>
              </div>
            )}
            {status === "not-configured" && (
              <div role="alert" className="mt-5 rounded-2xl bg-gold-300/30 p-5 text-forest-950">
                <div className="flex gap-3">
                  <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <p>Your details look good, but online form delivery is not switched on yet, so nothing has been sent. Please contact us by phone or WhatsApp using the options below.</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {whatsappPhones.map((p) => (
                    <a key={p.national} className="btn-whatsapp" target="_blank" rel="noopener noreferrer" href={whatsappLink(`Hello White Eagle Agricultural Services,\n\n${summary}`, p)}>
                      <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp {whatsappPhones.length > 1 ? p.display : ""}
                    </a>
                  ))}
                  <a className="btn-outline" href={`tel:${primaryPhone.tel}`}>
                    <Phone className="h-4 w-4" aria-hidden="true" /> Call {primaryPhone.display}
                  </a>
                </div>
              </div>
            )}

            <form onSubmit={onSubmit} noValidate className="mt-6 grid gap-5 sm:grid-cols-2">
              {field("name", "Full name", "text", "name")}
              {field("phone", "Phone number", "tel", "tel")}
              {field("email", "Email address", "email", "email", false)}
              {field("subject", "Subject")}
              <div className="sm:col-span-2">
                <label htmlFor="f-message" className="mb-1.5 block text-sm font-medium">Message <span className="text-red-600" aria-hidden="true">*</span></label>
                <textarea
                  id="f-message" name="message" rows={6} value={values.message} onChange={set("message")} required
                  aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined}
                  className={`input ${errors.message ? "input-error" : ""}`}
                />
                {errors.message && <p id="e-message" className="mt-1 text-sm text-red-600">{errors.message}</p>}
              </div>
              <div className="sm:col-span-2">
                <button type="submit" disabled={status === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
                  {status === "sending" ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Sending…</>) : "Send Enquiry"}
                </button>
              </div>
            </form>
          </div>

          <aside className="space-y-6 lg:col-span-2" aria-label="Contact details">
            <div className="rounded-3xl bg-cream-100 p-7">
              <h2 className="text-xl font-semibold">{siteConfig.name}</h2>
              <p className="mt-3 flex items-start gap-2 text-sm text-forest-900">
                <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                <span>CAC registered · {siteConfig.cac.number}</span>
              </p>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" aria-hidden="true" /><span>{siteConfig.address.line1}<br />{siteConfig.address.line2}<br />{siteConfig.address.line3}</span></li>
                {phones.map((p) => (
                  <li key={p.national} className="flex gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" aria-hidden="true" />
                    <a className="font-medium hover:underline" href={`tel:${p.tel}`}>{p.display}</a>
                  </li>
                ))}
                {siteConfig.email && (
                  <li className="flex gap-3"><Mail className="mt-0.5 h-5 w-5 shrink-0 text-forest-600" aria-hidden="true" /><a className="break-all font-medium hover:underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></li>
                )}
              </ul>
              {whatsappPhones.length > 0 && (
                <div className="mt-6 space-y-2">
                  {whatsappPhones.map((p) => (
                    <a key={p.national} href={whatsappLink(undefined, p)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp w-full">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp {p.display}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <div className="rounded-3xl border border-forest-900/10 p-7">
              <h2 className="flex items-center gap-2 text-xl font-semibold"><Clock className="h-5 w-5 text-gold-500" aria-hidden="true" /> Opening hours</h2>
              {siteConfig.hours.length > 0 ? (
                <dl className="mt-4 space-y-2 text-sm">
                  {siteConfig.hours.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4"><dt className="text-charcoal-700">{h.day}</dt><dd className="font-medium">{h.time}</dd></div>
                  ))}
                </dl>
              ) : (
                <p className="mt-3 text-sm text-charcoal-700">Please call or message us to confirm when to reach us.</p>
              )}
            </div>
          </aside>
        </div>

        <div className="container-x mt-14">
          <div className="overflow-hidden rounded-3xl border border-forest-900/10">
            <iframe title="Map showing White Eagle Agricultural Services location in Ado-Ekiti" src={mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full sm:h-96" />
          </div>
          <a href={mapsLinkUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-forest-700 hover:text-forest-900">
            <MapPin className="h-4 w-4" aria-hidden="true" /> Open in Google Maps
          </a>
        </div>
      </section>
    </>
  );
}
