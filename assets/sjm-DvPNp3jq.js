const n=`    /* ─── CSS Variables ─── */
    :root {
      --color-bg:       #0A0C12;
      --color-surface:  #111520;
      --color-border:   #1E2535;
      --color-avio:     #4A7FA5;
      --color-viola:    #7B5EA7;
      --color-verdino:  #3ECFB2;
      --color-text:     #E8EAF0;
      --color-muted:    #6B7A99;
      --color-white:    #FFFFFF;
      --font-display:   'Space Grotesk', sans-serif;
      --font-body:      'Inter', sans-serif;
      --font-mono:      'JetBrains Mono', monospace;
      --radius:         12px;
      --radius-sm:      8px;
      --transition:     0.25s ease;
      --max-width:      1120px;
    }

    /* ─── Reset ─── */
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body {
      background: var(--color-bg);
      color: var(--color-text);
      font-family: var(--font-body);
      font-size: 16px;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    img { max-width: 100%; display: block; }
    a { color: inherit; text-decoration: none; }
    button { cursor: pointer; border: none; background: none; font-family: inherit; }

    /* ─── Layout Utilities ─── */
    .container {
      width: 100%;
      max-width: var(--max-width);
      margin: 0 auto;
      padding: 0 24px;
    }
    section { padding: 96px 0; }
    .section-label {
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 500;
      letter-spacing: 0.12em;
      color: var(--color-verdino);
      text-transform: uppercase;
      margin-bottom: 16px;
    }
    .section-title {
      font-family: var(--font-display);
      font-size: clamp(28px, 4vw, 42px);
      font-weight: 700;
      line-height: 1.15;
      color: var(--color-white);
      margin-bottom: 20px;
    }
    .section-sub {
      font-size: 17px;
      color: var(--color-muted);
      max-width: 560px;
      line-height: 1.7;
    }
    .text-center { text-align: center; }
    .text-center .section-sub,
    .steps-header .section-sub,
    .demo-header .section-sub,
    .faq-header .section-sub,
    .testi-header .section-sub {
      margin-left: auto !important;
      margin-right: auto !important;
      max-width: 680px;
    }

    /* ─── Reveal Animation ─── */
    .reveal {
      opacity: 0;
      transform: translateY(28px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal.visible {
      opacity: 1;
      transform: none;
    }

    /* ─── Navigation ─── */
    nav {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100;
      padding: 0;
      transition: background var(--transition), border-color var(--transition);
    }
    nav.scrolled {
      background: rgba(10, 12, 18, 0.92);
      backdrop-filter: blur(16px);
      border-bottom: 1px solid var(--color-border);
    }
    .nav-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 88px;
    }
    .nav-logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .nav-logo img {
      height: 72px;
      width: auto;
      display: block;
      mix-blend-mode: multiply;
    }
    .nav-logo-text {
      font-family: var(--font-display);
      font-size: 16px;
      font-weight: 700;
      color: var(--color-white);
      letter-spacing: 0.02em;
    }
    .nav-links {
      display: flex;
      align-items: center;
      gap: 32px;
      list-style: none;
    }
    .nav-links a {
      font-size: 14px;
      font-weight: 500;
      color: var(--color-muted);
      transition: color var(--transition);
    }
    .nav-links a:hover { color: var(--color-text); }
    .nav-cta {
      font-size: 14px;
      font-weight: 600;
      color: var(--color-white);
      background: var(--color-avio);
      padding: 9px 20px;
      border-radius: var(--radius-sm);
      transition: opacity var(--transition), transform var(--transition);
    }
    .nav-cta:hover { opacity: 0.88; transform: translateY(-1px); }
    .nav-hamburger {
      display: none;
      flex-direction: column;
      gap: 5px;
      padding: 8px;
    }
    .nav-hamburger span {
      display: block;
      width: 22px;
      height: 2px;
      background: var(--color-text);
      border-radius: 2px;
      transition: var(--transition);
    }
    .mobile-menu {
      display: none;
      flex-direction: column;
      gap: 0;
      background: var(--color-surface);
      border-top: 1px solid var(--color-border);
      padding: 16px 24px 24px;
    }
    .mobile-menu.open { display: flex; }
    .mobile-menu a {
      padding: 12px 0;
      font-size: 15px;
      font-weight: 500;
      color: var(--color-muted);
      border-bottom: 1px solid var(--color-border);
    }
    .mobile-menu a:last-child { border-bottom: none; color: var(--color-avio); font-weight: 600; }

    /* ─── Buttons ─── */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-body);
      font-size: 15px;
      font-weight: 600;
      padding: 13px 28px;
      border-radius: var(--radius-sm);
      transition: transform var(--transition), opacity var(--transition), box-shadow var(--transition);
      cursor: pointer;
    }
    .btn:hover { transform: translateY(-2px); }
    .btn-primary {
      background: var(--color-avio);
      color: var(--color-white);
      box-shadow: 0 4px 24px rgba(74, 127, 165, 0.3);
    }
    .btn-primary:hover { box-shadow: 0 6px 32px rgba(74, 127, 165, 0.45); }
    .btn-secondary {
      background: transparent;
      color: var(--color-text);
      border: 1px solid var(--color-border);
    }
    .btn-secondary:hover { border-color: var(--color-avio); color: var(--color-avio); }

    /* ─── Hero ─── */
    #hero {
      min-height: 100vh;
      display: flex;
      align-items: center;
      padding: 120px 0 80px;
      position: relative;
      overflow: hidden;
      background: #0a0c12;
    }
    .hero-bg-video {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      object-fit: cover;
      z-index: 0;
      pointer-events: none;
    }
    .hero-bg-overlay {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(90deg, rgba(10,12,18,0.92) 0%, rgba(10,12,18,0.78) 55%, rgba(10,12,18,0.55) 100%),
        rgba(10, 12, 18, 0.45);
      z-index: 1;
      pointer-events: none;
    }

    #hero > .container { position: relative; z-index: 2; }
    #hero .corner-plus { z-index: 2; }
    .hero-content {
      position: relative;
      max-width: 760px;
    }
    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-family: var(--font-mono);
      font-size: 12px;
      font-weight: 500;
      color: var(--color-verdino);
      border: 1px solid rgba(62, 207, 178, 0.25);
      background: rgba(62, 207, 178, 0.06);
      padding: 6px 14px;
      border-radius: 999px;
      margin-bottom: 28px;
      letter-spacing: 0.08em;
      text-transform: uppercase;
    }
    .hero-badge::before {
      content: '';
      width: 6px;
      height: 6px;
      background: var(--color-verdino);
      border-radius: 50%;
      animation: pulse-dot 2s infinite;
    }
    @keyframes pulse-dot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(0.8); }
    }
    .hero-title {
      font-family: var(--font-display);
      font-size: clamp(36px, 6vw, 68px);
      font-weight: 700;
      line-height: 1.08;
      color: #FFFFFF;
      margin-bottom: 24px;
      letter-spacing: -0.02em;
      text-shadow: 0 2px 18px rgba(0,0,0,0.55);
    }
    .hero-title .highlight {
      background: linear-gradient(135deg, var(--color-avio), var(--color-viola));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .hero-sub {
      font-size: 18px;
      color: #C9D1E0;
      line-height: 1.7;
      max-width: 580px;
      margin-bottom: 40px;
      text-shadow: 0 1px 12px rgba(0,0,0,0.5);
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 14px;
      margin-bottom: 56px;
    }
    .hero-stats {
      display: flex;
      flex-wrap: wrap;
      gap: 32px;
    }
    .hero-stat {}
    .hero-stat-num {
      font-family: var(--font-display);
      font-size: 28px;
      font-weight: 700;
      color: #FFFFFF;
      text-shadow: 0 2px 14px rgba(0,0,0,0.55);
    }
    .hero-stat-label {
      font-size: 13px;
      color: #B4BECF;
      margin-top: 2px;
      text-shadow: 0 1px 10px rgba(0,0,0,0.5);
    }

    .hero-stat-divider {
      width: 1px;
      background: var(--color-border);
      align-self: stretch;
    }

    /* Agent flow diagram */
    .hero-visual {
      position: absolute;
      right: -40px;
      top: 50%;
      transform: translateY(-50%);
      width: 420px;
      opacity: 1;
      z-index: 3;
      pointer-events: none;
    }
    .flow-node {
      display: flex;
      align-items: center;
      gap: 10px;
      background: rgba(18, 22, 34, 0.92);
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
      border: 1px solid rgba(74, 127, 165, 0.45);
      border-radius: var(--radius-sm);
      padding: 10px 14px;
      font-family: var(--font-mono);
      font-size: 11px;
      color: #E6EBF5;
      margin-bottom: 10px;
      box-shadow: 0 8px 24px -8px rgba(0,0,0,0.6), 0 0 0 1px rgba(74,127,165,0.15);
      animation: float 4s ease-in-out infinite;
    }

    .flow-node:nth-child(2) { animation-delay: 0.5s; margin-left: 32px; }
    .flow-node:nth-child(3) { animation-delay: 1s; margin-left: 64px; }
    .flow-node:nth-child(4) { animation-delay: 1.5s; margin-left: 32px; }
    .flow-dot {
      width: 8px; height: 8px;
      border-radius: 50%;
      flex-shrink: 0;
    }
    .dot-avio { background: var(--color-avio); }
    .dot-viola { background: var(--color-viola); }
    .dot-verdino { background: var(--color-verdino); }
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-6px); }
    }

    /* ─── Servizi ─── */
    #servizi { background: var(--color-surface); }
    .servizi-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 56px;
      gap: 24px;
      flex-wrap: wrap;
    }
    .servizi-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }
    .service-card {
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      padding: 32px;
      transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
      position: relative;
      overflow: hidden;
    }
    .service-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--color-avio), var(--color-viola));
      opacity: 0;
      transition: opacity var(--transition);
    }
    .service-card:hover {
      border-color: rgba(74, 127, 165, 0.4);
      transform: translateY(-4px);
      box-shadow: 0 16px 48px rgba(0,0,0,0.3);
    }
    .service-card:hover::before { opacity: 1; }
    .service-icon {
      width: 44px;
      height: 44px;
      border-radius: var(--radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 20px;
      margin-bottom: 20px;
    }
    .service-icon-avio { background: rgba(74, 127, 165, 0.15); }
    .service-icon-viola { background: rgba(123, 94, 167, 0.15); }
    .service-icon-verdino { background: rgba(62, 207, 178, 0.15); }
    .service-icon-muted { background: rgba(107, 122, 153, 0.15); }
    .service-title {
      font-family: var(--font-display);
      font-size: 18px;
      font-weight: 600;
      color: var(--color-white);
      margin-bottom: 10px;
    }
    .service-desc {
      font-size: 14px;
      color: var(--color-muted);
      line-height: 1.65;
    }
    .service-tag {
      display: inline-block;
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--color-verdino);
      border: 1px solid rgba(62, 207, 178, 0.2);
      background: rgba(62, 207, 178, 0.05);
      padding: 3px 10px;
      border-radius: 999px;
      margin-top: 16px;
    }

    /* ─── Come Funziona ─── */
    #come-funziona {}
    .steps-header { text-align: center; margin-bottom: 64px; }
    .steps-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0;
      position: relative;
    }
    .steps-grid::before {
      content: '';
      position: absolute;
      top: 28px;
      left: calc(12.5%);
      right: calc(12.5%);
      height: 1px;
      background: linear-gradient(90deg, var(--color-border), var(--color-avio), var(--color-viola), var(--color-border));
    }
    .step-item {
      padding: 0 20px;
      text-align: center;
    }
    .step-num {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-display);
      font-size: 18px;
      font-weight: 700;
      color: var(--color-white);
      margin: 0 auto 24px;
      position: relative;
      z-index: 1;
      transition: border-color var(--transition), box-shadow var(--transition);
    }
    .step-item:hover .step-num {
      border-color: var(--color-avio);
      box-shadow: 0 0 0 4px rgba(74, 127, 165, 0.15);
    }
    .step-num.active {
      background: linear-gradient(135deg, var(--color-avio), var(--color-viola));
      border-color: transparent;
    }
    .step-title {
      font-family: var(--font-display);
      font-size: 16px;
      font-weight: 600;
      color: var(--color-white);
      margin-bottom: 10px;
    }
    .step-desc {
      font-size: 13px;
      color: var(--color-muted);
      line-height: 1.65;
    }

    /* ─── Case Studies ─── */
    #case-studies { background: var(--color-surface); }
    .cs-header { margin-bottom: 56px; }
    .cs-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 24px;
    }
    .cs-card {
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      padding: 32px;
      transition: border-color var(--transition), transform var(--transition);
      display: flex;
      flex-direction: column;
    }
    .cs-card:hover {
      border-color: rgba(74, 127, 165, 0.35);
      transform: translateY(-4px);
    }
    .cs-sector {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--color-avio);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 16px;
    }
    .cs-problem {
      font-size: 13px;
      color: var(--color-muted);
      margin-bottom: 14px;
      padding-bottom: 14px;
      border-bottom: 1px solid var(--color-border);
      line-height: 1.6;
    }
    .cs-problem strong { color: var(--color-text); font-weight: 500; }
    .cs-result {
      display: flex;
      align-items: flex-start;
      gap: 10px;
      font-size: 14px;
      color: var(--color-text);
      line-height: 1.5;
    }
    .cs-result-icon {
      flex-shrink: 0;
      width: 18px;
      height: 18px;
      background: rgba(62, 207, 178, 0.15);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 1px;
    }
    .cs-result-icon::after {
      content: '✓';
      font-size: 10px;
      color: var(--color-verdino);
    }
    .cs-quote {
      font-style: italic;
      font-size: 13px;
      color: var(--color-muted);
      border-left: 2px solid var(--color-avio);
      padding-left: 12px;
      margin-top: auto;
      padding-top: 14px;
      line-height: 1.6;
    }

    /* ─── About ─── */
    #about {
      display: block;
    }
    .about-grid {
      display: grid;
      grid-template-columns: minmax(0, 1.35fr) minmax(360px, 420px);
      gap: 64px;
      align-items: start;
    }
    .about-content {}
    .about-visual {
      position: relative;
    }
    .about-card {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      padding: 28px;
      position: relative;
    }
    .about-card-header {
      font-family: var(--font-mono);
      font-size: 11px;
      color: var(--color-muted);
      letter-spacing: 0.08em;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .about-card-header::before {
      content: '';
      display: inline-block;
      width: 8px; height: 8px;
      border-radius: 50%;
      background: var(--color-verdino);
      animation: pulse-dot 2s infinite;
    }
    .about-metric {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: 16px;
      padding: 12px 0;
      border-bottom: 1px solid var(--color-border);
    }
    .about-metric:last-child { border-bottom: none; }
    .about-metric-label {
      font-size: 13px;
      color: var(--color-muted);
      flex: 0 0 auto;
    }
    .about-metric-value {
      font-family: var(--font-display);
      font-size: 14px;
      font-weight: 600;
      color: var(--color-white);
      text-align: right;
      flex: 1 1 auto;
      min-width: 0;
    }
    .about-metric-value.positive { color: var(--color-verdino); }
    .about-text { font-size: 16px; color: var(--color-muted); line-height: 1.75; margin-bottom: 20px; }
    .about-list {
      list-style: none;
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: 28px;
    }
    .about-list li {
      display: flex;
      align-items: flex-start;
      gap: 12px;
      font-size: 14px;
      color: var(--color-text);
    }
    .about-list li::before {
      content: '→';
      color: var(--color-avio);
      font-weight: 600;
      flex-shrink: 0;
      margin-top: 1px;
    }

    /* ─── FAQ ─── */
    #faq { background: var(--color-surface); }
    .faq-header { text-align: center; margin-bottom: 56px; }
    .faq-list {
      max-width: 720px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .faq-item {
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      overflow: hidden;
      transition: border-color var(--transition);
    }
    .faq-item.open { border-color: rgba(74, 127, 165, 0.35); }
    .faq-question {
      width: 100%;
      text-align: left;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 24px;
      font-family: var(--font-display);
      font-size: 15px;
      font-weight: 600;
      color: var(--color-white);
      gap: 16px;
      transition: color var(--transition);
    }
    .faq-question:hover { color: var(--color-avio); }
    .faq-icon {
      width: 22px;
      height: 22px;
      flex-shrink: 0;
      border: 1px solid var(--color-border);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 14px;
      color: var(--color-muted);
      transition: transform var(--transition), background var(--transition), border-color var(--transition);
    }
    .faq-item.open .faq-icon {
      transform: rotate(45deg);
      background: var(--color-avio);
      border-color: var(--color-avio);
      color: white;
    }
    .faq-answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.35s ease, padding 0.35s ease;
      padding: 0 24px;
    }
    .faq-item.open .faq-answer {
      max-height: 400px;
      padding: 0 24px 20px;
    }
    .faq-answer p {
      font-size: 14px;
      color: var(--color-muted);
      line-height: 1.7;
    }

    /* ─── Contatti ─── */
    #contatti {}
    .contatti-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 80px;
      align-items: start;
    }
    .contatti-content .section-title { margin-bottom: 16px; }
    .contatti-content .section-sub { margin-bottom: 40px; }
    .contatti-points {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }
    .contatti-point {
      display: flex;
      align-items: flex-start;
      gap: 14px;
    }
    .contatti-point-icon {
      width: 36px;
      height: 36px;
      border-radius: var(--radius-sm);
      background: rgba(74, 127, 165, 0.1);
      border: 1px solid rgba(74, 127, 165, 0.2);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 16px;
      flex-shrink: 0;
    }
    .contatti-point-text strong {
      display: block;
      font-size: 14px;
      font-weight: 600;
      color: var(--color-white);
      margin-bottom: 2px;
    }
    .contatti-point-text span {
      font-size: 13px;
      color: var(--color-muted);
    }
    .contact-form {
      background: var(--color-surface);
      border: 1px solid var(--color-border);
      border-radius: var(--radius);
      padding: 36px;
    }
    .form-row { margin-bottom: 20px; }
    .form-row label {
      display: block;
      font-size: 13px;
      font-weight: 500;
      color: var(--color-text);
      margin-bottom: 8px;
    }
    .form-row input,
    .form-row textarea {
      width: 100%;
      background: var(--color-bg);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-sm);
      padding: 12px 16px;
      font-family: var(--font-body);
      font-size: 14px;
      color: var(--color-text);
      outline: none;
      transition: border-color var(--transition), box-shadow var(--transition);
      resize: none;
    }
    .form-row input::placeholder,
    .form-row textarea::placeholder { color: var(--color-muted); }
    .form-row input:focus,
    .form-row textarea:focus {
      border-color: var(--color-avio);
      box-shadow: 0 0 0 3px rgba(74, 127, 165, 0.12);
    }
    .form-row input.error,
    .form-row textarea.error { border-color: #e05c5c; }
    .form-error-msg {
      display: block;
      font-size: 12px;
      color: #e05c5c;
      margin-top: 5px;
    }
    .form-two-col {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }
    .form-submit {
      width: 100%;
      padding: 14px;
      font-size: 15px;
      font-weight: 600;
      border-radius: var(--radius-sm);
      background: var(--color-avio);
      color: white;
      transition: opacity var(--transition), transform var(--transition);
    }
    .form-submit:hover { opacity: 0.88; transform: translateY(-1px); }
    .form-submit:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
    .form-success {
      display: none;
      text-align: center;
      padding: 32px 0;
    }
    .form-success-icon {
      font-size: 40px;
      margin-bottom: 16px;
    }
    .form-success h3 {
      font-family: var(--font-display);
      font-size: 20px;
      font-weight: 600;
      color: var(--color-white);
      margin-bottom: 8px;
    }
    .form-success p {
      font-size: 14px;
      color: var(--color-muted);
    }

    /* ─── Footer ─── */
    footer {
      background: var(--color-surface);
      border-top: 1px solid var(--color-border);
      padding: 40px 0;
    }
    .footer-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
    }
    .footer-logo {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    /* NOTE: Logo nel footer — stessa regola del nav per sfondo scuro */
    .footer-logo img { height: 40px; width: auto; display: block; }
    .footer-logo-text {
      font-family: var(--font-display);
      font-size: 14px;
      font-weight: 600;
      color: var(--color-white);
    }
    .footer-links {
      display: flex;
      gap: 24px;
      list-style: none;
    }
    .footer-links a {
      font-size: 13px;
      color: var(--color-muted);
      transition: color var(--transition);
    }
    .footer-links a:hover { color: var(--color-text); }
    .footer-copy {
      font-size: 12px;
      color: var(--color-muted);
    }

    /* ─── Responsive ─── */
    @media (max-width: 1024px) {
      .hero-visual { display: none; }
      .steps-grid { grid-template-columns: repeat(2, 1fr); gap: 40px; }
      .steps-grid::before { display: none; }
      .about-grid { gap: 48px; }
      .cs-grid { grid-template-columns: repeat(2, 1fr); max-width: 860px; margin: 0 auto; gap: 20px; }
    }
    @media (max-width: 768px) {
      section { padding: 64px 0; }
      .nav-links, .nav-cta { display: none; }
      .nav-hamburger { display: flex; }
      .servizi-header { flex-direction: column; align-items: flex-start; }
      .servizi-grid { grid-template-columns: 1fr; }
      .cs-grid { grid-template-columns: 1fr; max-width: 560px; margin: 0 auto; gap: 20px; }
      .steps-grid { grid-template-columns: 1fr; }
      .about-grid { grid-template-columns: 1fr; gap: 40px; }
      .about-visual { order: -1; }
      .contatti-grid { grid-template-columns: 1fr; gap: 40px; }
      .form-two-col { grid-template-columns: 1fr; }
      .hero-stats { gap: 24px; justify-content: center; text-align: center; flex-wrap: wrap; }
      .hero-stat { text-align: center; }
      .hero-stat-divider { display: none; }
      .footer-inner { flex-direction: column; align-items: flex-start; }
      .footer-links { flex-wrap: wrap; gap: 16px; }
    }

    /* ═══════════════════════════════════════════════════
       MODERN LIGHT REFRESH OVERRIDES
       ═══════════════════════════════════════════════════ */
    :root {
      --color-bg:       #F7F8FC;
      --color-surface:  #FFFFFF;
      --color-border:   #E4E8F2;
      --color-text:     #0F1424;
      --color-muted:    #5B6478;
      --color-white:    #0F1424;
      --grad-soft:      radial-gradient(1200px 600px at 80% -10%, rgba(123,94,167,0.18), transparent 60%),
                        radial-gradient(900px 500px at -10% 30%, rgba(62,207,178,0.18), transparent 60%),
                        radial-gradient(800px 600px at 50% 110%, rgba(74,127,165,0.14), transparent 60%);
    }
    body { background: var(--color-bg); color: var(--color-text); }
    body::before {
      content: "";
      position: fixed; inset: 0;
      background: var(--grad-soft);
      z-index: -2; pointer-events: none;
    }
    body::after {
      content: "";
      position: fixed; inset: 0;
      background-image:
        linear-gradient(rgba(15,20,36,0.04) 1px, transparent 1px),
        linear-gradient(90deg, rgba(15,20,36,0.04) 1px, transparent 1px);
      background-size: 56px 56px;
      mask-image: radial-gradient(ellipse at center, black 30%, transparent 75%);
      z-index: -1; pointer-events: none;
    }
    nav.scrolled { background: rgba(247,248,252,0.85); border-bottom: 1px solid var(--color-border); }
    .nav-logo-text, .nav-links a { color: #0F1424 !important; }
    .section-title, .hero-title { color: #0F1424 !important; }
    .hero-title .highlight {
      background: linear-gradient(90deg, #7B5EA7, #3ECFB2 60%, #4A7FA5);
      -webkit-background-clip: text; background-clip: text; color: transparent;
    }
    #hero { background: transparent; }
    .hero-grid-bg { opacity: 0.35 !important; }
    .hero-glow { opacity: 0.5 !important; }
    .service-card, .cs-card, .about-card, .faq-item, .step-item {
      background: rgba(255,255,255,0.7) !important;
      backdrop-filter: blur(16px);
      border: 1px solid rgba(228,232,242,0.9) !important;
      box-shadow: 0 8px 30px -12px rgba(15,20,36,0.08);
    }
    .service-card:hover, .cs-card:hover { box-shadow: 0 20px 50px -20px rgba(123,94,167,0.25); transform: translateY(-4px); transition: all .3s ease; }
    .btn-primary { background: linear-gradient(135deg, #7B5EA7, #3ECFB2); color: #fff !important; box-shadow: 0 10px 30px -10px rgba(123,94,167,0.5); }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 16px 40px -10px rgba(123,94,167,0.6); }
    .btn-secondary { border: 1px solid var(--color-border); color: #0F1424 !important; background: rgba(255,255,255,0.7); }
    .hero-stat-num, .about-metric-value { color: #0F1424 !important; }
    .hero-stat-label, .about-metric-label, .service-desc, .step-desc, .cs-problem, .faq-answer, .about-text {
      color: #5B6478 !important;
    }
    .flow-node { background: rgba(255,255,255,0.85) !important; border: 1px solid var(--color-border) !important; color: #0F1424 !important; box-shadow: 0 6px 20px -8px rgba(15,20,36,0.1); }
    footer { background: #0F1424 !important; color: #E8EAF0 !important; }

    /* ─── Marquee scorrevole trasversale ─── */
    .marquee-band {
      position: relative;
      overflow: hidden;
      padding: 28px 0;
      background: linear-gradient(90deg, #7B5EA7 0%, #4A7FA5 50%, #3ECFB2 100%);
      transform: rotate(-2deg);
      margin: 60px -40px;
      box-shadow: 0 20px 50px -20px rgba(123,94,167,0.35);
    }
    .marquee-band.alt {
      background: linear-gradient(90deg, #0F1424, #1E2535 50%, #0F1424);
      transform: rotate(1.5deg);
    }
    .marquee-track {
      display: flex;
      gap: 48px;
      width: max-content;
      animation: marquee-scroll 38s linear infinite;
      will-change: transform;
    }
    .marquee-item {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(22px, 3vw, 36px);
      font-weight: 700;
      color: #fff;
      letter-spacing: 0.02em;
      white-space: nowrap;
      display: inline-flex;
      align-items: center;
      gap: 48px;
    }
    .marquee-item::after {
      content: "✦";
      color: rgba(255,255,255,0.55);
      font-size: 0.7em;
    }
    @keyframes marquee-scroll {
      from { transform: translateX(0); }
      to   { transform: translateX(-50%); }
    }

    /* ─── Tech transparent images ─── */
    .tech-float {
      position: absolute;
      pointer-events: none;
      z-index: 2;
      opacity: 1;
      filter: drop-shadow(0 0 24px rgba(74,127,165,0.55)) drop-shadow(0 30px 60px rgba(123,94,167,0.35));
      animation: float-y 8s ease-in-out infinite;
    }
    .tech-float.tf-hero-right { top: 8%; right: -60px; width: 520px; max-width: 55vw; }

    .tech-float.tf-services { top: -40px; right: -80px; width: 380px; opacity: 0.6; animation-delay: -2s; }
    .tech-float.tf-about { width: 100%; max-width: 460px; margin: 0 auto; position: relative; display: block; }
    @keyframes float-y {
      0%, 100% { transform: translateY(0); }
      50%      { transform: translateY(-18px); }
    }
    #hero .container, #servizi { position: relative; }
    #hero { overflow: hidden; }

    @media (max-width: 768px) {
      .tech-float.tf-hero-right, .tech-float.tf-services { display: none; }
      .marquee-band { margin: 40px -20px; }
    }

    /* ─── Italic accent (Learning Heroes-style) ─── */
    .hero-title .highlight-italic,
    .section-title .highlight-italic {
      font-style: italic;
      font-weight: 500;
      background: linear-gradient(90deg, #7B5EA7, #3ECFB2);
      -webkit-background-clip: text; background-clip: text; color: transparent;
      padding-right: 0.05em;
    }

    /* ─── Corner plus markers ─── */
    #hero { position: relative; }
    .corner-plus {
      position: absolute;
      font-family: 'JetBrains Mono', monospace;
      font-weight: 300;
      font-size: 28px;
      color: #7B5EA7;
      opacity: 0.55;
      z-index: 2;
      line-height: 1;
      user-select: none;
    }
    .corner-plus.tl { top: 90px; left: 24px; }
    .corner-plus.tr { top: 90px; right: 24px; }
    .corner-plus.bl { bottom: 24px; left: 24px; }
    .corner-plus.br { bottom: 24px; right: 24px; }

    /* ─── Testimonianze ─── */
    #testimonianze { padding: 100px 0; position: relative; }
    .testi-header { text-align: center; max-width: 760px; margin: 0 auto 56px; }
    .testi-proof {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 24px;
      padding: 32px;
      border-radius: 20px;
      background: linear-gradient(135deg, rgba(123,94,167,0.06), rgba(62,207,178,0.06));
      border: 1px solid rgba(123,94,167,0.15);
      margin-bottom: 56px;
    }
    .testi-proof-item { text-align: center; }
    .testi-proof-num {
      font-family: 'Space Grotesk', sans-serif;
      font-size: clamp(28px, 4vw, 44px);
      font-weight: 700;
      color: #0F1424;
      letter-spacing: -0.02em;
    }
    .testi-proof-num span { font-size: 0.55em; color: #5B6478; font-weight: 500; }
    .testi-proof-label {
      font-size: 13px; color: #5B6478; margin-top: 6px;
      text-transform: uppercase; letter-spacing: 0.08em;
    }
    .testi-grid {
      display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px;
    }
    .testi-card {
      background: rgba(255,255,255,0.85);
      backdrop-filter: blur(16px);
      border: 1px solid rgba(228,232,242,0.9);
      border-radius: 18px;
      padding: 32px;
      box-shadow: 0 8px 30px -12px rgba(15,20,36,0.08);
      display: flex; flex-direction: column; gap: 24px;
      transition: all .3s ease;
    }
    .testi-card:hover { transform: translateY(-4px); box-shadow: 0 24px 50px -20px rgba(123,94,167,0.25); }
    .testi-quote {
      font-family: 'Space Grotesk', sans-serif;
      font-size: 17px; line-height: 1.55; color: #0F1424;
      font-weight: 500;
    }
    .testi-author { display: flex; align-items: center; gap: 14px; }
    .testi-avatar {
      width: 44px; height: 44px; border-radius: 50%;
      background: linear-gradient(135deg, #7B5EA7, #3ECFB2);
      color: #fff; display: flex; align-items: center; justify-content: center;
      font-weight: 700; font-family: 'Space Grotesk', sans-serif; font-size: 14px;
    }
    .testi-name { font-weight: 600; color: #0F1424; font-size: 15px; }
    .testi-role { font-size: 13px; color: #5B6478; }
    @media (max-width: 900px) {
      .testi-proof { grid-template-columns: repeat(2, 1fr); }
      .testi-grid { grid-template-columns: 1fr; }
      .corner-plus { font-size: 20px; }
    }

    /* ─── Mobile polish ─── */
    html, body { overflow-x: hidden; max-width: 100%; }
    .container { box-sizing: border-box; }
    @media (max-width: 768px) {
      .nav-inner { height: 64px; }
      .nav-logo { gap: 8px; min-width: 0; }
      .nav-logo img { height: 40px; }
      .nav-logo-text {
        font-size: 13px;
        line-height: 1.15;
        max-width: 130px;
        white-space: normal;
      }
      .nav-hamburger { flex: 0 0 auto; }
      .hero-title { font-size: clamp(34px, 9vw, 52px) !important; line-height: 1.1; }
      .hero-sub { font-size: 16px !important; }
      .section-title { font-size: clamp(28px, 7vw, 40px) !important; line-height: 1.15; }
      .section-sub { font-size: 15px !important; }
      .btn { width: 100%; justify-content: center; }
      .hero-cta-group { flex-direction: column; align-items: stretch; gap: 12px; }
      .corner-plus.tl { top: 72px; left: 12px; }
      .corner-plus.tr { top: 72px; right: 12px; }
      .corner-plus.bl { bottom: 12px; left: 12px; }
      .corner-plus.br { bottom: 12px; right: 12px; }
      .footer-logo img { height: 32px; }
      .contact-form { padding: 20px !important; }
      .service-card, .cs-card, .about-card, .faq-item, .step-item { padding: 20px !important; }
      .testi-proof { padding: 20px; gap: 16px; }
      .marquee-item { font-size: 14px !important; }
    }
    @media (max-width: 480px) {
      .container { padding-left: 16px; padding-right: 16px; }
      .nav-logo-text { display: none; }
      .nav-logo img { height: 44px; }
      .hero-stats { flex-direction: column; align-items: center; gap: 20px; text-align: center; }
      .hero-stat { text-align: center; width: 100%; }
    }

/* ── Founder block ── */
.founder-grid {
  display: flex;
  flex-direction: column;
  gap: 32px;
  margin-top: 36px;
}
.founder-profile {
  display: flex;
  align-items: center;
  gap: 28px;
}
.founder-photo-wrap {
  width: 160px;
  min-width: 160px;
  max-width: 160px;
  aspect-ratio: 3 / 4;
  border-radius: 16px;
  overflow: hidden;
  box-shadow:
    0 0 0 1px rgba(74, 127, 165, 0.4),
    0 0 24px rgba(74, 127, 165, 0.35),
    0 0 60px rgba(74, 127, 165, 0.25);
  transition: box-shadow 0.4s ease;
}
.founder-photo-wrap:hover {
  box-shadow:
    0 0 0 1px rgba(74, 127, 165, 0.6),
    0 0 32px rgba(74, 127, 165, 0.5),
    0 0 80px rgba(74, 127, 165, 0.4);
}
.founder-photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center top;
  display: block;
  border-radius: 16px;
}
.founder-meta {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  text-align: left;
  flex: 1;
}
.founder-name {
  font-family: 'Space Grotesk', sans-serif;
  font-weight: 700;
  font-size: 22px;
  color: #0F1424;
  margin-top: 0;
  letter-spacing: -0.01em;
  display: flex;
  align-items: center;
  gap: 10px;
}
.founder-role {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
  font-size: 12px;
  color: var(--color-avio, #4A7FA5);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  margin-top: 6px;
}
.founder-text {
  width: 100%;
}
.founder-text .about-text {
  font-size: 16px;
  line-height: 1.75;
  color: #334155 !important;
  margin-bottom: 20px;
}
@media (max-width: 640px) {
  .founder-profile {
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 20px;
  }
  .founder-meta {
    align-items: center;
    text-align: center;
  }
  .founder-photo-wrap {
    width: 190px;
    max-width: 190px;
  }
  .founder-credentials {
    border-left: none;
    border-top: 2px solid var(--color-avio, #4A7FA5);
    padding: 12px 0 0;
    text-align: center;
  }
}

/* ── Social link (LinkedIn) ── */
.social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #6B7A99;
  transition: color 0.2s ease, transform 0.2s ease;
}
.social-link:hover { color: #4A7FA5; transform: translateY(-1px); }
.social-link svg { display: block; }
.founder-linkedin { margin-left: 8px; vertical-align: middle; }
.footer-links .social-link { padding: 2px; }

/* ── FAQ "Mostra tutte" toggle (mobile only) ── */
.faq-toggle-all {
  display: none;
  margin: 24px auto 0;
  padding: 12px 24px;
  background: transparent;
  border: 1px solid rgba(74, 127, 165, 0.5);
  border-radius: 999px;
  color: #fff;
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s ease, border-color 0.2s ease;
}
.faq-toggle-all:hover { background: rgba(74, 127, 165, 0.15); border-color: #4A7FA5; }

/* ── Fixed mobile CTA ── */
.mobile-cta {
  display: none;
  position: fixed;
  left: 16px;
  right: 16px;
  bottom: 16px;
  z-index: 90;
  padding: 14px 20px;
  background: #4A7FA5;
  color: #ffffff;
  text-align: center;
  text-decoration: none;
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 15px;
  font-weight: 600;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(74, 127, 165, 0.45), 0 2px 8px rgba(0,0,0,0.3);
  transition: transform 0.25s ease, opacity 0.25s ease;
}
.mobile-cta.hidden {
  opacity: 0;
  transform: translateY(120%);
  pointer-events: none;
}

/* ── Mobile optimisations (≤767px) ── */
@media (max-width: 767px) {
  /* Hero title smaller */
  .hero-title {
    font-size: 36px !important;
    line-height: 1.1 !important;
  }

  /* Hero stats: griglia 3 colonne compatta, niente scroll orizzontale */
  .hero-stats {
    display: grid !important;
    grid-template-columns: repeat(3, 1fr) !important;
    flex-direction: unset !important;
    flex-wrap: unset !important;
    overflow: visible !important;
    gap: 8px !important;
    padding: 4px 0 0 !important;
    margin: 0 !important;
    width: 100%;
  }
  .hero-stat {
    flex: unset !important;
    min-width: 0 !important;
    width: auto !important;
    text-align: center !important;
    padding: 12px 8px !important;
    border: 1px solid rgba(255,255,255,0.10);
    border-radius: 12px;
    background: rgba(255,255,255,0.03);
  }
  .hero-stat-divider { display: none !important; }
  .hero-stat-num {
    font-size: clamp(18px, 5.2vw, 24px) !important;
    line-height: 1.1 !important;
    display: block;
    white-space: nowrap !important;
    word-break: keep-all !important;
    overflow-wrap: normal !important;
    hyphens: none !important;
  }
  .hero-stat-label {
    font-size: 11px !important;
    line-height: 1.25 !important;
    margin-top: 6px;
    display: block;
    white-space: normal !important;
  }


  /* Come Funziona: accordion verticale */
  .steps-grid {
    display: flex !important;
    flex-direction: column;
    gap: 12px !important;
  }
  .step-item {
    display: grid;
    grid-template-columns: 56px 1fr auto;
    align-items: center;
    gap: 14px;
    text-align: left !important;
    padding: 16px !important;
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 14px;
    background: rgba(255,255,255,0.02);
    cursor: pointer;
    position: relative;
  }
  .step-item .step-num { margin: 0 !important; }
  .step-item .step-title { margin: 0 !important; grid-column: 2; }
  .step-item::after {
    content: '+';
    grid-column: 3;
    font-size: 24px;
    color: #4A7FA5;
    font-weight: 300;
    line-height: 1;
    transition: transform 0.25s ease;
  }
  .step-item.open::after { transform: rotate(45deg); }
  .step-item .step-desc {
    grid-column: 1 / -1;
    max-height: 0;
    overflow: hidden;
    margin: 0;
    transition: max-height 0.3s ease, margin 0.3s ease;
  }
  .step-item.open .step-desc {
    max-height: 300px;
    margin-top: 8px;
  }

  /* FAQ: nascondi extras finché non si espande */
  .faq-extra { display: none; }
  .faq-extra.show { display: block; }
  .faq-toggle-all { display: block; }

  /* Show fixed CTA */
  .mobile-cta { display: block; }

  /* Spazio per non coprire il footer con la CTA fissa */
  footer { padding-bottom: 90px !important; }
}

/* ─── Process video ─── */
.process-video-wrap {
  max-width: 800px;
  margin: 48px auto 56px;
  text-align: center;
}
.process-video {
  width: 100%;
  max-width: 800px;
  display: block;
  border-radius: 16px;
  border: 1px solid rgba(74, 127, 165, 0.4);
  box-shadow:
    0 0 0 1px rgba(74, 127, 165, 0.15),
    0 0 24px rgba(74, 127, 165, 0.35),
    0 0 60px rgba(74, 127, 165, 0.18);
  background: #0a0c12;
}
.process-video-caption {
  margin-top: 18px;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
  color: #6B7A99;
  font-size: 13px;
  letter-spacing: 0.02em;
}
@media (max-width: 767px) {
  .process-video-wrap { margin: 32px auto 40px; }
  .process-video-caption { font-size: 12px; padding: 0 16px; }
}

/* ─── Demo section ─── */
#demo {
  background: #0A0C12;
  padding: 96px 0;
  position: relative;
}
.demo-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 48px;
}
.demo-label {
  color: #3ECFB2;
  font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
}
.demo-video-wrap {
  max-width: 900px;
  margin: 0 auto;
  text-align: center;
}
.demo-video {
  width: 100%;
  max-width: 900px;
  display: block;
  border-radius: 16px;
  border: 1px solid rgba(123, 94, 167, 0.5);
  box-shadow:
    0 0 0 1px rgba(123, 94, 167, 0.15),
    0 0 28px rgba(123, 94, 167, 0.45),
    0 0 70px rgba(123, 94, 167, 0.22);
  background: #0a0c12;
}
.demo-cta-wrap {
  text-align: center;
  margin-top: 36px;
}
.demo-cta { display: inline-flex; align-items: center; }
@media (max-width: 767px) {
  #demo { padding: 64px 0; }
  .demo-header { margin-bottom: 32px; padding: 0 16px; }
}

/* ─── Hero dark-on-video overrides (defeats light theme refresh) ─── */
#hero .hero-title,
#hero .hero-title * {
  color: #FFFFFF !important;
}
#hero .hero-title .highlight,
#hero .hero-title .highlight-italic {
  color: transparent !important;
  -webkit-text-fill-color: transparent !important;
  background: linear-gradient(135deg, #4A7FA5, #7B5EA7, #3ECFB2) !important;
  -webkit-background-clip: text !important;
  background-clip: text !important;
}
#hero .hero-sub { color: #D6DCEA !important; }
#hero .hero-stat-num { color: #FFFFFF !important; }
#hero .hero-stat-label { color: #B4BECF !important; }
#hero .hero-stat-divider { background: rgba(255,255,255,0.18) !important; }
#hero .hero-title,
#hero .hero-sub,
#hero .hero-stat-num,
#hero .hero-stat-label {
  text-shadow: 0 2px 18px rgba(0,0,0,0.6);
}

/* ─── Hero nav contrast override ─── */
nav,
nav.scrolled,
nav:not(.scrolled) {
  background: rgba(10,12,18,0.9) !important;
  border-bottom: 1px solid rgba(255,255,255,0.08) !important;
  backdrop-filter: blur(14px);
}
nav .nav-logo img {
  mix-blend-mode: normal !important;
  filter: drop-shadow(0 8px 18px rgba(0,0,0,0.35));
}
nav .nav-logo-text,
nav .nav-links a {
  color: #FFFFFF !important;
  opacity: 1 !important;
  font-weight: 700 !important;
  text-shadow: 0 2px 14px rgba(0,0,0,0.95);
}
nav .nav-links a { font-size: 15px !important; }
nav .nav-links a:hover {
  color: #FFFFFF !important;
}

#main-nav.hero-readable-nav,
#main-nav.hero-readable-nav.scrolled {
  background: rgba(5,7,12,0.96) !important;
  border-bottom: 1px solid rgba(255,255,255,0.12) !important;
}
#main-nav.hero-readable-nav .nav-logo-text,
#main-nav.hero-readable-nav .nav-links a {
  color: rgb(255,255,255) !important;
  -webkit-text-fill-color: rgb(255,255,255) !important;
  opacity: 1 !important;
  font-weight: 800 !important;
  filter: none !important;
}

#main-nav .nav-hamburger,
#main-nav.hero-readable-nav .nav-hamburger {
  background: transparent !important;
  border: 0 !important;
  -webkit-appearance: none !important;
  appearance: none !important;
  cursor: pointer !important;
  display: none;
}
@media (max-width: 768px) {
  #main-nav .nav-hamburger,
  #main-nav.hero-readable-nav .nav-hamburger {
    display: flex !important;
    flex-direction: column !important;
    gap: 5px !important;
    padding: 8px !important;
    width: 40px !important;
    height: 40px !important;
    align-items: center !important;
    justify-content: center !important;
  }
}
#main-nav .nav-hamburger span,
#main-nav.hero-readable-nav .nav-hamburger span {
  display: block !important;
  width: 24px !important;
  height: 2.5px !important;
  background: #FFFFFF !important;
  opacity: 1 !important;
  border-radius: 2px !important;
  box-shadow: 0 1px 6px rgba(0,0,0,0.75) !important;
}

@media (max-width: 768px) {
  #main-nav.hero-readable-nav .mobile-menu {
    background: #FFFFFF !important;
    border-top: 1px solid rgba(15,20,36,0.10) !important;
    box-shadow: 0 18px 34px rgba(15,20,36,0.14);
  }

  #main-nav.hero-readable-nav .mobile-menu a {
    color: #27324A !important;
    -webkit-text-fill-color: #27324A !important;
    opacity: 1 !important;
  }

  #main-nav.hero-readable-nav .mobile-menu a:last-child {
    color: #4A7FA5 !important;
    -webkit-text-fill-color: #4A7FA5 !important;
  }
}

/* Founder credentials block */
.founder-credentials {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 13px;
  line-height: 1.55;
  color: #6B7A99 !important;
  border-left: 1px solid #4A7FA5;
  padding: 4px 0 4px 12px;
  margin: 14px 0 18px;
  max-width: 640px;
}
.founder-credentials strong {
  color: #8A99B8;
  font-weight: 600;
}
.cred-google-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 8px;
  margin: 0 2px;
  border-radius: 999px;
  background: rgba(255,255,255,0.04);
  border: 1px solid rgba(74,127,165,0.35);
  color: #C9D1E0;
  font-weight: 600;
  vertical-align: middle;
}
.cred-google-badge img {
  display: block;
  border-radius: 2px;
}

/* ═══════════════════════════════════════════════════════════
   RESPONSIVE POLISH PASS — only spacing, overflow, sizing, a11y.
   Does not change colors, content, or section structure.
   ═══════════════════════════════════════════════════════════ */

/* 1 — Universal media safety: nessuna immagine/video sfora mai */
img, video, svg, iframe {
  max-width: 100%;
  height: auto;
}
video { display: block; }

/* 2 — Anti-overflow su titoli e parole lunghe */
h1, h2, h3, h4, .hero-title, .section-title, .servizi-title, .testi-quote {
  overflow-wrap: normal;
  word-break: normal;
  hyphens: none;
  -webkit-hyphens: none;
}

/* 3 — Container coerente e niente scroll orizzontale residuo */
html, body { overflow-x: clip; }
.container { padding-left: clamp(16px, 4vw, 40px); padding-right: clamp(16px, 4vw, 40px); }

/* 4 — Tablet (768–1024): allineamenti e griglie ─────────────── */
@media (min-width: 768px) and (max-width: 1024px) {
  section { padding: 80px 0; }
  .servizi-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
  .testi-grid { grid-template-columns: repeat(2, 1fr); gap: 20px; }
  .testi-proof { grid-template-columns: repeat(4, 1fr); gap: 16px; padding: 24px; }
  .steps-grid { grid-template-columns: repeat(2, 1fr); gap: 28px; }
  .about-grid { grid-template-columns: 1fr; gap: 48px; }
  .contatti-grid { grid-template-columns: 1fr; gap: 40px; }
  .form-two-col { grid-template-columns: 1fr 1fr; }
  .process-video { max-width: 700px; }
  .demo-video { max-width: 760px; }
  .hero-stats { gap: 28px; flex-wrap: wrap; }
}

/* 5 — Mobile (≤767): rifinitura proporzioni e padding ─────────── */
@media (max-width: 767px) {
  section { padding: 56px 0; }
  #demo, #testimonianze, #come-funziona { padding: 56px 0; }

  /* Hero proporzionato: titolo legibile, sub non gigante, CTA piene */
  .hero-title { font-size: clamp(30px, 8.5vw, 40px) !important; }
  .hero-sub  { font-size: 15px !important; line-height: 1.55 !important; }
  .hero-content { padding-top: 12px; padding-bottom: 12px; }
  .hero-cta-group .btn { font-size: 15px; padding: 14px 18px; }

  /* Foto founder centrata, mai tagliata, dimensione contenuta */
  .founder-col { max-width: 240px; margin: 0 auto; }
  .founder-photo-wrap { aspect-ratio: 3 / 4; max-width: 240px; margin: 0 auto; }
  .founder-photo { object-position: center top; }
  .founder-credentials { max-width: 100%; font-size: 12.5px; }

  /* Form contatti: campi grandi (no zoom iOS), padding comodo, bottone full-width */
  .contact-form input,
  .contact-form textarea,
  .contact-form select {
    font-size: 16px !important;
    padding: 12px 14px !important;
    width: 100%;
    box-sizing: border-box;
  }
  .contact-form textarea { min-height: 120px; }
  .contact-form label { font-size: 13px; }
  .contact-form .btn { width: 100%; justify-content: center; font-size: 15px; padding: 14px 18px; }
  .form-two-col { gap: 14px; }

  /* Video: mai più larghi dello schermo, niente shadow esagerate che laggano */
  .process-video-wrap, .demo-video-wrap { padding: 0 12px; }
  .process-video, .demo-video {
    box-shadow:
      0 0 0 1px rgba(74,127,165,0.18),
      0 0 18px rgba(74,127,165,0.25) !important;
  }
  .demo-video {
    box-shadow:
      0 0 0 1px rgba(123,94,167,0.18),
      0 0 18px rgba(123,94,167,0.30) !important;
  }

  /* Marquee meno aggressivo su mobile */
  .marquee-band { margin: 32px -20px; padding: 18px 0; }

  /* Testimonianze: proof grid in 2 colonne pulite */
  .testi-proof { grid-template-columns: repeat(2, 1fr) !important; gap: 14px; padding: 18px; }
  .testi-proof-num { font-size: 26px; }
  .testi-proof-label { font-size: 11px; letter-spacing: 0.06em; }

  /* Service / About / Step / FAQ cards: padding leggibile */
  .service-card, .cs-card, .about-card, .faq-item {
    padding: 18px !important;
    border-radius: 14px;
  }
  .service-title, .step-title { font-size: 17px !important; line-height: 1.3; }
  .service-desc, .step-desc, .about-text, .faq-answer { font-size: 14.5px !important; line-height: 1.6; }
  .section-sub { font-size: 14.5px !important; line-height: 1.55; }

  /* Spaziatura tra header sezione e contenuto */
  .servizi-header, .testi-header, .demo-header { margin-bottom: 28px; }
}

/* 6 — Ridurre animazioni pesanti su mobile + rispettare reduce-motion */
@media (max-width: 767px) {
  .tech-float, .hero-glow { animation: none !important; }
}
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
  .marquee-track { animation: none !important; }
}

/* 7 — Iframe / video background hero: cover sempre, niente bande */
#hero video, .hero-bg video, .hero-bg-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

/* 8 — Anti tap-delay e tocco corretto */
a, button, .btn { -webkit-tap-highlight-color: transparent; touch-action: manipulation; }

/* 9 — Niente shadow gigante che causa repaint costoso sotto i 480px */
@media (max-width: 480px) {
  .service-card, .testi-card, .about-card, .contact-form {
    box-shadow: 0 4px 14px -6px rgba(15,20,36,0.12) !important;
  }
  .marquee-band { box-shadow: 0 10px 24px -14px rgba(123,94,167,0.3); }
}

/* ─── Credibility strip ─── */
.credibility-strip{
  background: #0B1020;
  border-top: 1px solid rgba(255,255,255,0.06);
  border-bottom: 1px solid rgba(255,255,255,0.06);
  padding: 18px 0;
}
.credibility-inner{
  display:flex; align-items:center; justify-content:center;
  flex-wrap:wrap; gap:14px;
  font-family: Inter, system-ui, sans-serif;
}
.credibility-label{
  font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase;
  color: #6B7A99; font-weight: 600;
}
.credibility-clients{ display:inline-flex; align-items:center; gap:12px; flex-wrap:wrap; }
.credibility-client{
  font-size: 15px; font-weight: 600; color: #E6ECF5; letter-spacing: 0.01em;
}
.credibility-sep{ color: #4A7FA5; font-weight: 700; }
@media (max-width: 600px){
  .credibility-strip{ padding: 14px 0; }
  .credibility-label{ font-size: 11px; }
  .credibility-client{ font-size: 14px; }
  .credibility-inner{ flex-direction: column; gap: 10px; text-align: center; }
  .credibility-clients{
    flex-direction: column;
    align-items: center;
    gap: 6px;
  }
  .credibility-sep{ display: none; }
}

/* ─── Light scroll-snap between main sections (desktop only) ─── */
@media (min-width: 1025px) and (hover: hover){
  html{ scroll-snap-type: y proximity; scroll-padding-top: 80px; }
  #hero, #case-studies, #servizi, #come-funziona, #about, #faq, #contatti{
    scroll-snap-align: start;
    scroll-snap-stop: normal;
  }
}

/* ═══════════════════════════════════════════════════
   MOBILE FIXES — 2026-06-10
   ═══════════════════════════════════════════════════ */
@media (max-width: 768px) {
  /* 1) Nav: nascondi "SJM Systems Engineering" su mobile, mantieni logo grande, hamburger evidente */
  #main-nav .nav-logo-text,
  #main-nav.hero-readable-nav .nav-logo-text { display: none !important; }
  #main-nav .nav-logo img { height: 44px !important; }

  /* Hamburger: aggiungi sfondo pill così sembra un bottone, non un "+" */
  #main-nav .nav-hamburger,
  #main-nav.hero-readable-nav .nav-hamburger {
    width: 44px !important;
    height: 44px !important;
    background: rgba(255,255,255,0.08) !important;
    border: 1px solid rgba(255,255,255,0.25) !important;
    border-radius: 10px !important;
    gap: 5px !important;
  }
  #main-nav .nav-hamburger span,
  #main-nav.hero-readable-nav .nav-hamburger span {
    width: 22px !important;
    height: 2.5px !important;
    background: #FFFFFF !important;
    box-shadow: none !important;
    border-radius: 2px !important;
  }

  /* 2) Step numbers: tutti con la gradient attiva (non solo il 01) */
  .step-num,
  .step-item .step-num {
    background: linear-gradient(135deg, #4A7FA5, #7B5EA7) !important;
    border-color: transparent !important;
    color: #FFFFFF !important;
    -webkit-text-fill-color: #FFFFFF !important;
  }

  /* 3) Dashboard operativa: label + value su due righe per evitare squish */
  .about-metric {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 4px !important;
    padding: 14px 0 !important;
  }
  .about-metric-label {
    font-size: 12px !important;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    opacity: 0.8;
  }
  .about-metric-value {
    font-size: 15px !important;
    text-align: left !important;
    line-height: 1.35 !important;
    word-break: break-word;
  }

  /* 4) FAQ: testi più compatti + bottone "Mostra tutte" leggibile */
  .faq-item .faq-question {
    font-size: 15px !important;
    line-height: 1.35 !important;
  }
  .faq-item .faq-answer {
    font-size: 14px !important;
    line-height: 1.55 !important;
  }
  .faq-toggle-all {
    background: #4A7FA5 !important;
    border: 1px solid #4A7FA5 !important;
    color: #FFFFFF !important;
    -webkit-text-fill-color: #FFFFFF !important;
    font-weight: 600 !important;
    font-size: 14px !important;
    padding: 14px 24px !important;
    box-shadow: 0 6px 18px rgba(74,127,165,0.28);
  }
  .faq-toggle-all:hover {
    background: #3d6c8e !important;
    border-color: #3d6c8e !important;
  }

  /* 5) Footer logo più grande e visibile */
  .footer-logo img { height: 48px !important; }
}

/* ═══════════════════════════════════════════════════
   MOBILE HEADER CONTRAST FIX — light readable bar
   ═══════════════════════════════════════════════════ */
@media (max-width: 768px) {
  #main-nav,
  #main-nav.hero-readable-nav,
  #main-nav.hero-readable-nav.scrolled,
  #main-nav:not(.scrolled) {
    background: rgba(255,255,255,0.96) !important;
    border-bottom: 1px solid rgba(15,20,36,0.12) !important;
    box-shadow: 0 8px 24px rgba(15,20,36,0.10) !important;
    backdrop-filter: blur(14px) !important;
  }

  #main-nav .nav-hamburger,
  #main-nav.hero-readable-nav .nav-hamburger {
    background: rgba(15,20,36,0.06) !important;
    border: 1px solid rgba(15,20,36,0.18) !important;
  }

  #main-nav .nav-hamburger span,
  #main-nav.hero-readable-nav .nav-hamburger span {
    background: #0F1424 !important;
  }
}

/* ─── Demo section: dark background, light text override ─── */
#demo .section-title,
#demo .section-title .highlight-italic {
  color: #F7F8FC !important;
}
#demo .section-sub {
  color: rgba(247,248,252,0.72) !important;
}

/* ═══════════════════════════════════════════════════
   FINAL READABILITY PASS — contrast-safe text states
   ═══════════════════════════════════════════════════ */
@media (min-width: 769px) {
  #main-nav .mobile-menu { display: none !important; }
}

#hero .hero-title,
#hero .hero-title span,
#hero .hero-sub,
#hero .hero-stat-num,
#hero .hero-stat-label {
  -webkit-text-fill-color: currentColor;
  text-shadow: 0 2px 18px rgba(0,0,0,0.72) !important;
}

#hero .hero-title .highlight,
#hero .hero-title .highlight-italic {
  background: none !important;
  color: #8FEFE1 !important;
  -webkit-text-fill-color: #8FEFE1 !important;
}

.btn-secondary,
#hero .btn-secondary {
  background: rgba(255,255,255,0.88) !important;
  color: #0F1424 !important;
  -webkit-text-fill-color: #0F1424 !important;
  border-color: rgba(255,255,255,0.72) !important;
}

#servizi .section-title,
#case-studies .section-title,
#come-funziona .section-title,
#about .section-title,
#faq .section-title,
#contatti .section-title,
.service-title,
.step-title,
.faq-question,
.contatti-point-text strong,
.form-success h3 {
  color: #0F1424 !important;
  -webkit-text-fill-color: #0F1424 !important;
}

#servizi .section-sub,
#case-studies .section-sub,
#come-funziona .section-sub,
#about .about-text,
#faq .faq-answer p,
#contatti .section-sub,
.service-desc,
.step-desc,
.cs-problem,
.cs-quote,
.contatti-point-text span,
.form-success p {
  color: #4B5568 !important;
  -webkit-text-fill-color: #4B5568 !important;
}

#demo .section-title,
#demo .section-title span,
#demo .section-sub,
footer,
footer .footer-logo-text,
footer .footer-copy,
footer .footer-links a,
footer .social-link {
  -webkit-text-fill-color: currentColor;
}

footer .footer-links a,
footer .footer-copy,
footer .social-link { color: #D8DEEA !important; }

@media (max-width: 768px) {
  #main-nav .mobile-menu,
  #main-nav.hero-readable-nav .mobile-menu {
    background: #FFFFFF !important;
  }
  #main-nav .mobile-menu a,
  #main-nav.hero-readable-nav .mobile-menu a {
    color: #172033 !important;
    -webkit-text-fill-color: #172033 !important;
    font-weight: 600 !important;
  }
  #main-nav .mobile-menu a:last-child,
  #main-nav.hero-readable-nav .mobile-menu a:last-child {
    color: #2F6F9E !important;
    -webkit-text-fill-color: #2F6F9E !important;
  }
}

/* Hero: no low-contrast clipped gradients on text */
#hero h1.hero-title span.highlight,
#hero h1.hero-title span.highlight-italic,
section#hero h1.hero-title span.highlight,
section#hero h1.hero-title span.highlight-italic {
  background: none !important;
  background-image: none !important;
  -webkit-background-clip: border-box !important;
  background-clip: border-box !important;
  color: #7EF4E5 !important;
  -webkit-text-fill-color: #7EF4E5 !important;
  opacity: 1 !important;
}

@media (max-width: 768px) {
  #hero h1.hero-title span.highlight,
  #hero h1.hero-title span.highlight-italic,
  section#hero h1.hero-title span.highlight,
  section#hero h1.hero-title span.highlight-italic {
    color: #A8FFF4 !important;
    -webkit-text-fill-color: #A8FFF4 !important;
    text-shadow: 0 2px 14px rgba(0,0,0,0.85) !important;
  }
}

/* ─── Phone mockup (replaces sphere in About section) ─── */
.phone-mockup {
  width: 100%;
  max-width: 240px;
  margin: 0 0 24px auto;
  display: flex;
  justify-content: center;
}
.phone-frame {
  position: relative;
  width: 100%;
  aspect-ratio: 9 / 19.5;
  border-radius: 36px;
  padding: 10px;
  background: linear-gradient(160deg, #1a2340 0%, #0F1424 100%);
  border: 1px solid rgba(126,244,229,0.18);
  box-shadow:
    0 30px 60px -20px rgba(15,20,36,0.55),
    0 0 0 1px rgba(255,255,255,0.04) inset,
    0 0 40px -10px rgba(126,244,229,0.15);
  overflow: hidden;
}
.phone-notch {
  position: absolute;
  top: 14px; left: 50%;
  transform: translateX(-50%);
  width: 56px; height: 6px;
  background: #05080F;
  border-radius: 999px;
  z-index: 2;
}
.phone-screen {
  position: relative;
  width: 100%; height: 100%;
  border-radius: 28px;
  background: linear-gradient(180deg, #0B1020 0%, #131a2e 100%);
  padding: 22px 14px 14px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow: hidden;
  color: #E8ECF5;
  font-size: 11px;
  line-height: 1.3;
}
.phone-statusbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 9px;
  font-weight: 600;
  color: rgba(232,236,245,0.7);
  padding: 0 4px;
}
.phone-dots { display: inline-flex; gap: 3px; }
.phone-dots i {
  width: 4px; height: 4px; border-radius: 50%;
  background: rgba(232,236,245,0.7);
}
.phone-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 4px 8px;
  border-bottom: 1px solid rgba(255,255,255,0.06);
}
.phone-avatar {
  width: 28px; height: 28px;
  border-radius: 50%;
  background: linear-gradient(135deg, #7EF4E5, #2F6F9E);
  color: #0F1424;
  font-size: 9px;
  font-weight: 800;
  display: flex;
  align-items: center;
  justify-content: center;
  letter-spacing: 0.02em;
}
.phone-meta { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.phone-name { font-weight: 600; font-size: 11px; color: #F7F8FC; }
.phone-status {
  font-size: 9px;
  color: rgba(232,236,245,0.55);
  display: flex; align-items: center; gap: 4px;
  white-space: nowrap;
}
.phone-dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #7EF4E5;
  box-shadow: 0 0 6px #7EF4E5;
  animation: phone-pulse 1.6s ease-in-out infinite;
}
@keyframes phone-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}
.phone-feed {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
  overflow: hidden;
  position: relative;
  padding: 2px 0;
}
.phone-bubble {
  max-width: 82%;
  padding: 6px 9px;
  border-radius: 12px;
  font-size: 10px;
  line-height: 1.35;
  opacity: 0;
  transform: translateY(8px);
  animation: phone-bubble 14s ease-in-out infinite;
}
.phone-bubble.pb-in {
  align-self: flex-start;
  background: rgba(255,255,255,0.06);
  color: #E8ECF5;
  border-bottom-left-radius: 4px;
}
.phone-bubble.pb-out {
  align-self: flex-end;
  background: linear-gradient(135deg, #7EF4E5, #5fd9c8);
  color: #0F1424;
  border-bottom-right-radius: 4px;
  font-weight: 500;
}
.phone-bubble.pb-1 { animation-delay: 0s; }
.phone-bubble.pb-2 { animation-delay: 1.5s; }
.phone-bubble.pb-3 { animation-delay: 3s; }
.phone-bubble.pb-4 { animation-delay: 5.5s; }
.phone-bubble.pb-5 { animation-delay: 7s; }
@keyframes phone-bubble {
  0%   { opacity: 0; transform: translateY(8px); }
  6%   { opacity: 1; transform: translateY(0); }
  55%  { opacity: 1; transform: translateY(0); }
  65%  { opacity: 0; transform: translateY(-6px); }
  100% { opacity: 0; transform: translateY(-6px); }
}
.phone-typing { display: inline-flex; gap: 3px; padding: 1px 2px; }
.phone-typing i {
  width: 5px; height: 5px;
  border-radius: 50%;
  background: #0F1424;
  opacity: 0.4;
  animation: phone-typing-dot 1.2s ease-in-out infinite;
}
.phone-typing i:nth-child(2) { animation-delay: 0.2s; }
.phone-typing i:nth-child(3) { animation-delay: 0.4s; }
@keyframes phone-typing-dot {
  0%, 100% { opacity: 0.3; transform: translateY(0); }
  50% { opacity: 1; transform: translateY(-2px); }
}
.phone-progress {
  margin-top: auto;
  padding: 8px 4px 2px;
  border-top: 1px solid rgba(255,255,255,0.06);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.phone-progress-label {
  display: flex;
  justify-content: space-between;
  font-size: 9px;
  color: rgba(232,236,245,0.65);
}
.phone-progress-label b { color: #7EF4E5; font-weight: 700; }
.phone-progress-track {
  height: 4px;
  border-radius: 999px;
  background: rgba(255,255,255,0.08);
  overflow: hidden;
}
.phone-progress-bar {
  height: 100%;
  width: 0%;
  background: linear-gradient(90deg, #7EF4E5, #5fd9c8);
  border-radius: 999px;
  animation: phone-progress 14s ease-in-out infinite;
}
@keyframes phone-progress {
  0%   { width: 8%; }
  60%  { width: 62%; }
  100% { width: 90%; }
}

@media (max-width: 768px) {
  .phone-mockup {
    max-width: 200px;
    margin: 0 auto 24px;
  }
}

/* ─── Phone stage with floating log cards ─── */
.phone-stage {
  position: relative;
  width: fit-content;
  margin: 0 auto 32px;
  padding: 24px 0;
}
.phone-stage .phone-mockup {
  margin: 0;
  position: relative;
  z-index: 2;
  width: 220px;
  max-width: 220px;
}
.float-card {
  position: absolute;
  display: none;
  align-items: center;
  gap: 6px;
  padding: 6px 9px;
  background: rgba(15,20,36,0.94);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.08);
  border-radius: 9px;
  box-shadow: 0 10px 24px -12px rgba(15,20,36,0.5);
  color: #F7F8FC;
  z-index: 3;
  white-space: nowrap;
  animation: float-card 6s ease-in-out infinite;
}
.fc-icon {
  width: 20px; height: 20px;
  border-radius: 6px;
  background: rgba(126,244,229,0.14);
  color: #7EF4E5;
  display: grid;
  place-items: center;
  font-size: 10px;
  flex-shrink: 0;
}
.fc-body { display: flex; flex-direction: column; gap: 1px; }
.fc-title {
  font-size: 9.5px;
  font-weight: 600;
  color: #F7F8FC;
  line-height: 1.2;
}
.fc-meta {
  font-size: 8.5px;
  color: rgba(247,248,252,0.55);
  line-height: 1.2;
  letter-spacing: 0.02em;
}

/* Desktop: 3 cards stacked on the LEFT of the phone */
@media (min-width: 1024px) {
  .float-card { display: flex; }
  .fc-tl { top: 20px;                              right: calc(100% + 14px); animation-delay: 0s; }
  .fc-cl { top: 50%; transform: translateY(-50%);  right: calc(100% + 14px); animation-delay: 1.2s; }
  .fc-br { bottom: 20px;                           right: calc(100% + 14px); animation-delay: 2.4s; }
  .fc-cl { animation: float-card-mid 6s ease-in-out infinite 1.2s; }
}

@keyframes float-card {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-4px); }
}
@keyframes float-card-mid {
  0%, 100% { transform: translateY(-50%); }
  50%      { transform: translateY(calc(-50% - 4px)); }
}

/* Tablet: hide cards */
@media (max-width: 1023px) {
  .float-card { display: none; }
}

/* Mobile: clean phone */
@media (max-width: 767px) {
  .phone-stage .phone-mockup { width: 200px; max-width: 200px; }
}




/* Chatbot SJM — widget stabile, senza script esterno fragile */
.sjm-chat-widget {
  position: fixed;
  right: 20px;
  bottom: 20px;
  z-index: 2147483647;
}

.sjm-chat-panel {
  position: fixed;
  right: 20px;
  bottom: 92px;
  width: min(380px, calc(100vw - 40px));
  height: min(560px, calc(100vh - 124px));
  box-sizing: border-box;
  overflow: hidden;
  border: 1px solid rgba(255,255,255,0.85);
  border-radius: 15px;
  background: #FFFFFF;
  box-shadow: 0 24px 80px rgba(3,7,18,0.35);
}

.sjm-chat-panel iframe {
  display: block;
  width: 100% !important;
  max-width: none !important;
  height: 100% !important;
  border: 0;
}

.sjm-chat-toggle {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border: 2px solid #FFFFFF;
  border-radius: 50%;
  background: #3ECFB2;
  color: #050914;
  font-size: 42px;
  line-height: 1;
  font-weight: 500;
  box-shadow: 0 18px 46px rgba(3,7,18,0.28);
}

.sjm-chat-toggle span {
  transform: translateY(-2px);
}

@media (max-width: 640px) {
  .sjm-chat-widget {
    right: 16px;
    bottom: 14px;
  }
  .sjm-chat-toggle {
    width: 52px;
    height: 52px;
    font-size: 36px;
  }
  .sjm-chat-panel {
    top: 76px !important;
    right: 12px !important;
    bottom: 76px !important;
    left: 12px !important;
    width: auto !important;
    height: auto !important;
    max-width: none !important;
    max-height: none !important;
    transform: none !important;
  }
}

/* ─── Sezione Diagnosi del Dolore (Problema) ─── */
.problema-section {
  padding: 104px 0;
  background: linear-gradient(180deg, #0B0F19 0%, #0F1524 50%, #0B0F19 100%);
  border-top: 1px solid rgba(74, 127, 165, 0.25);
  border-bottom: 1px solid rgba(74, 127, 165, 0.25);
  position: relative;
  overflow: hidden;
}
.problema-section::before {
  content: '';
  position: absolute;
  top: -120px;
  right: 8%;
  width: 520px;
  height: 520px;
  background: radial-gradient(circle, rgba(123, 94, 167, 0.16) 0%, transparent 70%);
  pointer-events: none;
}
.problema-section::after {
  content: '';
  position: absolute;
  bottom: -120px;
  left: 5%;
  width: 480px;
  height: 480px;
  background: radial-gradient(circle, rgba(62, 207, 178, 0.14) 0%, transparent 70%);
  pointer-events: none;
}
.problema-header {
  margin-bottom: 56px;
  position: relative;
  z-index: 2;
}
.problema-section .section-label {
  display: inline-block;
  font-family: var(--font-mono);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #3ECFB2 !important;
  background: rgba(62, 207, 178, 0.1);
  border: 1px solid rgba(62, 207, 178, 0.3);
  padding: 6px 14px;
  border-radius: 999px;
  margin-bottom: 20px;
}
.problema-section .section-title {
  font-family: var(--font-display);
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  line-height: 1.2;
  color: #FFFFFF !important;
  -webkit-text-fill-color: #FFFFFF !important;
  margin-bottom: 18px;
}
.problema-section .section-sub {
  font-size: 17px;
  line-height: 1.7;
  color: #94A3B8 !important;
  -webkit-text-fill-color: #94A3B8 !important;
  max-width: 640px;
}
.problema-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-bottom: 44px;
  position: relative;
  z-index: 2;
}
.problema-card {
  background: #121829 !important;
  border: 1px solid rgba(74, 127, 165, 0.35) !important;
  border-radius: 14px;
  padding: 32px;
  position: relative;
  overflow: hidden;
  box-shadow: 0 12px 36px -10px rgba(0, 0, 0, 0.5);
  transition: border-color var(--transition), transform var(--transition), box-shadow var(--transition);
}
.problema-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-verdino, #3ECFB2), var(--color-avio, #4A7FA5));
  opacity: 0.85;
  transition: opacity var(--transition);
}
.problema-card:hover {
  border-color: rgba(62, 207, 178, 0.6) !important;
  transform: translateY(-4px);
  box-shadow: 0 20px 48px -10px rgba(62, 207, 178, 0.18), 0 12px 30px rgba(0,0,0,0.6);
}
.problema-card:hover::before {
  opacity: 1;
}
.problema-card-num {
  font-family: var(--font-mono);
  font-size: 13px;
  font-weight: 700;
  color: #38BDF8 !important;
  -webkit-text-fill-color: #38BDF8 !important;
  letter-spacing: 0.08em;
  margin-bottom: 14px;
}
.problema-card-title {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: #FFFFFF !important;
  -webkit-text-fill-color: #FFFFFF !important;
  margin-bottom: 12px;
  line-height: 1.3;
}
.problema-card-desc {
  font-size: 15px;
  color: #CBD5E1 !important;
  -webkit-text-fill-color: #CBD5E1 !important;
  line-height: 1.65;
}
.problema-stacco {
  text-align: center;
  max-width: 820px;
  margin: 0 auto;
  font-size: 17px;
  font-weight: 600;
  color: #FFFFFF !important;
  -webkit-text-fill-color: #FFFFFF !important;
  line-height: 1.6;
  padding: 24px 36px;
  background: linear-gradient(135deg, rgba(18, 24, 41, 0.95), rgba(15, 21, 36, 0.98));
  border: 1px solid rgba(62, 207, 178, 0.35);
  border-radius: 12px;
  box-shadow: 0 16px 40px -15px rgba(0, 0, 0, 0.6);
  position: relative;
  z-index: 2;
}

/* ─── Sezione / Banner Inerzia ─── */
.inerzia-section {
  padding: 80px 0 0 0;
}
.inerzia-banner {
  background: linear-gradient(135deg, #111520, #0B0F19);
  border: 1px solid rgba(62, 207, 178, 0.25);
  border-radius: 16px;
  padding: 56px 48px;
  text-align: center;
  position: relative;
  overflow: hidden;
  box-shadow: 0 24px 64px -20px rgba(0,0,0,0.5);
}
.inerzia-banner::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-viola, #7B5EA7), var(--color-verdino, #3ECFB2));
}
.inerzia-banner .inerzia-title,
.inerzia-title {
  font-family: var(--font-display);
  font-size: clamp(26px, 3.5vw, 36px);
  font-weight: 700;
  color: #FFFFFF !important;
  -webkit-text-fill-color: #FFFFFF !important;
  line-height: 1.25;
  margin-bottom: 20px;
  max-width: 820px;
  margin-left: auto;
  margin-right: auto;
}
.inerzia-banner .inerzia-desc,
.inerzia-desc {
  font-size: 17px;
  color: #E2E8F0 !important;
  -webkit-text-fill-color: #E2E8F0 !important;
  opacity: 0.95;
  line-height: 1.7;
  max-width: 720px;
  margin: 0 auto 32px auto;
}
.inerzia-actions {
  display: flex;
  justify-content: center;
}

@media (max-width: 768px) {
  .problema-grid {
    grid-template-columns: 1fr;
  }
  .inerzia-banner {
    padding: 36px 20px;
  }
  .problema-stacco {
    font-size: 15px;
    padding: 18px 20px;
  }
}

/* ─── Fix contrasto, logo navbar, reveal, cookie banner, mobile CTA e sezione Reels ─── */
.nav-logo img {
  height: 44px !important;
  width: 44px !important;
  object-fit: contain;
  mix-blend-mode: normal !important;
}
.footer-logo img {
  height: 36px !important;
  width: 36px !important;
  object-fit: contain;
}
.service-tag {
  color: #0D6E5C !important;
  -webkit-text-fill-color: #0D6E5C !important;
  border: 1px solid rgba(13, 110, 92, 0.28) !important;
  background: rgba(62, 207, 178, 0.14) !important;
  font-weight: 600 !important;
}
.section-label {
  color: #0D6E5C;
}
#hero .section-label,
#problema .section-label,
#reels .section-label,
#inerzia .section-label {
  color: #3ECFB2;
}

/* Card Casi Studio scansionabili (numeri in evidenza) */
.cs-metric {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
  padding-bottom: 12px;
  border-bottom: 1px solid #E4E8F2;
}
.cs-metric-num {
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: #0F1424;
  line-height: 1.1;
}
.cs-metric-badge {
  font-family: var(--font-mono, monospace);
  font-size: 11px;
  font-weight: 600;
  color: #0D6E5C;
  background: rgba(62, 207, 178, 0.14);
  border: 1px solid rgba(13, 110, 92, 0.25);
  padding: 3px 9px;
  border-radius: 999px;
  white-space: nowrap;
}
.cs-problem {
  margin-bottom: 12px;
  padding-bottom: 12px;
  font-size: 14px;
  line-height: 1.55;
  color: #334155 !important;
}
.cs-result {
  display: block !important;
  font-size: 14px;
  line-height: 1.55;
  color: #0F1424 !important;
  margin-bottom: 12px;
}
.privacy-nav .btn,
.prenota-nav .btn {
  width: auto !important;
  flex-shrink: 0;
}
.cs-quote {
  font-size: 13px;
  color: #475569 !important;
  border-left: 2px solid #3ECFB2;
  padding-left: 12px;
  padding-top: 8px;
}

/* Sezione Video Reels reali (@sjmsystems.it) */
#reels {
  background: #0A0C12;
  padding: 88px 0;
  position: relative;
}
.reels-header {
  text-align: center;
  max-width: 720px;
  margin: 0 auto 48px;
}
.reels-header .section-title {
  color: #FFFFFF !important;
  -webkit-text-fill-color: #FFFFFF !important;
}
.reels-header .section-sub {
  color: #B6C2D9 !important;
  -webkit-text-fill-color: #B6C2D9 !important;
  margin: 0 auto;
}
.reels-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
  align-items: stretch;
}
.reel-card {
  background: #111625;
  border: 1px solid rgba(62, 207, 178, 0.24);
  border-radius: 16px;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: 0 18px 46px rgba(0, 0, 0, 0.45);
}
.reel-tag {
  font-family: var(--font-mono, monospace);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #3ECFB2;
}
.reel-video-box {
  width: 100%;
  aspect-ratio: 9 / 16;
  border-radius: 12px;
  overflow: hidden;
  background: #06080E;
  border: 1px solid rgba(255, 255, 255, 0.12);
}
.reel-video-box video {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}
.reel-title {
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 18px;
  font-weight: 700;
  color: #FFFFFF;
  line-height: 1.25;
}
.reel-desc {
  font-size: 14px;
  color: #CBD5E1;
  line-height: 1.55;
  margin-top: auto;
}
.reels-ai-note {
  margin-top: 28px;
  text-align: center;
  font-family: var(--font-mono, monospace);
  font-size: 12px;
  color: #94A3B8;
}
.reels-cta-wrap {
  text-align: center;
  margin-top: 32px;
}

/* Differenziatori tecnici (Zero lock-in, deterministico, AI Act) */
.pillars-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 18px;
  margin-top: 36px;
}
.pillar-box {
  background: rgba(255, 255, 255, 0.85);
  border: 1px solid #E4E8F2;
  border-radius: 12px;
  padding: 20px 22px;
  box-shadow: 0 8px 24px -12px rgba(15, 20, 36, 0.08);
}
.pillar-box strong {
  display: block;
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-size: 16px;
  color: #0F1424;
  margin-bottom: 6px;
}
.pillar-box span {
  font-size: 13.5px;
  color: #475569;
  line-height: 1.55;
}

/* Pannello Contatti pulito (Calendly + Chat + Email diretta) */
.contact-panel {
  background: #FFFFFF;
  border: 1px solid #E4E8F2;
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 18px 44px -16px rgba(15, 20, 36, 0.12);
}
.contact-booking-box {
  background: rgba(62, 207, 178, 0.10);
  border: 1px solid rgba(13, 110, 92, 0.25);
  border-radius: 12px;
  padding: 24px 20px;
  text-align: center;
  margin-bottom: 20px;
}
.contact-booking-title {
  font-family: var(--font-display, 'Space Grotesk', sans-serif);
  font-weight: 700;
  color: #0F1424 !important;
  -webkit-text-fill-color: #0F1424 !important;
  font-size: 18px;
  margin-bottom: 8px;
}
.contact-booking-sub {
  font-size: 14px;
  color: #334155 !important;
  line-height: 1.55;
  margin-bottom: 16px;
}
.contact-alt-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.contact-alt-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 16px;
  border-radius: 10px;
  border: 1px solid #E4E8F2;
  background: #F8FAFC;
}
.contact-alt-info strong {
  display: block;
  font-size: 14px;
  color: #0F1424;
}
.contact-alt-info span {
  font-size: 13px;
  color: #475569;
}
.contact-alt-actions {
  display: flex;
  gap: 8px;
  flex-shrink: 0;
}
.contact-mini-btn {
  padding: 8px 14px;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 600;
  border: 1px solid #CBD5E1;
  background: #FFFFFF;
  color: #0F1424;
  cursor: pointer;
  white-space: nowrap;
}
.contact-mini-btn.primary {
  background: #0F1424;
  border-color: #0F1424;
  color: #FFFFFF;
}

/* Cookie banner responsive (mai sovrapposto a chat o CTA su mobile) */
.sjm-cookie-banner {
  position: fixed;
  left: 20px;
  bottom: 20px;
  z-index: 2147483640;
  width: min(400px, calc(100vw - 40px));
  background: #0F1424;
  color: #F7F8FC;
  border: 1px solid rgba(62, 207, 178, 0.35);
  border-radius: 14px;
  padding: 16px 18px;
  box-shadow: 0 20px 50px rgba(3, 7, 18, 0.45);
  font-family: var(--font-body, 'Inter', sans-serif);
  font-size: 13.5px;
  line-height: 1.5;
}
.sjm-cookie-head {
  margin-bottom: 6px;
  color: #FFFFFF;
  font-size: 14px;
}
.sjm-cookie-copy {
  margin: 0 0 12px 0;
  color: #C6D0E3;
}
.sjm-cookie-copy a {
  color: #3ECFB2;
  text-decoration: underline;
}
.sjm-cookie-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.sjm-cookie-btn {
  flex: 1 1 135px;
  padding: 9px 12px;
  border-radius: 8px;
  font-weight: 600;
  font-size: 13px;
  cursor: pointer;
}
.sjm-cookie-btn-ghost {
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: transparent;
  color: #FFFFFF;
}
.sjm-cookie-btn-accept {
  border: 1px solid #3ECFB2;
  background: #3ECFB2;
  color: #061014;
  font-weight: 700;
}

/* Mobile CTA e chat launcher separati con margine netto */
@media (max-width: 900px) {
  .reels-grid {
    grid-template-columns: 1fr;
    max-width: 340px;
    margin: 0 auto;
  }
  .pillars-strip {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 767px) {
  .mobile-cta {
    display: flex !important;
    align-items: center;
    justify-content: center;
    left: 14px !important;
    right: 86px !important;
    bottom: 16px !important;
    min-height: 54px;
    padding: 10px 14px !important;
    font-size: 13.5px !important;
    line-height: 1.25;
  }
  body.cookie-banner-open .mobile-cta {
    opacity: 0;
    pointer-events: none;
  }
  .sjm-cookie-banner {
    left: 14px;
    right: 14px;
    bottom: 90px;
    width: auto;
  }
  .contact-alt-card {
    flex-direction: column;
    align-items: flex-start;
  }
}


`;export{n as c};
