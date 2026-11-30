import { SectionHeader } from "@/components/SectionHeader";
import { business, promotionsContent } from "@/lib/content";
import { MessageIcon, iconMap } from "@/lib/icons";
import { getWhatsappUrl } from "@/lib/links";
const icons = [iconMap.disc, iconMap.gauge, iconMap.battery, iconMap.spark];
export function Promotions() {
  return (
    <section id="promotions" className="section promotions-section">
      <div className="container-page">
        <div className="section-title-row">
          <SectionHeader
            title="חלקים נבחרים. מחירי יבואן."
            description="מצאתם מה שחיפשתם? שלחו לנו את פרטי הרכב ונבדוק התאמה."
          />
          <a className="text-link" href="#part-finder">
            צריכים חלק אחר? <span aria-hidden="true">←</span>
          </a>
        </div>
        <div className="promotions-grid">
          {promotionsContent.items.map((promo, index) => {
            const Icon = icons[index % icons.length];
            return (
              <article key={promo.title} className="promo-card">
                <div className="promo-visual">
                  <span className="promo-category">
                    {
                      [
                        "מערכת בלימה",
                        "טיפול תקופתי",
                        "חשמל לרכב",
                        "תאורה ואביזרים",
                      ][index % 4]
                    }
                  </span>
                  <Icon aria-hidden="true" />
                </div>
                <div className="promo-content">
                  <h3>{promo.title}</h3>
                  <p>{promo.description}</p>
                  <div className="promo-price">{promo.price}</div>
                  <a
                    href={getWhatsappUrl({
                      ...business,
                      whatsappMessage: `שלום, אני מתעניין במבצע ״${promo.title}״. אשמח לבדוק התאמה ומחיר לרכב שלי.`,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="button button-outline"
                  >
                    <MessageIcon aria-hidden="true" /> בירור התאמה ומחיר{" "}
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
        <p className="section-note">
          המחיר והזמינות הסופיים יימסרו לאחר בדיקת התאמה לרכב.
        </p>
      </div>
    </section>
  );
}
