import { ShareButton } from "@/components/ShareButton";
import { business, siteContent } from "@/lib/content";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/lib/icons";
const links = [
  {
    label: "Instagram",
    text: "מבט מקרוב על החלקים",
    href: business.social.instagram,
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    text: "חדשות ועדכונים מהעסק",
    href: business.social.facebook,
    Icon: FacebookIcon,
  },
  {
    label: "TikTok",
    text: "מכירים את החלקים בשטח",
    href: business.social.tiktok,
    Icon: TikTokIcon,
  },
];
export function MediaLinks() {
  return (
    <section id="media" className="community-section">
      <div className="container-page community-inner">
        <div>
          <span className="eyebrow">נשארים בקשר</span>
          <h2>{siteContent.media.title}</h2>
          <p>{siteContent.media.description}</p>
        </div>
        <div className="social-links">
          {links.map(({ label, text, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} — ${text}`}
            >
              <Icon aria-hidden="true" />
              <span>
                {label}
                <small>{text}</small>
              </span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
          <ShareButton />
        </div>
      </div>
    </section>
  );
}
