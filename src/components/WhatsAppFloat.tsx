import { MessageCircle } from "lucide-react";
import { primaryWhatsApp, whatsappLink } from "../data/siteConfig";

export default function WhatsAppFloat() {
  if (!primaryWhatsApp) return null;
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with White Eagle on WhatsApp"
      className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#1faa59] text-white shadow-lg transition hover:scale-105 hover:bg-[#188a49] sm:h-auto sm:w-auto sm:gap-2 sm:px-5 sm:py-3"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="hidden text-sm font-semibold sm:inline">Chat on WhatsApp</span>
    </a>
  );
}
