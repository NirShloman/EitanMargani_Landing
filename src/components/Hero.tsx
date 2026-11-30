import { PartFinder } from "@/components/PartFinder";
import { business } from "@/lib/content";
import { iconMap, PhoneIcon } from "@/lib/icons";
import { getTelUrl } from "@/lib/links";
export function Hero() {
  const Check = iconMap.check;
  return (
    <header id="top" className="hero">
      <div className="brake-drawing" aria-hidden="true">
        <div className="brake-rotor">
          {Array.from({ length: 24 }, (_, i) => (
            <i key={i} style={{ transform: `rotate(${i * 15}deg)` }} />
          ))}
          <span className="rotor-hub" />
        </div>
      </div>
      <div className="container-page hero-layout">
        <div className="hero-copy">
          <h1>
            החלק הנכון.
            <br />
            <span>בדיוק לרכב שלך.</span>
          </h1>
          <p className="hero-description">
            מחפשים חלק חילוף? שלחו מספר רכב או דגם ואת שם החלק,
            ונחזור אליכם עם התאמה, מחיר ואפשרויות אספקה.
          </p>
          <div className="hero-actions">
            <a href="#part-finder" className="button button-primary">
              בואו נמצא את החלק <span aria-hidden="true">←</span>
            </a>
            <a className="hero-phone" href={getTelUrl(business.phoneRaw)}>
              <PhoneIcon aria-hidden="true" /> מעדיפים לדבר?{" "}
              <bdi>{business.phoneDisplay}</bdi>
            </a>
          </div>
          <div className="hero-trust">
            {["התאמה לפי פרטי הרכב", "משלוח לכל הארץ", "שירות אישי"].map(
              (text) => (
                <span key={text}>
                  <Check aria-hidden="true" />
                  {text}
                </span>
              ),
            )}
          </div>
        </div>
        <PartFinder />
      </div>
      <div className="hero-compatibility">
        <p className="container-page">
          אנחנו מספקים חלקי חילוף לדגמים נבחרים של סקודה, פולקסווגן, אאודי
          וסיאט.
        </p>
      </div>
    </header>
  );
}
