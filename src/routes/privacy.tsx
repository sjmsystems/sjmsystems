import { createFileRoute } from "@tanstack/react-router";
import cssText from "../assets/sjm.css?raw";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy e Cookie Policy — SJM Systems Engineering" },
      {
        name: "description",
        content:
          "Informativa sul trattamento dei dati personali (Art. 13 GDPR) e Cookie Policy di SJM Systems Engineering di Sebastian Javier Mellace.",
      },
      { property: "og:title", content: "Privacy e Cookie Policy — SJM Systems Engineering" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://sjmsystems.it/privacy" },
    ],
    links: [{ rel: "canonical", href: "https://sjmsystems.it/privacy" }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: cssText }} />
      <style
        dangerouslySetInnerHTML={{
          __html: `
        body {
          background-color: #F7F8FC !important;
          color: #0F1424 !important;
        }
        .privacy-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: #F7F8FC;
          background-image:
            radial-gradient(1100px 550px at 80% -10%, rgba(123,94,167,0.10), transparent 60%),
            radial-gradient(900px 500px at -10% 25%, rgba(62,207,178,0.12), transparent 60%);
        }
        .privacy-nav {
          position: sticky;
          top: 0;
          z-index: 100;
          background: rgba(10, 12, 18, 0.96);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid #1E2535;
        }
        .privacy-nav .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 68px;
          height: auto;
          padding: 12px 0;
        }
        .privacy-nav .nav-brand-name {
          font-family: var(--font-display, sans-serif);
          font-weight: 700;
          font-size: 15px;
          color: #FFFFFF;
          white-space: nowrap;
        }
        @media (max-width: 540px) {
          .privacy-nav .nav-brand-name {
            display: none;
          }
        }
        .privacy-main {
          max-width: 860px;
          margin: 0 auto;
          padding: 56px 24px 72px;
          width: 100%;
        }
        .privacy-card {
          background: #FFFFFF;
          border: 1px solid #E4E8F2;
          border-radius: 16px;
          padding: 36px 32px;
          box-shadow: 0 12px 36px -12px rgba(15, 20, 36, 0.08);
          color: #1E2535;
          line-height: 1.7;
        }
        .privacy-card h1 {
          font-family: var(--font-display, 'Space Grotesk', sans-serif);
          font-size: clamp(28px, 4vw, 38px);
          color: #0F1424 !important;
          -webkit-text-fill-color: #0F1424 !important;
          margin: 0 0 8px;
        }
        .privacy-card h2 {
          font-family: var(--font-display, 'Space Grotesk', sans-serif);
          font-size: 20px;
          color: #0F1424 !important;
          -webkit-text-fill-color: #0F1424 !important;
          margin: 28px 0 10px;
        }
        .privacy-card p, .privacy-card li {
          color: #334155 !important;
          font-size: 15px;
          margin-bottom: 10px;
        }
        .privacy-card ul {
          padding-left: 20px;
          margin: 8px 0 14px;
        }
        .privacy-meta {
          font-family: var(--font-mono, monospace);
          font-size: 13px;
          color: #64748B !important;
          margin-bottom: 24px;
        }
        .privacy-footer {
          margin-top: auto;
          background: #0A0C12;
          border-top: 1px solid #1E2535;
          padding: 28px 0;
          text-align: center;
          font-family: var(--font-mono, monospace);
          font-size: 12.5px;
          color: #8A99B5;
        }
      `,
        }}
      />

      <div className="privacy-page">
        <nav className="privacy-nav">
          <div className="container nav-inner">
            <a
              href="/"
              className="logo"
              style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0 }}
            >
              <img
                src="/media/sjm-mark.png"
                alt="SJM Systems Engineering"
                style={{ height: "34px", width: "34px", objectFit: "contain" }}
              />
              <span className="nav-brand-name">SJM Systems Engineering</span>
            </a>
            <a
              href="/"
              className="btn btn-secondary"
              style={{
                padding: "8px 16px",
                fontSize: "13px",
                background: "rgba(255,255,255,0.12)",
                color: "#FFFFFF",
                border: "1px solid rgba(255,255,255,0.25)",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              ← Torna alla home
            </a>
          </div>
        </nav>

        <main className="privacy-main">
          <article className="privacy-card">
            <h1>Privacy &amp; Cookie Policy</h1>
            <p className="privacy-meta">
              Informativa ex art. 13 Regolamento (UE) 2016/679 (GDPR) · Aggiornata al 19 dicembre
              2026
            </p>

            <h2>1. Titolare del trattamento</h2>
            <p>
              <strong>SJM Systems Engineering di Sebastian Javier Mellace</strong>
              <br />
              Sede: Via Camillo Ugoni 3 — 20158 Milano (MI), Italia
              <br />
              Partita IVA: <strong>IT12591640961</strong> · Codice Fiscale:{" "}
              <strong>MLLSST84P12Z600Z</strong>
              <br />
              Email di contatto: <a href="mailto:info@sjmsystems.it">info@sjmsystems.it</a>
            </p>

            <h2>2. Tipologie di dati trattati e finalità</h2>
            <ul>
              <li>
                <strong>Dati di navigazione e sicurezza:</strong> dati tecnici minimi necessari
                all'erogazione delle pagine statiche e alla protezione dell'infrastruttura
                (legittimo interesse, art. 6.1.f GDPR).
              </li>
              <li>
                <strong>Prenotazione Discovery Call (/prenota):</strong> nome, email e informazioni
                inserite volontariamente nel widget <strong>Calendly</strong> per fissare una
                chiamata conoscitiva gratuita (misure precontrattuali richieste dall'interessato,
                art. 6.1.b GDPR).
              </li>
              <li>
                <strong>Assistente diagnostico su sito:</strong> eventuali messaggi inviati
                volontariamente nella chat integrata (erogata tramite <strong>Relevance AI</strong>)
                per ottenere informazioni sui servizi SJM. Ti invitiamo a non inserire dati
                sensibili o segreti industriali in chat.
              </li>
              <li>
                <strong>
                  Misurazione campagne pubblicitarie (Meta Pixel — ID 30155802824025204):
                </strong>{" "}
                attivato <strong>esclusivamente previo consenso esplicito</strong> tramite il banner
                cookie, per misurare le visite provenienti dalle inserzioni Meta e ottimizzarne la
                pertinenza (consenso, art. 6.1.a GDPR).
              </li>
            </ul>

            <h2>3. Cookie e gestione del consenso</h2>
            <p>
              Il sito memorizza in locale (<code>sjm_cookie_consent_v1</code>) la tua scelta sui cookie
              facoltativi. Se rifiuti o non esprimi il consenso, il Meta Pixel non viene caricato né
              attivato. Puoi modificare o revocare il consenso in qualsiasi momento:
            </p>
            <p>
              <button
                type="button"
                data-cookie-settings="true"
                style={{
                  padding: "10px 16px",
                  borderRadius: "8px",
                  border: "1px solid #0F1424",
                  background: "#0F1424",
                  color: "#FFFFFF",
                  fontWeight: 600,
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              >
                Modifica preferenze cookie
              </button>
            </p>

            <h2>4. Destinatari e conservazione</h2>
            <p>
              I dati non vengono venduti a terzi. I fornitori tecnici eventualmente coinvolti
              (hosting GitHub Pages, Calendly, Relevance AI, e Meta Platforms Ireland Ltd solo
              previo consenso) operano secondo i rispettivi presidi di conformità anche per
              eventuali trasferimenti extra-UE (es. Clausole Contrattuali Standard / EU-US Data
              Privacy Framework ove applicabile). I dati di contatto vengono conservati per il tempo
              necessario a gestire la richiesta o l'eventuale rapporto contrattuale e adempiere agli
              obblighi di legge.
            </p>

            <h2>5. Diritti dell'interessato e cancellazione dati</h2>
            <p>
              Puoi esercitare in qualsiasi momento i diritti previsti dagli artt. 15–22 GDPR
              (accesso, rettifica, cancellazione, limitazione, opposizione, portabilità e revoca del
              consenso) scrivendo a <a href="mailto:info@sjmsystems.it">info@sjmsystems.it</a>,
              nonché proporre reclamo al Garante per la protezione dei dati personali. Eventuali
              richieste di cancellazione dati legate alle integrazioni Meta possono essere inviate
              al medesimo indirizzo email e vengono evase entro 30 giorni.
            </p>
          </article>
        </main>

        <footer className="privacy-footer">
          <div className="container">
            <p>
              © {new Date().getFullYear()} SJM Systems Engineering di Sebastian Javier Mellace —
              P.IVA IT12591640961 ·{" "}
              <a href="/" style={{ color: "#3ECFB2" }}>
                Home
              </a>{" "}
              ·{" "}
              <a href="/prenota" style={{ color: "#3ECFB2" }}>
                Prenota
              </a>
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}
