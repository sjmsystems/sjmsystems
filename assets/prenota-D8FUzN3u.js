import{r as n,j as e}from"./index-C1dZsUw2.js";import{c as i}from"./sjm-DvPNp3jq.js";function s(){return n.useEffect(()=>{if(!document.getElementById("calendly-script")){const a=document.createElement("script");a.id="calendly-script",a.src="https://assets.calendly.com/assets/external/widget.js",a.async=!0,document.body.appendChild(a)}},[]),e.jsxs(e.Fragment,{children:[e.jsx("style",{dangerouslySetInnerHTML:{__html:i}}),e.jsx("style",{dangerouslySetInnerHTML:{__html:`
        body {
          background-color: #F7F8FC !important;
          color: #0F1424 !important;
        }
        .prenota-page {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          background-color: #F7F8FC;
          background-image:
            radial-gradient(1200px 600px at 80% -10%, rgba(123,94,167,0.12), transparent 60%),
            radial-gradient(900px 500px at -10% 25%, rgba(62,207,178,0.14), transparent 60%),
            linear-gradient(rgba(62, 207, 178, 0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(62, 207, 178, 0.12) 1px, transparent 1px);
          background-size: auto, auto, 56px 56px, 56px 56px;
          background-repeat: no-repeat, no-repeat, repeat, repeat;
        }
        .prenota-nav {
          position: sticky;
          top: 0;
          left: 0;
          right: 0;
          z-index: 100;
          background: rgba(10, 12, 18, 0.96);
          backdrop-filter: blur(16px);
          border-bottom: 1px solid #1E2535;
        }
        .prenota-nav .nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          min-height: 68px;
          height: auto;
          padding: 12px 0;
        }
        .prenota-nav .nav-brand-name {
          font-family: var(--font-display, sans-serif);
          font-weight: 700;
          font-size: 15px;
          color: #FFFFFF;
          white-space: nowrap;
        }
        @media (max-width: 540px) {
          .prenota-nav .nav-brand-name {
            display: none;
          }
        }
        .prenota-hero {
          padding-top: 60px;
          padding-bottom: 30px;
          text-align: center;
        }
        .prenota-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--font-mono, monospace);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.12em;
          color: #178370;
          background: rgba(62, 207, 178, 0.14);
          border: 1px solid rgba(62, 207, 178, 0.35);
          padding: 6px 16px;
          border-radius: 999px;
          text-transform: uppercase;
          margin-bottom: 22px;
        }
        .prenota-title {
          font-family: var(--font-display, 'Space Grotesk', sans-serif);
          font-size: clamp(32px, 4.5vw, 50px);
          font-weight: 700;
          line-height: 1.15;
          color: #0F1424 !important;
          -webkit-text-fill-color: #0F1424 !important;
          max-width: 780px;
          margin: 0 auto 18px;
          letter-spacing: -0.02em;
        }
        .prenota-subtitle {
          font-family: var(--font-body, 'Inter', sans-serif);
          font-size: clamp(16px, 1.8vw, 18px);
          color: #4B5568 !important;
          -webkit-text-fill-color: #4B5568 !important;
          max-width: 660px;
          margin: 0 auto 36px;
          line-height: 1.65;
        }
        .prenota-pills-row {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          margin-bottom: 40px;
        }
        .prenota-pill-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: #FFFFFF;
          border: 1px solid rgba(228, 232, 242, 0.95);
          padding: 10px 18px;
          border-radius: 12px;
          font-size: 14px;
          font-family: var(--font-body, sans-serif);
          color: #1E2535;
          font-weight: 500;
          box-shadow: 0 4px 16px -4px rgba(15, 20, 36, 0.05);
        }
        .calendario-container {
          max-width: 1060px;
          margin: 0 auto 70px;
          width: 100%;
        }
        .calendario-container .calendly-inline-widget {
          width: 100% !important;
          min-width: 320px !important;
          height: 750px !important;
          min-height: 750px !important;
        }
        .calendario-container iframe {
          width: 100% !important;
          height: 750px !important;
          min-height: 750px !important;
          border: 0 !important;
          border-radius: 16px !important;
          box-shadow: 0 20px 50px -15px rgba(15, 20, 36, 0.1) !important;
        }
        .prenota-footer {
          margin-top: auto;
          background: #0A0C12;
          border-top: 1px solid #1E2535;
          padding: 32px 0;
          text-align: center;
          font-family: var(--font-mono, monospace);
          font-size: 12.5px;
          color: #8A99B5;
        }
      `}}),e.jsxs("div",{className:"prenota-page",children:[e.jsx("nav",{className:"prenota-nav",children:e.jsxs("div",{className:"container nav-inner",children:[e.jsxs("a",{href:"/",className:"logo",style:{display:"flex",alignItems:"center",gap:"10px",flexShrink:0},children:[e.jsx("img",{src:"/media/sjm-mark.png",alt:"SJM Systems Engineering",style:{height:"34px",width:"34px",objectFit:"contain"}}),e.jsx("span",{className:"nav-brand-name",children:"SJM Systems Engineering"})]}),e.jsxs("div",{className:"nav-links",children:[e.jsx("a",{href:"/#servizi",style:{color:"#D8DEEA"},children:"Servizi"}),e.jsx("a",{href:"/#come-funziona",style:{color:"#D8DEEA"},children:"Come Funziona"}),e.jsx("a",{href:"/#case-studies",style:{color:"#D8DEEA"},children:"Casi Studio"}),e.jsx("a",{href:"/#about",style:{color:"#D8DEEA"},children:"Chi sono"}),e.jsx("a",{href:"/#faq",style:{color:"#D8DEEA"},children:"FAQ"})]}),e.jsx("a",{href:"/",className:"btn btn-secondary",style:{padding:"8px 16px",fontSize:"13px",background:"rgba(255,255,255,0.12)",color:"#FFFFFF",border:"1px solid rgba(255,255,255,0.25)",whiteSpace:"nowrap",flexShrink:0},children:"← Torna alla home"})]})}),e.jsx("main",{className:"container",children:e.jsxs("section",{className:"prenota-hero",children:[e.jsxs("div",{className:"prenota-tag",children:[e.jsx("span",{children:"●"})," Discovery Call di 30 Minuti"]}),e.jsx("h1",{className:"prenota-title",children:"Scegli giorno e ora per la tua prima analisi operativa"}),e.jsx("p",{className:"prenota-subtitle",children:"Analizzo insieme a te i processi della tua azienda per individuare dove l'automazione e gli agenti AI generano il ritorno più alto. Nessun impegno, nessun pitch commerciale."}),e.jsxs("div",{className:"prenota-pills-row",children:[e.jsxs("div",{className:"prenota-pill-item",children:[e.jsx("span",{children:"⏱️"}),e.jsx("span",{children:"30 minuti via Google Meet"})]}),e.jsxs("div",{className:"prenota-pill-item",children:[e.jsx("span",{children:"🎯"}),e.jsx("span",{children:"Analisi mirata sui tuoi colli di bottiglia"})]}),e.jsxs("div",{className:"prenota-pill-item",children:[e.jsx("span",{children:"🔒"}),e.jsx("span",{children:"Riservatezza garantita (NDA disponibile)"})]})]}),e.jsxs("div",{className:"calendario-container",children:[e.jsx("div",{className:"calendly-inline-widget","data-url":"https://calendly.com/sebajvr-gpt/30min?hide_gdpr_banner=1&background_color=ffffff&text_color=0f1424&primary_color=3ecfb2",style:{minWidth:"320px",height:"750px",width:"100%"}}),e.jsxs("p",{style:{marginTop:"16px",fontSize:"14px",color:"#4B5568"},children:["Non vedi il calendario o preferisci aprire in una nuova scheda?"," ",e.jsx("a",{href:"https://calendly.com/sebajvr-gpt/30min",target:"_blank",rel:"noopener noreferrer",style:{color:"#0D6E5C",fontWeight:600,textDecoration:"underline"},children:"Apri Calendly direttamente →"})]})]})]})}),e.jsx("footer",{className:"prenota-footer",children:e.jsx("div",{className:"container",children:e.jsxs("p",{children:["© ",new Date().getFullYear()," SJM Systems Engineering di Sebastian Javier Mellace — P.IVA IT12591640961 ·"," ",e.jsx("a",{href:"/privacy",style:{color:"#3ECFB2"},children:"Privacy & Cookie"})," ","·"," ",e.jsx("a",{href:"#cookie-settings","data-cookie-settings":"true",style:{color:"#3ECFB2"},children:"Preferenze cookie"})]})})})]})]})}export{s as component};
