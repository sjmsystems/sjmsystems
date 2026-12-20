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
    <aside
      aria-label="Preferenze sui cookie"
      style={{
        position: "fixed",
        left: "20px",
        bottom: "20px",
        zIndex: 2147483640,
        width: "min(410px, calc(100vw - 40px))",
        background: "#0F1424",
        color: "#F7F8FC",
        border: "1px solid rgba(62, 207, 178, 0.35)",
        borderRadius: "14px",
        padding: "16px 18px",
        boxShadow: "0 20px 50px rgba(3, 7, 18, 0.45)",
        fontFamily: "var(--font-body, 'Inter', sans-serif)",
        fontSize: "13.5px",
        lineHeight: 1.5,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "8px",
        }}
      >
        <strong style={{ fontSize: "14px", color: "#FFFFFF" }}>
          Preferenze cookie e misurazione
        </strong>
      </div>
      <p style={{ margin: "0 0 12px 0", color: "#C6D0E3" }}>
        Usiamo cookie tecnici necessari e, solo con il tuo consenso, il Meta Pixel per misurare le
        campagne.{" "}
        <a href="/privacy" style={{ color: "#3ECFB2", textDecoration: "underline" }}>
          Privacy &amp; Cookie Policy
        </a>
        .
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
        <button
          type="button"
          onClick={() => handleChoice("rejected")}
          style={{
            flex: "1 1 140px",
            padding: "9px 12px",
            borderRadius: "8px",
            border: "1px solid rgba(255, 255, 255, 0.28)",
            background: "transparent",
            color: "#FFFFFF",
            fontWeight: 600,
            fontSize: "13px",
            cursor: "pointer",
          }}
        >
          Rifiuta facoltativi
        </button>
        <button
          type="button"
          onClick={() => handleChoice("accepted")}
          style={{
            flex: "1 1 140px",
            padding: "9px 12px",
            borderRadius: "8px",
            border: "1px solid #3ECFB2",
            background: "#3ECFB2",
            color: "#061014",
            fontWeight: 700,
            fontSize: "13px",
            cursor: "pointer",
          }}
        >
          Accetta tutti
        </button>
      </div>
    </aside>
  );
}
