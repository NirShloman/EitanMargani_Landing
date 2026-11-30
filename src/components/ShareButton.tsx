"use client";
import { useState } from "react";
import { business, siteContent } from "@/lib/content";
import { ShareIcon } from "@/lib/icons";
export function ShareButton() {
  const [status, setStatus] = useState("");
  async function handleShare() {
    const url = new URL(window.location.pathname, window.location.origin).href;
    const text = `${business.name} - ${business.tagline}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: business.name, text, url });
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError")
          return;
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("הקישור הועתק. אפשר להדביק ולשתף.");
    } catch {
      setStatus("אפשר להעתיק את כתובת הדף משורת הכתובת ולשתף.");
    }
  }
  return (
    <>
      <button type="button" onClick={handleShare} className="share-button">
        <ShareIcon aria-hidden="true" />
        {siteContent.media.shareButtonText}
        <span aria-hidden="true">↗</span>
      </button>
      <span role="status" className="share-status">
        {status}
      </span>
    </>
  );
}
