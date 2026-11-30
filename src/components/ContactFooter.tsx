import { ActionButtons } from "@/components/ActionButtons";
import { business } from "@/lib/content";
import { getMailUrl, getTelUrl } from "@/lib/links";
import { MapPinIcon, iconMap } from "@/lib/icons";
export function ContactFooter() {
  const Clock = iconMap.clock;
  return (
    <footer id="contact" className="contact-footer">
      <div className="container-page">
        <div className="contact-lead">
          <div>
            <span className="eyebrow">החלק הבא שלכם מתחיל בשיחה</span>
            <h2>
              הרכב שלכם.
              <br />
              <span>השירות שלנו.</span>
            </h2>
            <p>מספר רכב, דגם או תמונה — שלחו לנו ונמצא יחד את החלק המתאים.</p>
          </div>
          <ActionButtons />
        </div>
        <div className="contact-grid">
          <div>
            <h3>איתן מרגאני</h3>
            <p>יבוא ושיווק חלקי חילוף לרכב</p>
            <a href={getTelUrl(business.phoneRaw)} className="contact-phone">
              <bdi>{business.phoneDisplay}</bdi>
            </a>
            <a className="email-link" href={getMailUrl(business.email)}>
              {business.email}
            </a>
          </div>
          <div>
            <h3>
              <Clock aria-hidden="true" /> שעות פעילות
            </h3>
            {business.hours.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <div>
            <h3>
              <MapPinIcon aria-hidden="true" /> קופצים אלינו?
            </h3>
            <p>{business.address}</p>
            <div className="map-links">
              <a
                href={business.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                ניווט ב־Waze ↗
              </a>
              <a
                href={business.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps ↗
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{business.name}</span>
          <span>התאמה מדויקת. קשר אישי. דרך פשוטה.</span>
          <span>{business.blessing}</span>
        </div>
      </div>
    </footer>
  );
}
