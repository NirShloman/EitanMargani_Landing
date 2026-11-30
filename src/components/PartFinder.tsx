"use client";
import { useState, type FormEvent } from "react";
import { business } from "@/lib/content";
import { iconMap, MessageIcon } from "@/lib/icons";
import { getWhatsappUrl } from "@/lib/links";
export function PartFinder() {
  const [mode, setMode] = useState<"plate" | "model">("plate");
  const [vehicle, setVehicle] = useState("");
  const [part, setPart] = useState("");
  const [error, setError] = useState("");
  const Car = iconMap.car;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mode === "plate" && !/^\d{7,8}$/.test(vehicle.replace(/[\s-]/g, ""))) {
      setError("יש להזין מספר רכב בן 7 או 8 ספרות, או לבחור בפרטי דגם.");
      document.getElementById("vehicle")?.focus();
      return;
    }
    if (!vehicle.trim() || !part.trim()) {
      setError("יש למלא את פרטי הרכב ואת החלק המבוקש.");
      return;
    }
    const text = `שלום, אשמח להתאמת חלק לרכב.\n${mode === "plate" ? "מספר רכב" : "דגם ושנתון"}: ${vehicle.trim()}\nהחלק המבוקש: ${part.trim()}\nאשמח לקבל מחיר ואפשרויות אספקה.`;
    setError("");
    window.location.assign(
      getWhatsappUrl({ ...business, whatsappMessage: text }),
    );
  }
  return (
    <div id="part-finder" className="finder-card">
      <div className="finder-top">
        <span className="icon-tile">
          <Car aria-hidden="true" />
        </span>
        <span className="small-label">
          מתחילים כאן <span aria-hidden="true">↙</span>
        </span>
      </div>
      <h2>איזה חלק אתם מחפשים?</h2>
      <p className="finder-description">כמה פרטים, ואנחנו נמשיך מכאן.</p>
      <form onSubmit={submit}>
        <fieldset className="finder-modes">
          <legend className="sr-only">איך תרצו לזהות את הרכב?</legend>
          {(
            [
              ["plate", "לפי מספר רכב"],
              ["model", "לפי דגם ושנתון"],
            ] as const
          ).map(([value, label]) => (
            <label key={value} className={mode === value ? "selected" : ""}>
              <input
                type="radio"
                name="vehicle-mode"
                value={value}
                checked={mode === value}
                onChange={() => {
                  setMode(value);
                  setVehicle("");
                  setError("");
                }}
              />
              {label}
            </label>
          ))}
        </fieldset>
        <label className="field-label" htmlFor="vehicle">
          {mode === "plate" ? "מספר הרכב שלכם" : "דגם הרכב ושנת הייצור"}
        </label>
        <input
          id="vehicle"
          name="vehicle"
          dir={mode === "plate" ? "ltr" : "rtl"}
          inputMode={mode === "plate" ? "numeric" : "text"}
          placeholder={
            mode === "plate" ? "123-45-678" : "לדוגמה: סקודה אוקטביה 2020"
          }
          value={vehicle}
          maxLength={mode === "plate" ? 12 : 100}
          required
          aria-invalid={!!error}
          aria-describedby={error ? "finder-error" : undefined}
          onChange={(e) => {
            setVehicle(e.target.value);
            setError("");
          }}
        />
        <label className="field-label" htmlFor="part">
          מה צריך להחליף?
        </label>
        <input
          id="part"
          name="part"
          placeholder="לדוגמה: רפידות בלם, מצבר או פנס"
          value={part}
          maxLength={200}
          required
          onChange={(e) => {
            setPart(e.target.value);
            setError("");
          }}
        />
        <div className="part-suggestions" aria-label="חלקים נפוצים">
          {["בלמים", "פילטרים ושמנים", "מצבר", "פנסים"].map((text) => (
            <button
              type="button"
              key={text}
              aria-pressed={part === text}
              onClick={() => {
                setPart(text);
                setError("");
              }}
            >
              {text}
            </button>
          ))}
        </div>
        {error && (
          <p id="finder-error" role="alert" className="field-error">
            {error}
          </p>
        )}
        <button type="submit" className="button button-primary finder-submit">
          <MessageIcon aria-hidden="true" />
          המשך ל־WhatsApp <span aria-hidden="true">↗</span>
        </button>
        <p className="finder-note">
          ב־WhatsApp תוכלו לערוך את ההודעה ולצרף תמונה לפני השליחה.
        </p>
      </form>
    </div>
  );
}
