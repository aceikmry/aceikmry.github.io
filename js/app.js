/* =========================================================================
   APPLICATION JS — PORTFOLIO V6 AYMERICK ALGUACIL
   All V5 features preserved + Restored & Upgraded Contextual Animations
   (Curved airplane trajectories with contrails, connected moving PCBs,
   studies, team network, martial shockwaves, field work + card SVG scenes
   + passion photos + fullscreen lightbox + 3-mode oscilloscope + FR/EN + Dark/Light)
   ========================================================================= */

(function () {
  "use strict";

  // ---------------- STATE ----------------
  let currentLang = "fr";
  try {
    const savedLang = localStorage.getItem("portfolio_lang");
    if (savedLang === "fr" || savedLang === "en") currentLang = savedLang;
  } catch (e) {}

  let activeFilter = "all";
  let currentProject = null;
  let currentMediaIdx = 0;

  // Contextual background theme state (planes | electronics | studies | team | martial | work)
  let sectionTheme = "planes";
  let hoverTheme = null;
  let currentBgTheme = "planes";
  let targetBgTheme = "planes";
  let bgThemeAlpha = 1;

  function setHoverTheme(theme) {
    hoverTheme = theme;
    syncBgTheme();
  }

  function clearHoverTheme() {
    hoverTheme = null;
    syncBgTheme();
  }

  function syncBgTheme() {
    targetBgTheme = hoverTheme || sectionTheme || "planes";
  }

  function attachBgHover(el, theme) {
    if (!el || !theme) return;
    el.addEventListener("mouseenter", () => setHoverTheme(theme));
    el.addEventListener("mouseleave", clearHoverTheme);
  }

  // Lightbox state (supports both project carousels and single passion photos)
  let lbImages = []; // [{ src, caption }]
  let lbIdx = 0;
  let lbScale = 1;
  let lbX = 0;
  let lbY = 0;
  let lbDragging = false;
  let lbStartX = 0;
  let lbStartY = 0;

  // Oscilloscope state
  let scopeMode = "pwm";
  let scopeParam = 50;
  let scopePhase = 0;

  // ---------------- HELPERS ----------------
  function t(path) {
    const parts = path.split(".");
    let cur = UI_STRINGS[currentLang] || UI_STRINGS.fr;
    for (const p of parts) {
      if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
        cur = cur[p];
      } else {
        return path;
      }
    }
    return cur;
  }

  function loc(obj) {
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[currentLang] || obj.fr || "";
  }

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  // ---------------- THEME TOGGLE (DARK / LIGHT) ----------------
  const themeToggleBtn = document.getElementById("theme-toggle");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("portfolio_theme", theme);
    } catch (e) {}
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(cur === "dark" ? "light" : "dark");
    });
  }

  // ---------------- BILINGUAL SWITCH (FR / EN) ----------------
  const langBtns = document.querySelectorAll(".lang-btn");

  function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    document.querySelectorAll("[data-i18n]").forEach(el => {
      el.textContent = t(el.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      el.innerHTML = t(el.dataset.i18nHtml);
    });

    const nameInput = document.getElementById("sender-name");
    const emailInput = document.getElementById("sender-email");
    const subjInput = document.getElementById("sender-subject");
    const msgInput = document.getElementById("sender-message");

    if (nameInput) nameInput.placeholder = t("form.namePh");
    if (emailInput) emailInput.placeholder = t("form.emailPh");
    if (msgInput) msgInput.placeholder = t("form.messagePh");
    if (subjInput) {
      const frDef = UI_STRINGS.fr.form.subjectDefault;
      const enDef = UI_STRINGS.en.form.subjectDefault;
      if (subjInput.value === frDef || subjInput.value === enDef || !subjInput.value.trim()) {
        subjInput.value = t("form.subjectDefault");
      }
    }

    langBtns.forEach(btn => {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    updateScopeLabels();
  }

  function setLanguage(lang) {
    if (lang !== "fr" && lang !== "en") return;
    currentLang = lang;
    try {
      localStorage.setItem("portfolio_lang", lang);
    } catch (e) {}
    applyStaticTranslations();
    renderFilters();
    renderProjects();
    renderSkills();
    renderReferentiel();
    renderParcours();
    if (currentProject) {
      openModal(currentProject, false, currentMediaIdx);
    }
  }

  langBtns.forEach(btn => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  // Attach static data-bg-hover attributes from HTML
  document.querySelectorAll("[data-bg-hover]").forEach(el => {
    attachBgHover(el, el.dataset.bgHover);
  });

  // ---------------- MOBILE NAV, SCROLLSPY & SECTION BACKGROUND SYNC ----------------
  const navToggle = document.getElementById("nav-toggle");
  const navLinksEl = document.getElementById("nav-links");
  const navItems = document.querySelectorAll(".nav-link[data-section]");

  if (navToggle && navLinksEl) {
    navToggle.addEventListener("click", () => {
      const open = navLinksEl.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinksEl.querySelectorAll("a").forEach(a => {
      a.addEventListener("click", () => {
        navLinksEl.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const spySections = ["projets", "competences", "referentiel", "parcours", "contact"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  const themedSections = Array.from(document.querySelectorAll("section[data-bg-theme]"));

  function updateScrollState() {
    const scrollPos = window.scrollY + 160;
    let activeId = "";
    for (const sec of spySections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }
    navItems.forEach(link => {
      link.classList.toggle("active", link.dataset.section === activeId);
    });

    // Update ambient background theme based on active section
    const midScreen = window.scrollY + window.innerHeight * 0.42;
    for (const sec of themedSections) {
      if (sec.offsetTop <= midScreen && sec.offsetTop + sec.offsetHeight > midScreen) {
        sectionTheme = sec.dataset.bgTheme;
        syncBgTheme();
        break;
      }
    }
  }
  window.addEventListener("scroll", updateScrollState, { passive: true });
  updateScrollState();

  // ---------------- CARD SVG SCENES (RESTORED FROM V4) ----------------
  const CARD_SCENES = {
    plane: `
      <div class="card-bg-scene scene-plane" aria-hidden="true">
        <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path class="runway-line" d="M12 68 L62 52" stroke-dasharray="4 4"/>
          <path d="M35 45 L95 20 L78 44 L86 52 L72 48 L58 58 L56 46 L35 45 Z"/>
          <path d="M56 46 L95 20"/>
        </svg>
      </div>`,
    geii: `
      <div class="card-bg-scene scene-geii" aria-hidden="true">
        <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <rect x="44" y="20" width="36" height="36" rx="5"/>
          <rect x="53" y="29" width="18" height="18" rx="2"/>
          <path d="M34 30h10M34 38h10M34 46h10M80 30h10M80 38h10M80 46h10"/>
          <path class="signal-pulse" d="M10 66 L36 66 L44 54 L52 72 L60 66 L110 66"/>
        </svg>
      </div>`,
    bac: `
      <div class="card-bg-scene scene-bac" aria-hidden="true">
        <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="60,16 102,34 60,52 18,34"/>
          <path d="M34 42 v15 c0 7 52 7 52 0 V42"/>
          <path d="M98 36 v22"/>
        </svg>
      </div>`,
    bde: `
      <div class="card-bg-scene scene-bde" aria-hidden="true">
        <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="60" cy="28" r="9"/>
          <path d="M44 56 c0-9 32-9 32 0"/>
          <circle cx="32" cy="36" r="7"/>
          <path d="M20 58 c0-7 24-7 24 0"/>
          <circle cx="88" cy="36" r="7"/>
          <path d="M76 58 c0-7 24-7 24 0"/>
        </svg>
      </div>`,
    pokawa: `
      <div class="card-bg-scene scene-pokawa" aria-hidden="true">
        <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M26 38 h68 c0 20 -14 30 -34 30 S26 58 26 38 Z"/>
          <path d="M42 38 c4-10 14-14 22-8"/>
          <path d="M62 38 c4-12 16-14 22-4"/>
          <line x1="74" y1="14" x2="96" y2="32"/>
        </svg>
      </div>`,
    agri: `
      <div class="card-bg-scene scene-agri" aria-hidden="true">
        <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M60 72 V20"/>
          <path d="M60 56 C44 52 38 40 44 32 C52 36 58 46 60 56 Z"/>
          <path d="M60 46 C76 42 82 30 76 22 C68 26 62 36 60 46 Z"/>
          <path d="M60 32 C48 28 44 18 50 12 C56 16 59 24 60 32 Z"/>
        </svg>
      </div>`,
    martial: `
      <div class="card-bg-scene scene-martial" aria-hidden="true">
        <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M40 28 h34 c10 0 16 6 16 15 s-6 15 -16 15 H40 c-6 0 -10 -4 -10 -10 V38 c0 -6 4 -10 10 -10 Z"/>
          <path d="M52 28 v14 h20"/>
          <path d="M98 30 l10 -6 M100 43 h12 M98 56 l10 6"/>
        </svg>
      </div>`,
    book: `
      <div class="card-bg-scene scene-book" aria-hidden="true">
        <svg viewBox="0 0 120 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M60 24 c-12-6 -28-6 -38 0 v38 c10-6 26-6 38 0"/>
          <path d="M60 24 c12-6 28-6 38 0 v38 c-10-6 -26-6 -38 0"/>
          <line x1="60" y1="24" x2="60" y2="62"/>
        </svg>
      </div>`
  };

  // ---------------- UPGRADED CONTEXTUAL AMBIENT ANIMATION ENGINE ----------------
  const bg = document.getElementById("ambient-canvas");
  if (bg) {
    const ctx = bg.getContext("2d");
    let w = 0;
    let h = 0;
    let planes = [];
    let pcbNodes = [];
    let sprites = [];
    let pads = [];
    let packetT = 0;
    const FORMULAS = ["U = R·I", "f = 1/T", "H(jω)", "P = U·I", "∫ f(t)dt", "Δφ", "Σ I = 0"];

    function palette() {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      return isLight
        ? {
            copper: "181, 103, 27",
            pcb: "21, 128, 61",
            strokeAlpha: 0.44,
            fillAlpha: 0.14,
            traceAlpha: 0.08
          }
        : {
            copper: "223, 159, 70",
            pcb: "34, 197, 94",
            strokeAlpha: 0.44,
            fillAlpha: 0.14,
            traceAlpha: 0.065
          };
    }

    function initAmbient() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      bg.width = w * dpr;
      bg.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Permanent subtle PCB pads & orthogonal traces
      const padCount = Math.min(26, Math.floor((w * h) / 55000));
      pads = Array.from({ length: padCount }, (_, i) => ({
        x: ((i * 197 + 60) % Math.max(200, w - 80)) + 40,
        y: ((i * 131 + 50) % Math.max(200, h - 80)) + 40,
        r: (i % 2 === 0 ? 2.4 : 1.8)
      }));

      // 1. Airplanes with special curved banking trajectories & contrail history (slowed down >4.5x)
      planes = Array.from({ length: 5 }, (_, i) => ({
        progress: (i * 0.21) % 1,
        speed: 0.00018 + (i % 3) * 0.000045,
        yOffset: (i - 2) * (h * 0.14),
        curveAmp: (i % 2 === 0 ? 1 : -1) * (55 + (i % 3) * 28),
        scale: 0.85 + (i % 3) * 0.16,
        trail: []
      }));

      // 2. Static connected electronic boards / STM32 / signal nodes linked by PCB buses with slow current flow
      const boardTypes = ["pcb", "mcu", "scope", "pcb", "mcu", "sensor"];
      pcbNodes = boardTypes.map((kind, i) => ({
        kind,
        x: (w / 6) * (i + 0.5),
        y: h * (0.24 + (i % 3) * 0.25),
        scale: 0.92 + (i % 2) * 0.16
      }));

      // 3. Generic drifting sprites for studies / team / martial / work themes
      sprites = Array.from({ length: 7 }, (_, i) => ({
        x: (w / 7) * i + 40,
        y: ((i * 149) % Math.max(200, h)),
        speed: 0.34 + (i % 3) * 0.14,
        scale: 0.88 + (i % 3) * 0.14,
        variant: i % 3,
        formula: FORMULAS[i % FORMULAS.length],
        wobble: i * 0.9
      }));
    }

    // Special curved trajectory airplane with contrail + navigation beacon
    function drawPlanesTheme(pal) {
      planes.forEach((p, idx) => {
        p.progress += p.speed;
        if (p.progress > 1.12) {
          p.progress = -0.12;
          p.trail = [];
        }

        const t = p.progress;
        // Smooth S-curve climb & banking arc across the viewport
        const x = -80 + t * (w + 180);
        const baseClimb = h * 0.78 - t * (h * 0.56) + p.yOffset;
        const arc = Math.sin(t * Math.PI * 1.65 + idx) * p.curveAmp;
        const y = baseClimb + arc;

        // Compute tangent angle from derivative
        const dx = w + 180;
        const dy = -(h * 0.56) + Math.cos(t * Math.PI * 1.65 + idx) * p.curveAmp * Math.PI * 1.65;
        const angle = Math.atan2(dy, dx);

        p.trail.push({ x, y });
        if (p.trail.length > 42) p.trail.shift();

        // Contrail dashed curve
        if (p.trail.length > 2) {
          for (let k = 1; k < p.trail.length; k++) {
            const ratio = k / p.trail.length;
            ctx.strokeStyle = `rgba(${pal.copper}, ${(ratio * 0.26).toFixed(3)})`;
            ctx.lineWidth = 1.4 * ratio;
            ctx.beginPath();
            ctx.moveTo(p.trail[k - 1].x, p.trail[k - 1].y);
            ctx.lineTo(p.trail[k].x, p.trail[k].y);
            ctx.stroke();
          }
        }

        // Airplane silhouette
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.scale(p.scale, p.scale);

        ctx.fillStyle = `rgba(${pal.copper}, ${pal.fillAlpha + 0.08})`;
        ctx.strokeStyle = `rgba(${pal.copper}, ${pal.strokeAlpha + 0.1})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(16, 0);
        ctx.lineTo(-4, -3.2);
        ctx.lineTo(-11, -13);
        ctx.lineTo(-14.5, -13);
        ctx.lineTo(-9, -2.2);
        ctx.lineTo(-17, -2.2);
        ctx.lineTo(-20, -6.5);
        ctx.lineTo(-22, -6.5);
        ctx.lineTo(-20, 0);
        ctx.lineTo(-22, 6.5);
        ctx.lineTo(-20, 6.5);
        ctx.lineTo(-17, 2.2);
        ctx.lineTo(-9, 2.2);
        ctx.lineTo(-14.5, 13);
        ctx.lineTo(-11, 13);
        ctx.lineTo(-4, 3.2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Wingtip strobe LED (PCB green)
        const blink = 0.45 + 0.55 * Math.sin(performance.now() * 0.0035 + idx * 2);
        ctx.fillStyle = `rgba(${pal.pcb}, ${(blink * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(-12, -12, 1.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });
    }

    // Static electronic boards & STM32 modules connected by orthogonal PCB buses with slow current flow (5x slower)
    function drawElectronicsTheme(pal) {
      packetT += 0.0036;

      // Draw orthogonal PCB bus connections between neighboring boards + travelling signal pulses
      for (let i = 0; i < pcbNodes.length; i++) {
        const a = pcbNodes[i];
        const b = pcbNodes[(i + 1) % pcbNodes.length];
        const midX = (a.x + b.x) * 0.5;

        ctx.strokeStyle = `rgba(${pal.copper}, 0.26)`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(midX, a.y);
        ctx.lineTo(midX, b.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        // Solder vias at bus elbows
        ctx.fillStyle = `rgba(${pal.pcb}, 0.55)`;
        ctx.beginPath();
        ctx.arc(midX, a.y, 2.3, 0, Math.PI * 2);
        ctx.arc(midX, b.y, 2.3, 0, Math.PI * 2);
        ctx.fill();

        // Travelling data packet along the orthogonal trace
        const u = (packetT * 0.35 + i * 0.27) % 1;
        let px, py;
        if (u < 0.33) {
          const k = u / 0.33;
          px = a.x + (midX - a.x) * k;
          py = a.y;
        } else if (u < 0.66) {
          const k = (u - 0.33) / 0.33;
          px = midX;
          py = a.y + (b.y - a.y) * k;
        } else {
          const k = (u - 0.66) / 0.34;
          px = midX + (b.x - midX) * k;
          py = b.y;
        }

        ctx.fillStyle = `rgba(${pal.pcb}, 0.9)`;
        ctx.beginPath();
        ctx.arc(px, py, 2.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw each moving electronic module
      pcbNodes.forEach((n, idx) => {
        ctx.save();
        ctx.translate(n.x, n.y);
        ctx.scale(n.scale, n.scale);
        ctx.strokeStyle = `rgba(${pal.copper}, ${pal.strokeAlpha + 0.08})`;
        ctx.fillStyle = `rgba(${pal.copper}, ${pal.fillAlpha})`;
        ctx.lineWidth = 1.4;

        if (n.kind === "pcb") {
          // Mini PCB card with traces & pads
          ctx.beginPath();
          ctx.roundRect(-26, -17, 52, 34, 4);
          ctx.fill();
          ctx.stroke();

          ctx.strokeStyle = `rgba(${pal.pcb}, 0.55)`;
          ctx.beginPath();
          ctx.moveTo(-18, -7); ctx.lineTo(-4, -7); ctx.lineTo(3, 0); ctx.lineTo(18, 0);
          ctx.moveTo(-18, 7); ctx.lineTo(0, 7); ctx.lineTo(8, -6);
          ctx.stroke();

          [[-18, -7], [18, 0], [-18, 7], [8, -6]].forEach(([vx, vy]) => {
            ctx.fillStyle = `rgba(${pal.copper}, 0.75)`;
            ctx.beginPath();
            ctx.arc(vx, vy, 2.2, 0, Math.PI * 2);
            ctx.fill();
          });
        } else if (n.kind === "mcu") {
          // STM32 QFP chip with pins
          ctx.beginPath();
          ctx.roundRect(-15, -15, 30, 30, 3);
          ctx.fill();
          ctx.stroke();
          ctx.strokeRect(-7, -7, 14, 14);
          for (let p = -10; p <= 10; p += 5) {
            ctx.beginPath();
            ctx.moveTo(-21, p); ctx.lineTo(-15, p);
            ctx.moveTo(15, p); ctx.lineTo(21, p);
            ctx.moveTo(p, -21); ctx.lineTo(p, -15);
            ctx.moveTo(p, 15); ctx.lineTo(p, 21);
            ctx.stroke();
          }
        } else {
          // Mini waveform module
          ctx.beginPath();
          ctx.roundRect(-24, -15, 48, 30, 4);
          ctx.fill();
          ctx.stroke();
          ctx.strokeStyle = `rgba(${pal.pcb}, 0.65)`;
          ctx.beginPath();
          for (let x = -18; x <= 18; x += 2) {
            const y = Math.sin(x * 0.28 + packetT * 2 + idx) * 7;
            if (x === -18) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();
      });
    }

    function drawStudiesSprite(s, pal) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = `rgba(${pal.copper}, ${pal.strokeAlpha})`;
      ctx.fillStyle = `rgba(${pal.copper}, ${pal.strokeAlpha - 0.06})`;
      ctx.lineWidth = 1.3;

      if (s.variant === 0) {
        ctx.beginPath();
        ctx.moveTo(0, -8);
        ctx.quadraticCurveTo(-12, -14, -20, -8);
        ctx.lineTo(-20, 10);
        ctx.quadraticCurveTo(-12, 4, 0, 10);
        ctx.quadraticCurveTo(12, 4, 20, 10);
        ctx.lineTo(20, -8);
        ctx.quadraticCurveTo(12, -14, 0, -8);
        ctx.moveTo(0, -8); ctx.lineTo(0, 10);
        ctx.stroke();
      } else if (s.variant === 1) {
        ctx.font = "600 14px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(s.formula, 0, 4);
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -12); ctx.lineTo(20, -3); ctx.lineTo(0, 6); ctx.lineTo(-20, -3);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-11, 2); ctx.lineTo(-11, 10);
        ctx.quadraticCurveTo(0, 15, 11, 10);
        ctx.lineTo(11, 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawTeamSprite(s, pal) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = `rgba(${pal.copper}, ${pal.strokeAlpha})`;
      ctx.fillStyle = `rgba(${pal.pcb}, ${pal.fillAlpha + 0.06})`;
      ctx.lineWidth = 1.3;
      const pts = [[0, -13], [-16, 10], [16, 10]];
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.closePath();
      ctx.stroke();
      pts.forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      ctx.restore();
    }

    function drawMartialSprite(s, pal) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = `rgba(${pal.copper}, ${pal.strokeAlpha + 0.04})`;
      ctx.lineWidth = 1.45;
      if (s.variant % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(4, -14); ctx.lineTo(-8, 1); ctx.lineTo(1, 1);
        ctx.lineTo(-4, 14); ctx.lineTo(9, -2); ctx.lineTo(0, -2);
        ctx.closePath();
        ctx.stroke();
      } else {
        [6, 12, 18].forEach(r => {
          ctx.beginPath();
          ctx.arc(0, 0, r, -0.7, 0.7);
          ctx.stroke();
        });
      }
      ctx.restore();
    }

    function drawWorkSprite(s, pal) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = `rgba(${pal.copper}, ${pal.strokeAlpha})`;
      ctx.lineWidth = 1.35;
      if (s.variant % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(0, 14); ctx.lineTo(0, -14);
        ctx.moveTo(0, 6); ctx.lineTo(-8, 0);
        ctx.moveTo(0, 0); ctx.lineTo(8, -6);
        ctx.moveTo(0, -6); ctx.lineTo(-7, -12);
        ctx.stroke();
      } else {
        ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(0, 0, 3, 0, Math.PI * 2); ctx.stroke();
        for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * 8, Math.sin(a) * 8);
          ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    function animateAmbient() {
      if (document.hidden) {
        requestAnimationFrame(animateAmbient);
        return;
      }
      ctx.clearRect(0, 0, w, h);
      const pal = palette();

      if (currentBgTheme !== targetBgTheme) {
        bgThemeAlpha -= 0.05;
        if (bgThemeAlpha <= 0) {
          bgThemeAlpha = 0;
          currentBgTheme = targetBgTheme;
        }
      } else if (bgThemeAlpha < 1) {
        bgThemeAlpha = Math.min(1, bgThemeAlpha + 0.05);
      }

      // Permanent subtle orthogonal PCB grid & pads
      ctx.strokeStyle = `rgba(${pal.copper}, ${pal.traceAlpha})`;
      ctx.lineWidth = 1;
      for (let i = 0; i < pads.length; i++) {
        const a = pads[i];
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.stroke();
        if (i + 1 < pads.length) {
          const b = pads[i + 1];
          if (Math.hypot(a.x - b.x, a.y - b.y) < 230) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      ctx.save();
      ctx.globalAlpha = bgThemeAlpha;

      if (currentBgTheme === "planes") {
        drawPlanesTheme(pal);
      } else if (currentBgTheme === "electronics") {
        drawElectronicsTheme(pal);
      } else {
        sprites.forEach(s => {
          s.wobble += 0.015;
          s.x += s.speed * 0.16;
          s.y -= s.speed * 0.14 + Math.sin(s.wobble) * 0.08;
          if (s.x > w + 60) s.x = -50;
          if (s.y < -60) {
            s.y = h + 40;
            s.x = Math.random() * w;
          }
          if (currentBgTheme === "studies") drawStudiesSprite(s, pal);
          else if (currentBgTheme === "team") drawTeamSprite(s, pal);
          else if (currentBgTheme === "martial") drawMartialSprite(s, pal);
          else drawWorkSprite(s, pal);
        });
      }

      ctx.restore();
      requestAnimationFrame(animateAmbient);
    }

    window.addEventListener("resize", initAmbient);
    initAmbient();
    animateAmbient();
  }

  // ---------------- INTERACTIVE 3-MODE OSCILLOSCOPE ----------------
  const scopeCanvas = document.getElementById("scope-canvas");
  const scopeModeBtns = document.querySelectorAll(".scope-mode-btn");
  const scopeSlider = document.getElementById("scope-slider");
  const scopeSliderLabel = document.getElementById("scope-slider-label");
  const scopeSliderVal = document.getElementById("scope-slider-val");
  const scopeCh1 = document.getElementById("scope-ch1");
  const scopeCh2 = document.getElementById("scope-ch2");
  const scopeReadout = document.getElementById("scope-readout");

  function updateScopeLabels() {
    if (!scopeSlider || !scopeSliderLabel || !scopeSliderVal || !scopeCh1 || !scopeCh2 || !scopeReadout) return;

    if (scopeMode === "pwm") {
      scopeSlider.min = "10";
      scopeSlider.max = "90";
      scopeSliderLabel.textContent = t("scope.pwmSlider");
      scopeSliderVal.textContent = `${scopeParam} %`;
      scopeCh1.textContent = "CH1: PWM_DRV 12V";
      scopeCh2.textContent = "CH2: I_MOTEUR (RL)";
      const vmoy = (12 * (scopeParam / 100)).toFixed(2);
      scopeReadout.textContent = `Vmoy = ${vmoy} V · α = ${scopeParam}%`;
    } else if (scopeMode === "can") {
      scopeSlider.min = "20";
      scopeSlider.max = "100";
      scopeSliderLabel.textContent = t("scope.canSlider");
      scopeSliderVal.textContent = `${scopeParam} µs/div`;
      scopeCh1.textContent = "CH1: CAN_H (0x12A)";
      scopeCh2.textContent = "CH2: CAN_L (DIFF)";
      scopeReadout.textContent = `CAN 2.0A · 125 kb/s · ID 0x12A`;
    } else if (scopeMode === "pt100") {
      scopeSlider.min = "0";
      scopeSlider.max = "100";
      scopeSliderLabel.textContent = t("scope.pt100Slider");
      scopeSliderVal.textContent = `${scopeParam} °C`;
      scopeCh1.textContent = "CH1: V_PT100 (BRUT)";
      scopeCh2.textContent = "CH2: VS_AOP (0-3.3V)";
      const rPt = (100 + 0.385 * scopeParam).toFixed(1);
      const vs = (0.35 + (scopeParam / 100) * 2.85).toFixed(2);
      scopeReadout.textContent = `T = ${scopeParam}°C · R = ${rPt}Ω · Vs = ${vs}V`;
    }
  }

  scopeModeBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      scopeMode = btn.dataset.mode;
      scopeModeBtns.forEach(b => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (scopeMode === "pwm") scopeParam = 55;
      if (scopeMode === "can") scopeParam = 50;
      if (scopeMode === "pt100") scopeParam = 25;
      if (scopeSlider) scopeSlider.value = String(scopeParam);
      updateScopeLabels();
    });
  });

  if (scopeSlider) {
    scopeSlider.addEventListener("input", () => {
      scopeParam = Number(scopeSlider.value);
      updateScopeLabels();
    });
  }

  updateScopeLabels();

  if (scopeCanvas) {
    const sctx = scopeCanvas.getContext("2d");
    const canBits = [1, 0, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 1, 0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1];

    function renderScope() {
      if (!document.hidden) {
        const w = scopeCanvas.width;
        const h = scopeCanvas.height;
        sctx.clearRect(0, 0, w, h);

        sctx.strokeStyle = "rgba(223, 159, 70, 0.11)";
        sctx.lineWidth = 1;
        for (let x = 0; x <= w; x += 44) {
          sctx.beginPath();
          sctx.moveTo(x + 0.5, 0);
          sctx.lineTo(x + 0.5, h);
          sctx.stroke();
        }
        for (let y = 0; y <= h; y += 29) {
          sctx.beginPath();
          sctx.moveTo(0, y + 0.5);
          sctx.lineTo(w, y + 0.5);
          sctx.stroke();
        }

        if (scopeMode === "pwm") {
          scopePhase = (scopePhase + 1.4) % 110;
          const period = 110;
          const duty = scopeParam / 100;
          const highY = 34;
          const lowY = 82;

          sctx.strokeStyle = "#eab15c";
          sctx.lineWidth = 2.2;
          sctx.beginPath();
          let prevHigh = null;
          for (let x = 0; x <= w; x++) {
            const pos = ((x + scopePhase) % period) / period;
            const isHigh = pos < duty;
            const y = isHigh ? highY : lowY;
            if (x === 0) sctx.moveTo(x, y);
            else if (prevHigh !== isHigh) {
              sctx.lineTo(x, prevHigh ? highY : lowY);
              sctx.lineTo(x, y);
            } else {
              sctx.lineTo(x, y);
            }
            prevHigh = isHigh;
          }
          sctx.stroke();

          sctx.strokeStyle = "#34d399";
          sctx.lineWidth = 2;
          sctx.beginPath();
          const baseI = 128 - duty * 36;
          for (let x = 0; x <= w; x++) {
            const pos = ((x + scopePhase) % period) / period;
            const ripple =
              pos < duty
                ? (pos / Math.max(duty, 0.05) - 0.5) * 14
                : (0.5 - (pos - duty) / Math.max(1 - duty, 0.05)) * 14;
            const y = baseI - ripple;
            if (x === 0) sctx.moveTo(x, y);
            else sctx.lineTo(x, y);
          }
          sctx.stroke();
        } else if (scopeMode === "can") {
          scopePhase = (scopePhase + 1.1) % 640;
          const bitW = Math.max(12, Math.round(scopeParam * 0.42));
          const midY = 82;
          const swing = 26;

          sctx.strokeStyle = "#eab15c";
          sctx.lineWidth = 2.1;
          sctx.beginPath();
          for (let x = 0; x <= w; x++) {
            const idx = Math.floor((x + scopePhase) / bitW) % canBits.length;
            const y = canBits[idx] === 1 ? midY - swing : midY;
            if (x === 0) sctx.moveTo(x, y);
            else sctx.lineTo(x, y);
          }
          sctx.stroke();

          sctx.strokeStyle = "#34d399";
          sctx.lineWidth = 2.1;
          sctx.beginPath();
          for (let x = 0; x <= w; x++) {
            const idx = Math.floor((x + scopePhase) / bitW) % canBits.length;
            const y = canBits[idx] === 1 ? midY + swing : midY;
            if (x === 0) sctx.moveTo(x, y);
            else sctx.lineTo(x, y);
          }
          sctx.stroke();
        } else if (scopeMode === "pt100") {
          scopePhase += 0.08;
          const norm = scopeParam / 100;
          sctx.strokeStyle = "#eab15c";
          sctx.lineWidth = 1.6;
          sctx.beginPath();
          const rawY = 108 - norm * 24;
          for (let x = 0; x <= w; x++) {
            const noise = Math.sin(x * 0.25 + scopePhase * 2) * 3.2 + Math.cos(x * 0.63 - scopePhase * 3) * 2.1;
            const y = rawY + noise;
            if (x === 0) sctx.moveTo(x, y);
            else sctx.lineTo(x, y);
          }
          sctx.stroke();

          sctx.strokeStyle = "#34d399";
          sctx.lineWidth = 2.5;
          sctx.beginPath();
          const ampY = 122 - norm * 84;
          for (let x = 0; x <= w; x++) {
            const y = ampY + Math.sin(x * 0.03 + scopePhase * 0.5) * 1.2;
            if (x === 0) sctx.moveTo(x, y);
            else sctx.lineTo(x, y);
          }
          sctx.stroke();
        }
      }
      requestAnimationFrame(renderScope);
    }
    renderScope();
  }

  // ---------------- RENDER FILTERS & HIERARCHICAL PROJECTS ----------------
  const filterBar = document.getElementById("filter-bar");
  const projectsContainer = document.getElementById("projects-container");

  function renderFilters() {
    if (!filterBar) return;
    filterBar.innerHTML = PORTFOLIO_DATA.filters
      .map(
        f => `
        <button type="button"
          class="filter-btn ${activeFilter === f.id ? "active" : ""}"
          data-filter="${f.id}"
          role="tab"
          aria-selected="${activeFilter === f.id}">
          ${loc(f.label)}
        </button>`
      )
      .join("");

    filterBar.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function buildProjectCardHTML(project, isFlagship) {
    const firstMedia = project.images[0] || {};
    const thumbSrc = firstMedia.type === "video" ? firstMedia.poster : firstMedia.src;
    const mediaCount = project.images.length;
    const mediaLabel = mediaCount > 1 ? t("projects.mediaPhotos") : t("projects.mediaPhoto");
    const statusClass =
      project.statusType === "wip" ? "wip" : project.statusType === "perso" ? "perso" : "";

    return `
      <article class="project-card ${isFlagship ? "flagship" : ""}" data-project-id="${project.id}" tabindex="0" role="button" aria-label="${loc(project.title)}">
        <div class="card-thumb">
          <img src="${thumbSrc}" alt="${loc(project.title)}" loading="lazy" />
          <div class="card-badges">
            ${isFlagship ? `<span class="flagship-ribbon">★ ${t("projects.flagshipBadge")}</span>` : `<span></span>`}
            <span class="media-count-pill">${mediaCount} ${mediaLabel}</span>
          </div>
        </div>
        <div class="card-body">
          <div class="card-meta">
            <span class="pill-sem">${loc(project.semester)}</span>
            <span class="pill-status ${statusClass}">${loc(project.status)}</span>
          </div>
          <h3 class="card-title">${loc(project.title)}</h3>
          <p class="card-summary">${loc(project.summary)}</p>
          <div class="card-tools">
            ${project.tools.slice(0, isFlagship ? 5 : 4).map(tool => `<span class="tool-chip">${tool}</span>`).join("")}
          </div>
          <div class="card-footer">
            <span class="but-tag">${loc(project.butMacro)}</span>
            <span>${t("projects.openDetails")}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    if (!projectsContainer) return;
    const filtered =
      activeFilter === "all"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter(p => p.categories.includes(activeFilter));

    if (activeFilter === "all") {
      const flagships = filtered.filter(p => p.flagship);
      const secondaries = filtered.filter(p => !p.flagship);

      projectsContainer.innerHTML = `
        <div class="projects-tier-label">${t("projects.flagshipTier")}</div>
        <div class="flagship-grid">
          ${flagships.map(p => buildProjectCardHTML(p, true)).join("")}
        </div>
        <div class="projects-tier-label secondary">${t("projects.secondaryTier")}</div>
        <div class="secondary-grid">
          ${secondaries.map(p => buildProjectCardHTML(p, false)).join("")}
        </div>
      `;
    } else {
      projectsContainer.innerHTML = `
        <div class="secondary-grid">
          ${filtered.map(p => buildProjectCardHTML(p, Boolean(p.flagship))).join("")}
        </div>
      `;
    }

    projectsContainer.querySelectorAll(".project-card").forEach(card => {
      attachBgHover(card, "electronics");
      const openHandler = () => {
        const proj = PORTFOLIO_DATA.projects.find(p => p.id === card.dataset.projectId);
        if (proj) openModal(proj, true, 0);
      };
      card.addEventListener("click", openHandler);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  // ---------------- RENDER SKILLS ----------------
  const SKILL_ICONS = {
    cpu: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    layers: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    radio: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>`,
    activity: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
  };

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    if (!grid) return;
    grid.innerHTML = PORTFOLIO_DATA.skills
      .map(
        cat => `
        <div class="skill-card">
          <div class="skill-card-head">
            <span class="skill-icon">${SKILL_ICONS[cat.icon] || ""}</span>
            <h3>${loc(cat.title)}</h3>
          </div>
          <div class="skill-pills">
            ${cat.items
              .map(
                it =>
                  `<span class="skill-pill ${it.highlight ? "highlight" : ""}">${loc(it.name)}</span>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");
  }

  // ---------------- RENDER REFERENTIEL BUT ----------------
  function renderReferentiel() {
    const grid = document.getElementById("ref-grid");
    if (!grid) return;
    grid.innerHTML = PORTFOLIO_DATA.referentielBUT
      .map(
        item => `
        <div class="ref-card ${item.filterId ? "clickable" : ""}" ${item.filterId ? `data-filter-jump="${item.filterId}"` : ""}>
          <div class="ref-head">
            <span class="ref-macro">${loc(item.macro)}</span>
            <span class="pill-status ${item.statusClass === "wip" ? "wip" : ""}">${loc(item.status)}</span>
          </div>
          <div class="ref-official">${loc(item.officialTitle)}</div>
          <p class="ref-desc">${loc(item.desc)}</p>
          ${
            item.acs.length
              ? `<ul class="ac-list">
                  ${item.acs
                    .map(ac => `<li><span class="ac-code">${ac.code}</span><span>${loc(ac)}</span></li>`)
                    .join("")}
                </ul>`
              : ""
          }
          ${item.filterId ? `<div class="ref-filter-hint">${t("ref.clickHint")}</div>` : ""}
        </div>`
      )
      .join("");

    grid.querySelectorAll("[data-filter-jump]").forEach(card => {
      card.addEventListener("click", () => {
        activeFilter = card.dataset.filterJump;
        renderFilters();
        renderProjects();
        const projSec = document.getElementById("projets");
        if (projSec) projSec.scrollIntoView({ behavior: "smooth" });
      });
    });
  }

  // ---------------- RENDER PARCOURS & INTERESTS (WITH CARD SCENES + PASSION PHOTOS) ----------------
  function renderParcours() {
    const eduEl = document.getElementById("formation-list");
    const expEl = document.getElementById("experience-list");
    const intEl = document.getElementById("interests-grid");

    if (eduEl) {
      eduEl.innerHTML = PORTFOLIO_DATA.formation
        .map(
          f => `
          <div class="timeline-item" data-card-theme="${f.bgTheme || "studies"}">
            ${CARD_SCENES[f.scene] || ""}
            <div class="timeline-period">${loc(f.period)}</div>
            <h4>${loc(f.title)}</h4>
            <div class="timeline-org">${loc(f.org)}</div>
            <p>${loc(f.desc)}</p>
          </div>`
        )
        .join("");

      eduEl.querySelectorAll("[data-card-theme]").forEach(card => {
        attachBgHover(card, card.dataset.cardTheme);
      });
    }

    if (expEl) {
      expEl.innerHTML = PORTFOLIO_DATA.experiences
        .map(
          e => `
          <div class="timeline-item" data-card-theme="${e.bgTheme || "work"}">
            ${CARD_SCENES[e.scene] || ""}
            <div class="timeline-period">${loc(e.period)}</div>
            <h4>${loc(e.title)}</h4>
            <div class="timeline-org">${loc(e.org)}</div>
            <p>${loc(e.desc)}</p>
          </div>`
        )
        .join("");

      expEl.querySelectorAll("[data-card-theme]").forEach(card => {
        attachBgHover(card, card.dataset.cardTheme);
      });
    }

    if (intEl) {
      intEl.innerHTML = PORTFOLIO_DATA.interests
        .map(
          (item, idx) => `
          <article class="interest-card" data-card-theme="${item.bgTheme || "studies"}">
            ${
              item.photo
                ? `<div class="interest-photo ${item.photoClass || ""}" data-passion-idx="${idx}" title="${t("modal.zoom")}">
                    <img src="${item.photo}" alt="${loc(item.title)}" loading="lazy" />
                    <span class="interest-photo-zoom" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
                    </span>
                  </div>`
                : ""
            }
            <div class="interest-body">
              ${CARD_SCENES[item.scene] || ""}
              <h4>${loc(item.title)}</h4>
              <p>${loc(item.desc)}</p>
            </div>
          </article>`
        )
        .join("");

      intEl.querySelectorAll("[data-card-theme]").forEach(card => {
        attachBgHover(card, card.dataset.cardTheme);
      });

      intEl.querySelectorAll("[data-passion-idx]").forEach(photoBox => {
        photoBox.addEventListener("click", () => {
          const allPassionImgs = PORTFOLIO_DATA.interests
            .filter(it => it.photo)
            .map(it => ({
              src: it.photo,
              caption: loc(it.photoCaption) || loc(it.title)
            }));
          const clickedIdx = Number(photoBox.dataset.passionIdx);
          openLightboxWithList(allPassionImgs, clickedIdx);
        });
      });
    }
  }

  // ---------------- PROJECT MODAL & CAROUSEL ----------------
  const modalBackdrop = document.getElementById("project-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const copyProjectLinkBtn = document.getElementById("copy-project-link-btn");
  const modalImg = document.getElementById("modal-img");
  const modalVideo = document.getElementById("modal-video");
  const carouselCounter = document.getElementById("carousel-counter");
  const carouselCaption = document.getElementById("carousel-caption");
  const carouselDots = document.getElementById("carousel-dots");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  const openLightboxBtn = document.getElementById("open-lightbox-btn");

  function updateCarousel() {
    if (!currentProject) return;
    const mediaList = currentProject.images;
    const item = mediaList[currentMediaIdx];
    const total = mediaList.length;

    carouselCounter.textContent = `${currentMediaIdx + 1} / ${total}`;
    carouselCaption.textContent = loc(item.caption);

    prevBtn.style.display = total > 1 ? "inline-flex" : "none";
    nextBtn.style.display = total > 1 ? "inline-flex" : "none";

    if (item.type === "video") {
      modalImg.style.display = "none";
      modalVideo.style.display = "block";
      modalVideo.src = item.src;
      if (item.poster) modalVideo.poster = item.poster;
      if (openLightboxBtn) openLightboxBtn.style.display = "none";
    } else {
      modalVideo.pause();
      modalVideo.removeAttribute("src");
      modalVideo.style.display = "none";
      modalImg.style.display = "block";
      modalImg.src = item.src;
      modalImg.alt = loc(item.caption);
      if (openLightboxBtn) openLightboxBtn.style.display = "inline-flex";
    }

    carouselDots.innerHTML =
      total > 1
        ? mediaList
            .map(
              (_, i) =>
                `<button type="button" class="carousel-dot ${i === currentMediaIdx ? "active" : ""}" data-idx="${i}" aria-label="Média ${i + 1}"></button>`
            )
            .join("")
        : "";

    carouselDots.querySelectorAll(".carousel-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        currentMediaIdx = Number(dot.dataset.idx);
        updateCarousel();
      });
    });
  }

  function openModal(project, updateHash = true, mediaIdx = 0) {
    currentProject = project;
    currentMediaIdx = mediaIdx;

    const statusClass =
      project.statusType === "wip" ? "wip" : project.statusType === "perso" ? "perso" : "";

    document.getElementById("modal-meta").innerHTML = `
      <span class="pill-sem">${loc(project.semester)}</span>
      <span class="pill-status ${statusClass}">${loc(project.status)}</span>
    `;
    document.getElementById("modal-title").textContent = loc(project.title);
    document.getElementById("modal-context").textContent = loc(project.context);

    const highlights = loc(project.highlights) || [];
    document.getElementById("modal-highlights").innerHTML = highlights
      .map(h => `<li>${h}</li>`)
      .join("");

    const takeawayBox = document.getElementById("modal-takeaway-box");
    const takeawayText = loc(project.takeaway);
    if (takeawayBox && takeawayText) {
      takeawayBox.style.display = "block";
      document.getElementById("modal-takeaway-text").textContent = takeawayText;
    } else if (takeawayBox) {
      takeawayBox.style.display = "none";
    }

    document.getElementById("modal-tools").innerHTML = project.tools
      .map(tool => `<span class="tool-chip">${tool}</span>`)
      .join("");

    const refBox = document.getElementById("modal-ref-box");
    const refContent = document.getElementById("modal-ref-content");
    if (project.referentiel) {
      refBox.style.display = "block";
      refContent.innerHTML = `
        <div class="ref-official" style="margin-bottom:4px;">${loc(project.referentiel.competence)}</div>
        <p class="ref-desc" style="margin-bottom:8px;">${loc(project.referentiel.note)}</p>
        <ul class="ac-list">
          ${project.referentiel.acs
            .map(ac => `<li><span class="ac-code">${ac.code}</span><span>${loc(ac)}</span></li>`)
            .join("")}
        </ul>
      `;
    } else {
      refBox.style.display = "none";
    }

    updateCarousel();
    modalBackdrop.classList.add("open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (updateHash && history.replaceState) {
      history.replaceState(null, "", `#projet-${project.id}`);
    }
  }

  function closeModal() {
    modalBackdrop.classList.remove("open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    document.body.style.overflow = "";
    currentProject = null;
    if (window.location.hash.startsWith("#projet-") && history.replaceState) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      if (!currentProject) return;
      const n = currentProject.images.length;
      currentMediaIdx = (currentMediaIdx - 1 + n) % n;
      updateCarousel();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      if (!currentProject) return;
      const n = currentProject.images.length;
      currentMediaIdx = (currentMediaIdx + 1) % n;
      updateCarousel();
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", e => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  if (copyProjectLinkBtn) {
    copyProjectLinkBtn.addEventListener("click", async () => {
      if (!currentProject) return;
      const url = `${window.location.origin}${window.location.pathname}#projet-${currentProject.id}`;
      try {
        await navigator.clipboard.writeText(url);
        showToast(t("toasts.linkCopied"));
      } catch (e) {
        showToast(url);
      }
    });
  }

  // ---------------- FULLSCREEN LIGHTBOX (SCHEMATICS, PCBs, POSTERS, PASSIONS) ----------------
  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lbZoomLevel = document.getElementById("lb-zoom-level");
  const lbZoomIn = document.getElementById("lb-zoom-in");
  const lbZoomOut = document.getElementById("lb-zoom-out");
  const lbZoomReset = document.getElementById("lb-zoom-reset");
  const lbClose = document.getElementById("lb-close");
  const lbPrev = document.getElementById("lb-prev");
  const lbNext = document.getElementById("lb-next");

  function applyLightboxTransform() {
    if (!lightboxImg || !lbZoomLevel) return;
    lightboxImg.style.transform = `translate(${lbX}px, ${lbY}px) scale(${lbScale})`;
    lbZoomLevel.textContent = `${Math.round(lbScale * 100)}%`;
  }

  function resetLightboxTransform() {
    lbScale = 1;
    lbX = 0;
    lbY = 0;
    applyLightboxTransform();
  }

  function renderLightboxItem() {
    const item = lbImages[lbIdx];
    if (!item) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    resetLightboxTransform();
    lbPrev.style.display = lbImages.length > 1 ? "inline-flex" : "none";
    lbNext.style.display = lbImages.length > 1 ? "inline-flex" : "none";
  }

  function openLightboxWithList(items, startIdx = 0) {
    if (!items || !items.length) return;
    lbImages = items;
    lbIdx = Math.max(0, Math.min(items.length - 1, startIdx));
    renderLightboxItem();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function openProjectLightbox() {
    if (!currentProject) return;
    const onlyImgs = [];
    let mappedIdx = 0;
    currentProject.images.forEach((m, idx) => {
      if (m.type !== "video") {
        if (idx === currentMediaIdx) mappedIdx = onlyImgs.length;
        onlyImgs.push({ src: m.src, caption: loc(m.caption) });
      }
    });
    openLightboxWithList(onlyImgs, mappedIdx);
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    resetLightboxTransform();
    if (!currentProject) {
      document.body.style.overflow = "";
    }
  }

  function stepLightbox(dir) {
    if (lbImages.length <= 1) return;
    lbIdx = (lbIdx + dir + lbImages.length) % lbImages.length;
    renderLightboxItem();
  }

  if (modalImg) modalImg.addEventListener("click", openProjectLightbox);
  if (openLightboxBtn) openLightboxBtn.addEventListener("click", openProjectLightbox);
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => stepLightbox(-1));
  if (lbNext) lbNext.addEventListener("click", () => stepLightbox(1));

  if (lbZoomIn) {
    lbZoomIn.addEventListener("click", () => {
      lbScale = Math.min(4, +(lbScale + 0.35).toFixed(2));
      applyLightboxTransform();
    });
  }
  if (lbZoomOut) {
    lbZoomOut.addEventListener("click", () => {
      lbScale = Math.max(0.75, +(lbScale - 0.35).toFixed(2));
      if (lbScale <= 1) {
        lbX = 0;
        lbY = 0;
      }
      applyLightboxTransform();
    });
  }
  if (lbZoomReset) lbZoomReset.addEventListener("click", resetLightboxTransform);

  if (lightboxStage) {
    lightboxStage.addEventListener(
      "wheel",
      e => {
        if (!lightbox.classList.contains("open")) return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.22 : -0.22;
        lbScale = Math.min(4, Math.max(0.75, +(lbScale + delta).toFixed(2)));
        if (lbScale <= 1) {
          lbX = 0;
          lbY = 0;
        }
        applyLightboxTransform();
      },
      { passive: false }
    );

    lightboxStage.addEventListener("mousedown", e => {
      if (e.target.closest(".lb-nav")) return;
      if (lbScale <= 1) return;
      lbDragging = true;
      lbStartX = e.clientX - lbX;
      lbStartY = e.clientY - lbY;
      lightboxStage.classList.add("dragging");
    });

    window.addEventListener("mousemove", e => {
      if (!lbDragging) return;
      lbX = e.clientX - lbStartX;
      lbY = e.clientY - lbStartY;
      applyLightboxTransform();
    });

    window.addEventListener("mouseup", () => {
      lbDragging = false;
      if (lightboxStage) lightboxStage.classList.remove("dragging");
    });

    lightboxStage.addEventListener("click", e => {
      if (e.target === lightboxStage && lbScale === 1) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", e => {
    if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
      if (e.key === "+" || e.key === "=") {
        lbScale = Math.min(4, +(lbScale + 0.35).toFixed(2));
        applyLightboxTransform();
      }
      if (e.key === "-") {
        lbScale = Math.max(0.75, +(lbScale - 0.35).toFixed(2));
        applyLightboxTransform();
      }
      return;
    }

    if (modalBackdrop && modalBackdrop.classList.contains("open")) {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft" && currentProject?.images.length > 1) prevBtn.click();
      if (e.key === "ArrowRight" && currentProject?.images.length > 1) nextBtn.click();
    }
  });

  // ---------------- COPY EMAIL & DIRECT AJAX CONTACT FORM ----------------
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("alguacilaymerick@gmail.com");
        showToast(t("toasts.emailCopied"));
      } catch (e) {
        showToast("alguacilaymerick@gmail.com");
      }
    });
  }

  const contactForm = document.getElementById("contact-form");
  const submitBtn = document.getElementById("submit-btn");
  const formFeedback = document.getElementById("form-feedback");

  function showFormFeedback(type, msg) {
    formFeedback.className = `form-feedback show ${type}`;
    formFeedback.textContent = msg;
  }

  if (contactForm) {
    contactForm.addEventListener("submit", async e => {
      e.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const subject = document.getElementById("sender-subject").value.trim();
      const message = document.getElementById("sender-message").value.trim();
      const honey = contactForm.querySelector('input[name="_honey"]')?.value || "";

      if (honey) return;
      if (!name || !email || !email.includes("@") || !message) {
        showFormFeedback("error", t("form.errFields"));
        return;
      }

      submitBtn.disabled = true;
      submitBtn.querySelector(".btn-label").textContent = t("form.sending");
      formFeedback.className = "form-feedback";

      try {
        const res = await fetch("https://formsubmit.co/ajax/alguacilaymerick@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json"
          },
          body: JSON.stringify({
            Nom: name,
            Email: email,
            _subject: subject || t("form.subjectDefault"),
            _replyto: email,
            _template: "table",
            Message: message
          })
        });

        const data = await res.json();
        if (res.ok && (data.success === "true" || data.success === true)) {
          showFormFeedback("success", t("form.okSent"));
          contactForm.reset();
          document.getElementById("sender-subject").value = t("form.subjectDefault");
        } else {
          showFormFeedback("error", t("form.errNet"));
        }
      } catch (err) {
        showFormFeedback("error", t("form.errNet"));
      } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector(".btn-label").textContent = t("form.submit");
      }
    });
  }

  // ---------------- REVEAL ANIMATION & INITIAL RENDER ----------------
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  applyStaticTranslations();
  renderFilters();
  renderProjects();
  renderSkills();
  renderReferentiel();
  renderParcours();

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  function checkInitialHash() {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#projet-")) {
      const slug = hash.replace("#projet-", "");
      const found = PORTFOLIO_DATA.projects.find(p => p.id === slug);
      if (found) openModal(found, false, 0);
    }
  }
  checkInitialHash();
  window.addEventListener("hashchange", checkInitialHash);
})();
