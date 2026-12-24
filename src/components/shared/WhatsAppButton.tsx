import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink(`Hi ${siteConfig.shortName}, I'd like to know more about your properties.`)}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-0 bottom-6 z-50 flex items-center gap-2 rounded-l-full border border-r-0 border-gold/50 bg-brand-900 py-3 pr-4 pl-5 text-sm font-medium text-white shadow-lg transition-colors hover:bg-brand-800 md:top-1/3 md:bottom-auto md:text-base"
    >
      Quick enquiry
      <WhatsAppIcon className="h-5 w-5 text-gold" />
    </a>
  );
}
