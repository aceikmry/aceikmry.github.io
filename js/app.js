/* =========================================================================
   APPLICATION JS — PORTFOLIO V5 AYMERICK ALGUACIL
   Features : PCB Grid Canvas, Interactive 3-Mode Oscilloscope, Bilingual FR/EN,
   Dark/Light Theme Toggle, ScrollSpy, Hierarchical Projects, Fullscreen Lightbox,
   Direct Project Hash Link Copy, Direct AJAX Contact Form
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

  // Lightbox state
  let lbScale = 1;
  let lbX = 0;
  let lbY = 0;
  let lbDragging = false;
  let lbStartX = 0;
  let lbStartY = 0;

  // Oscilloscope state
  let scopeMode = "pwm"; // 'pwm' | 'can' | 'pt100'
  let scopeParam = 50; // PWM duty cycle (10..90), CAN zoom (10..90), PT100 temp (0..100)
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

  // ---------------- MOBILE NAV & SCROLLSPY ----------------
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

  const sections = ["projets", "competences", "referentiel", "parcours", "contact"]
    .map(id => document.getElementById(id))
    .filter(Boolean);

  function updateScrollSpy() {
    const scrollPos = window.scrollY + 150;
    let activeId = "";
    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }
    navItems.forEach(link => {
      link.classList.toggle("active", link.dataset.section === activeId);
    });
  }
  window.addEventListener("scroll", updateScrollSpy, { passive: true });
  updateScrollSpy();

  // ---------------- SUBTLE PCB MILLIMETER GRID & VIAS ----------------
  const pcbCanvas = document.getElementById("pcb-canvas");
  if (pcbCanvas) {
    const ctx = pcbCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let mouseX = -9999;
    let mouseY = -9999;
    let vias = [];
    let animId = null;

    function buildVias() {
      vias = [];
      const step = 96;
      const cols = Math.ceil(width / step) + 1;
      const rows = Math.ceil(height / step) + 1;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if ((r * 7 + c * 13) % 5 === 0) {
            vias.push({
              x: c * step,
              y: r * step,
              isGreen: (r + c) % 3 === 0,
              phase: (r * 0.7 + c * 1.1) % (Math.PI * 2)
            });
          }
        }
      }
    }

    function resizePcb() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      pcbCanvas.width = width * dpr;
      pcbCanvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildVias();
    }

    window.addEventListener("resize", resizePcb);
    window.addEventListener("mousemove", e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    resizePcb();

    let tick = 0;
    function drawPcbBackground() {
      if (document.hidden) {
        animId = requestAnimationFrame(drawPcbBackground);
        return;
      }
      tick += 0.015;
      ctx.clearRect(0, 0, width, height);

      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const gridColor = isLight ? "rgba(20, 32, 27, 0.042)" : "rgba(223, 159, 70, 0.04)";
      const copperBase = isLight ? [181, 103, 27] : [223, 159, 70];
      const greenBase = isLight ? [21, 128, 61] : [34, 197, 94];

      const step = 48;
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // PCB vias with subtle proximity highlight
      for (const v of vias) {
        const dx = v.x - mouseX;
        const dy = v.y - mouseY;
        const dist = Math.hypot(dx, dy);
        const prox = Math.max(0, 1 - dist / 220);
        const pulse = 0.5 + 0.5 * Math.sin(tick + v.phase);
        const alpha = 0.14 + pulse * 0.08 + prox * 0.45;
        const rgb = v.isGreen ? greenBase : copperBase;

        ctx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(v.x, v.y, 3.2 + prox * 1.6, 0, Math.PI * 2);
        ctx.stroke();

        if (prox > 0.15) {
          ctx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(prox * 0.55).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(v.x, v.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(drawPcbBackground);
    }
    drawPcbBackground();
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

        // Graticule grid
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

          // CH1: PWM Square wave (Copper/Gold)
          sctx.strokeStyle = "#eab15c";
          sctx.lineWidth = 2.2;
          sctx.beginPath();
          let prevHigh = null;
          for (let x = 0; x <= w; x++) {
            const pos = ((x + scopePhase) % period) / period;
            const isHigh = pos < duty;
            const y = isHigh ? highY : lowY;
            if (x === 0) {
              sctx.moveTo(x, y);
            } else {
              if (prevHigh !== isHigh) {
                sctx.lineTo(x, prevHigh ? highY : lowY);
                sctx.lineTo(x, y);
              } else {
                sctx.lineTo(x, y);
              }
            }
            prevHigh = isHigh;
          }
          sctx.stroke();

          // CH2: Inductive RL current ripple (PCB Emerald)
          sctx.strokeStyle = "#34d399";
          sctx.lineWidth = 2;
          sctx.beginPath();
          const baseI = 128 - duty * 36;
          for (let x = 0; x <= w; x++) {
            const pos = ((x + scopePhase) % period) / period;
            let ripple;
            if (pos < duty) {
              ripple = (pos / Math.max(duty, 0.05) - 0.5) * 14;
            } else {
              ripple = (0.5 - (pos - duty) / Math.max(1 - duty, 0.05)) * 14;
            }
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

          // CAN_H
          sctx.strokeStyle = "#eab15c";
          sctx.lineWidth = 2.1;
          sctx.beginPath();
          for (let x = 0; x <= w; x++) {
            const idx = Math.floor((x + scopePhase) / bitW) % canBits.length;
            const dom = canBits[idx] === 1;
            const y = dom ? midY - swing : midY;
            if (x === 0) sctx.moveTo(x, y);
            else sctx.lineTo(x, y);
          }
          sctx.stroke();

          // CAN_L (mirrored differential)
          sctx.strokeStyle = "#34d399";
          sctx.lineWidth = 2.1;
          sctx.beginPath();
          for (let x = 0; x <= w; x++) {
            const idx = Math.floor((x + scopePhase) / bitW) % canBits.length;
            const dom = canBits[idx] === 1;
            const y = dom ? midY + swing : midY;
            if (x === 0) sctx.moveTo(x, y);
            else sctx.lineTo(x, y);
          }
          sctx.stroke();
        } else if (scopeMode === "pt100") {
          scopePhase += 0.08;
          const norm = scopeParam / 100;
          // CH1: Noisy raw sensor bridge voltage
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

          // CH2: Clean conditioned AOP output (0..3.3V)
          sctx.strokeStyle = "#34d399";
          sctx.lineWidth = 2.5;
          sctx.beginPath();
          const ampY = 122 - norm * 84;
          for (let x = 0; x <= w; x++) {
            const gentle = Math.sin(x * 0.03 + scopePhase * 0.5) * 1.2;
            const y = ampY + gentle;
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

  // ---------------- RENDER PARCOURS & INTERESTS ----------------
  function renderParcours() {
    const eduEl = document.getElementById("formation-list");
    const expEl = document.getElementById("experience-list");
    const intEl = document.getElementById("interests-grid");

    if (eduEl) {
      eduEl.innerHTML = PORTFOLIO_DATA.formation
        .map(
          f => `
          <div class="timeline-item">
            <div class="timeline-period">${loc(f.period)}</div>
            <h4>${loc(f.title)}</h4>
            <div class="timeline-org">${loc(f.org)}</div>
            <p>${loc(f.desc)}</p>
          </div>`
        )
        .join("");
    }

    if (expEl) {
      expEl.innerHTML = PORTFOLIO_DATA.experiences
        .map(
          e => `
          <div class="timeline-item">
            <div class="timeline-period">${loc(e.period)}</div>
            <h4>${loc(e.title)}</h4>
            <div class="timeline-org">${loc(e.org)}</div>
            <p>${loc(e.desc)}</p>
          </div>`
        )
        .join("");
    }

    if (intEl) {
      intEl.innerHTML = PORTFOLIO_DATA.interests
        .map(
          i => `
          <div class="interest-card">
            <h4>${loc(i.title)}</h4>
            <p>${loc(i.desc)}</p>
          </div>`
        )
        .join("");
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

  // ---------------- FULLSCREEN LIGHTBOX (SCHEMATICS, PCBs, POSTERS) ----------------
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

  function openLightbox() {
    if (!currentProject) return;
    const item = currentProject.images[currentMediaIdx];
    if (!item || item.type === "video") return;

    lightboxImg.src = item.src;
    lightboxImg.alt = loc(item.caption);
    lightboxCaption.textContent = loc(item.caption);
    resetLightboxTransform();

    const imageCount = currentProject.images.filter(m => m.type !== "video").length;
    lbPrev.style.display = imageCount > 1 ? "inline-flex" : "none";
    lbNext.style.display = imageCount > 1 ? "inline-flex" : "none";

    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    resetLightboxTransform();
  }

  function stepLightboxImage(dir) {
    if (!currentProject) return;
    const list = currentProject.images;
    const n = list.length;
    for (let step = 1; step <= n; step++) {
      const candidate = (currentMediaIdx + dir * step + n) % n;
      if (list[candidate].type !== "video") {
        currentMediaIdx = candidate;
        updateCarousel();
        openLightbox();
        break;
      }
    }
  }

  if (modalImg) modalImg.addEventListener("click", openLightbox);
  if (openLightboxBtn) openLightboxBtn.addEventListener("click", openLightbox);
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) lbPrev.addEventListener("click", () => stepLightboxImage(-1));
  if (lbNext) lbNext.addEventListener("click", () => stepLightboxImage(1));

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

  // Keyboard shortcuts
  document.addEventListener("keydown", e => {
    if (lightbox && lightbox.classList.contains("open")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightboxImage(-1);
      if (e.key === "ArrowRight") stepLightboxImage(1);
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

  // Open project directly from URL hash (#projet-...)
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
