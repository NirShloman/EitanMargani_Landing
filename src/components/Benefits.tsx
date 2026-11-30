import { SectionHeader } from "@/components/SectionHeader";
import { siteContent } from "@/lib/content";
import { iconMap } from "@/lib/icons";
export function Benefits() {
  return (
    <section id="benefits" className="section benefits-section">
      <div className="container-page">
        <SectionHeader
          title="איך אנחנו עוזרים לכם לבחור חלק"
        />
        <div className="benefits-grid">
          {siteContent.benefits.items.map((item) => {
            const Icon = iconMap[item.icon];
            return (
              <article key={item.title} className="benefit-card">
                <div className="card-top">
                  <span className="icon-tile">
                    <Icon aria-hidden="true" />
                  </span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
