import { business, siteContent } from "@/lib/content";
import { getTelUrl, getWhatsappUrl } from "@/lib/links";
import { MessageIcon, PhoneIcon } from "@/lib/icons";
export function ActionButtons({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`action-buttons ${compact ? "compact" : ""}`}>
      <a
        href={getWhatsappUrl(business)}
        target="_blank"
        rel="noopener noreferrer"
        className="button button-primary"
      >
        <MessageIcon aria-hidden="true" />
        {siteContent.contact.whatsappButton}
      </a>
      <a
        href={getTelUrl(business.phoneRaw)}
        className="button button-dark-outline"
      >
        <PhoneIcon aria-hidden="true" />
        {siteContent.contact.phoneButton}
      </a>
    </div>
  );
}
