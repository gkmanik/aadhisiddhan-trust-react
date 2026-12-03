import React, { useEffect, useRef, useState } from "react";

let translatorPromise;
function loadTranslator() {
  if (window.google?.translate?.TranslateElement) return Promise.resolve();
  if (!translatorPromise) {
    translatorPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      const timer = window.setTimeout(() => reject(new Error("Translator timed out")), 15000);
      window.initializeTrustTranslator = () => {
        window.clearTimeout(timer);
        resolve();
      };
      script.src = "https://translate.google.com/translate_a/element.js?cb=initializeTrustTranslator";
      script.async = true;
      script.onerror = () => {
        window.clearTimeout(timer);
        reject(new Error("Translator could not load"));
      };
      document.head.appendChild(script);
    });
  }
  return translatorPromise;
}

export default function GoogleTranslate() {
  const container = useRef(null);
  const initialized = useRef(false);
  const [status, setStatus] = useState("loading");
  useEffect(() => {
    let active = true;
    // Google reads this cookie on startup. Preserve subsequent language choices.
    if (!document.cookie.split(";").some(cookie => cookie.trim().startsWith("googtrans="))) {
      document.cookie = "googtrans=/en/ta; path=/; SameSite=Lax";
    }
    loadTranslator().then(() => {
      if (!active || !container.current || initialized.current) return;
      new window.google.translate.TranslateElement({
        pageLanguage: "en",
        includedLanguages: "en,ta,hi,te,ml,kn,bn,mr,gu,pa,ur,fr,de,es,ar",
        autoDisplay: false,
      }, container.current.id);
      initialized.current = true;
      setStatus("ready");
    }).catch(() => {
      if (active) setStatus("error");
    });
    return () => { active = false; };
  }, []);
  return <div className="google-translate notranslate" translate="no">
    <span className="google-translate-label">Google Translate</span>
    <div id="google_translate_element" ref={container} />
    {status === "loading" && <span role="status">Loading languages...</span>}
    {status === "error" && <p role="alert">Google Translate could not load. Refresh the page or use your browser's Translate option.</p>}
  </div>;
}
