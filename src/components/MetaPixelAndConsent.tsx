import { useEffect, useState } from "react";
import { useRouterState } from "@tanstack/react-router";

const META_PIXEL_ID = "30155802824025204";
const CONSENT_STORAGE_KEY = "sjm_cookie_consent_v1";

type ConsentState = "unset" | "accepted" | "rejected";

declare global {
  interface Window {
    fbq?: ((...args: unknown[]) => void) & {
      callMethod?: (...args: unknown[]) => void;
      queue?: unknown[];
      loaded?: boolean;
      version?: string;
      push?: (...args: unknown[]) => void;
    };
    _fbq?: unknown;
  }
}

function initAndTrackMetaPixel() {
  if (typeof window === "undefined") return;

  if (!window.fbq) {
    const n: NonNullable<Window["fbq"]> = function (...args: unknown[]) {
      if (n.callMethod) {
        n.callMethod(...args);
      } else {
        (n.queue = n.queue || []).push(args);
      }
    };
    if (!window._fbq) window._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    window.fbq = n;
  }

  if (!document.getElementById("sjm-meta-pixel-script")) {
    const script = document.createElement("script");
    script.id = "sjm-meta-pixel-script";
    script.async = true;
    script.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(script);
    window.fbq("init", META_PIXEL_ID);
  } else {
    window.fbq("consent", "grant");
  }

  window.fbq("track", "PageView");
}

function revokeMetaPixelConsent() {
  if (typeof window !== "undefined" && typeof window.fbq === "function") {
    window.fbq("consent", "revoke");
  }
}

export function MetaPixelAndConsent() {
  const [consent, setConsent] = useState<ConsentState>("unset");
  const [isBannerOpen, setIsBannerOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (saved === "accepted" || saved === "rejected") {
        setConsent(saved);
        setIsBannerOpen(false);
      } else {
        setConsent("unset");
        setIsBannerOpen(true);
      }
    } catch {
      setIsBannerOpen(true);
    }

    const openHandler = () => setIsBannerOpen(true);
    const clickHandler = (ev: MouseEvent) => {
      const target = ev.target as HTMLElement | null;
      if (target?.closest("[data-cookie-settings]")) {
        ev.preventDefault();
        setIsBannerOpen(true);
      }
    };
    window.addEventListener("sjm-open-cookie-banner", openHandler);
    document.addEventListener("click", clickHandler);
    return () => {
      window.removeEventListener("sjm-open-cookie-banner", openHandler);
      document.removeEventListener("click", clickHandler);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cookie-banner-open", isBannerOpen);
    return () => {
      document.body.classList.remove("cookie-banner-open");
    };
  }, [isBannerOpen]);

  useEffect(() => {
    if (consent === "accepted") {
      initAndTrackMetaPixel();
    } else if (consent === "rejected") {
      revokeMetaPixelConsent();
    }
  }, [consent, pathname]);

  const handleChoice = (choice: "accepted" | "rejected") => {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures in private browsing
    }
    setConsent(choice);
    setIsBannerOpen(false);
  };

  if (!isBannerOpen) return null;

  return (
    <aside className="sjm-cookie-banner" aria-label="Preferenze sui cookie">
      <div className="sjm-cookie-head">
        <strong>Preferenze cookie e misurazione</strong>
      </div>
      <p className="sjm-cookie-copy">
        Cookie tecnici necessari e, solo con il tuo consenso, Meta Pixel per misurare le campagne.{" "}
        <a href="/privacy">Privacy &amp; Cookie Policy</a>.
      </p>
      <div className="sjm-cookie-actions">
        <button
          type="button"
          className="sjm-cookie-btn sjm-cookie-btn-ghost"
          onClick={() => handleChoice("rejected")}
        >
          Rifiuta facoltativi
        </button>
        <button
          type="button"
          className="sjm-cookie-btn sjm-cookie-btn-accept"
          onClick={() => handleChoice("accepted")}
        >
          Accetta tutti
        </button>
      </div>
    </aside>
  );
}
