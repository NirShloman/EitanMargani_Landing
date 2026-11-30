import { business } from "@/lib/content";
import { getTelUrl } from "@/lib/links";
import { PhoneIcon } from "@/lib/icons";
export function FloatingCTA() {
  return (
    <div className="mobile-action-bar">
      <a href="#part-finder" className="button button-primary">
        מצאו לי את החלק <span aria-hidden="true">←</span>
      </a>
      <a
        className="mobile-call"
        href={getTelUrl(business.phoneRaw)}
        aria-label="התקשרות לעסק"
      >
        <PhoneIcon aria-hidden="true" />
      </a>
    </div>
  );
}
