"use client";
import { useRef, useState } from "react";
import { business, siteContent } from "@/lib/content";
export function NavBar() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <nav
      className="site-nav"
      aria-label="ניווט ראשי"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          menuButton.current?.focus();
        }
      }}
    >
      <div className="container-page nav-inner">
        <a href="#top" className="wordmark" onClick={() => setOpen(false)}>
          <img src="/images/margani-car.svg" width="339" height="59" alt="" />
          <span>
            <strong>{business.shortName}</strong>
            <small>יבוא ושיווק חלקי חילוף לרכב</small>
          </span>
        </a>
        <div className="desktop-links">
          {siteContent.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <a href="#part-finder" className="button button-primary nav-cta">
          התאמת חלק <span aria-hidden="true">←</span>
        </a>
        <button
          ref={menuButton}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls={open ? "mobile-navigation" : undefined}
          aria-label={open ? "סגירת תפריט" : "פתיחת תפריט"}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>
      {open && (
        <div id="mobile-navigation" className="mobile-links">
          {siteContent.navigation.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
