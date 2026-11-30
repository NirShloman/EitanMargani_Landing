import { SectionHeader } from "@/components/SectionHeader";
import { siteContent } from "@/lib/content";
import { ChevronDown } from "@/lib/icons";
export function FAQ() {
  return (
    <section id="faq" className="section faq-section">
      <div className="container-page faq-layout">
        <div>
          <SectionHeader
            eyebrow="טוב לדעת"
            title="שאלות קטנות. תשובות ברורות."
            description="כל מה שכדאי לדעת לפני שמזמינים."
          />
          <a href="#contact" className="text-link">
            יש לכם שאלה אחרת? דברו איתנו <span aria-hidden="true">←</span>
          </a>
        </div>
        <div className="faq-list">
          {siteContent.faq.items.map((item) => (
            <details key={item.question} name="questions">
              <summary>
                <span>{item.question}</span>
                <ChevronDown aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
