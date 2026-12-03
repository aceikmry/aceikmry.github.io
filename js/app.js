/* =========================================================
   LOGIQUE INTERACTIVE — PORTFOLIO AYMERICK ALGUACIL
   ========================================================= */

(() => {
  const { filters, projects, skills, referentielBUT, formation, experiences, interests } = PORTFOLIO_DATA;

  let activeFilter = "all";
  let currentProject = null;
  let currentImgIdx = 0;

  // Contrôle du thème de fond contextuel
  let sectionTheme = "planes";
  let hoverTheme = null;
  let currentTheme = "planes";
  let targetTheme = "planes";
  let themeAlpha = 1;

  function setHoverTheme(theme) {
    hoverTheme = theme;
    syncTheme();
  }

  function clearHoverTheme() {
    hoverTheme = null;
    syncTheme();
  }

  function syncTheme() {
    targetTheme = hoverTheme || sectionTheme || "planes";
  }

  function attachBgHover(el, theme) {
    if (!el || !theme) return;
    el.addEventListener("mouseenter", () => setHoverTheme(theme));
    el.addEventListener("mouseleave", clearHoverTheme);
  }

  const ICONS = {
    cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    radio: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9"/><path d="M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5"/><circle cx="12" cy="12" r="2"/><path d="M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><path d="M19.1 4.9C23 8.8 23 15.1 19.1 19"/></svg>`,
    activity: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`
  };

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

  // ---------------- RENDER FILTERS ----------------
  const filterBar = document.getElementById("filter-bar");
  const projectsGrid = document.getElementById("projects-grid");

  function countForFilter(id) {
    if (id === "all") return projects.length;
    return projects.filter(p => p.categories.includes(id)).length;
  }

  function renderFilters() {
    filterBar.innerHTML = filters.map(f => `
      <button class="filter-btn ${activeFilter === f.id ? "active" : ""}" data-filter="${f.id}" role="tab" aria-selected="${activeFilter === f.id}">
        <span>${f.label}</span>
        <span class="filter-count">${countForFilter(f.id)}</span>
      </button>
    `).join("");

    filterBar.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  // ---------------- RENDER PROJECTS ----------------
  function renderProjects() {
    const filtered = activeFilter === "all"
      ? projects
      : projects.filter(p => p.categories.includes(activeFilter));

    projectsGrid.innerHTML = filtered.map(p => {
      const firstImg = p.images.find(m => m.type !== "video") || p.images[0];
      const thumb = firstImg?.poster || firstImg?.src || "";
      const hasVideo = p.images.some(m => m.type === "video");
      const previewTags = p.tools.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join("");
      const statusCls = p.statusType === "perso" ? "pill-status perso" : "pill-status";
      return `
        <article class="project-card" data-id="${p.id}" data-bg-hover="${p.bgTheme || "electronics"}" tabindex="0" role="button" aria-label="Ouvrir le projet ${p.title}">
          <div class="card-thumb">
            <img src="${thumb}" alt="${p.title}" loading="lazy" />
            <div class="card-badges-top">
              <span class="pill-sem">${p.semester}</span>
              <span class="${statusCls}">${p.status}</span>
            </div>
            ${hasVideo ? `<span class="pill-video">▶ Vidéo</span>` : ""}
          </div>
          <div class="card-content">
            <h3 class="card-title">${p.title}</h3>
            <p class="card-summary">${p.summary}</p>
            <div class="card-tags">${previewTags}</div>
            <div class="card-footer">
              <span class="card-but-pill">${p.butMacro}</span>
              <span class="card-cta">Voir la fiche →</span>
            </div>
          </div>
        </article>
      `;
    }).join("");

    projectsGrid.querySelectorAll(".project-card").forEach(card => {
      attachBgHover(card, card.dataset.bgHover);
      const open = () => {
        const proj = projects.find(p => p.id === card.dataset.id);
        if (proj) openModal(proj);
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // ---------------- RENDER SKILLS ----------------
  const skillsGrid = document.getElementById("skills-grid");
  skillsGrid.innerHTML = skills.map(group => `
    <div class="skill-card reveal" data-bg-hover="${group.bgTheme || "electronics"}">
      <div class="skill-card-head">
        <div class="skill-icon">${ICONS[group.icon] || ICONS.cpu}</div>
        <h3>${group.title}</h3>
      </div>
      <div class="skill-pills">
        ${group.items.map(i => `<span class="skill-pill ${i.highlight ? "highlight" : ""}">${i.name}</span>`).join("")}
      </div>
    </div>
  `).join("");

  // ---------------- RENDER RÉFÉRENTIEL BUT GEII ----------------
  const refGrid = document.getElementById("ref-grid");
  refGrid.innerHTML = referentielBUT.map(r => `
    <div class="ref-card reveal ${r.filterId ? "clickable" : "muted"}" data-bg-hover="${r.bgTheme || "studies"}" ${r.filterId ? `data-jump-filter="${r.filterId}"` : ""}>
      <div class="ref-top">
        <h3>${r.macro}</h3>
        <span class="ref-badge ${r.statusClass}">${r.status}</span>
      </div>
      <div class="ref-official">${r.officialTitle}</div>
      <p class="ref-desc">${r.desc}</p>
      ${r.acs.length ? `
        <ul class="ref-ac-list">
          ${r.acs.map(ac => `<li><strong>${ac.code}</strong> — ${ac.text}</li>`).join("")}
        </ul>
      ` : ""}
      ${r.filterId ? `<span class="mono-label accent" style="margin-top:auto;">Filtrer les projets « ${r.macro} » ↑</span>` : ""}
    </div>
  `).join("");

  refGrid.querySelectorAll("[data-jump-filter]").forEach(el => {
    el.addEventListener("click", () => {
      activeFilter = el.dataset.jumpFilter;
      renderFilters();
      renderProjects();
      document.getElementById("projets").scrollIntoView({ behavior: "smooth" });
    });
  });

  // ---------------- RENDER PARCOURS WITH THEMED SCENES ----------------
  const renderTimeline = (containerId, list) => {
    document.getElementById(containerId).innerHTML = list.map(item => `
      <div class="timeline-item" data-bg-hover="${item.bgTheme || "studies"}">
        ${CARD_SCENES[item.scene] || ""}
        <div class="card-inner-z">
          <span class="tl-period">${item.period}</span>
          <h4 class="tl-title">${item.title}</h4>
          <div class="tl-org">${item.org}</div>
          <p class="tl-desc">${item.desc}</p>
        </div>
      </div>
    `).join("");
  };

  renderTimeline("formation-list", formation);
  renderTimeline("experience-list", experiences);

  document.getElementById("interests-grid").innerHTML = interests.map(it => `
    <div class="interest-card" data-bg-hover="${it.bgTheme || "studies"}">
      ${CARD_SCENES[it.scene] || ""}
      <div class="card-inner-z">
        <h4>${it.title}</h4>
        <p>${it.desc}</p>
      </div>
    </div>
  `).join("");

  // Brancher tous les survols contextuels statiques et dynamiques
  document.querySelectorAll("[data-bg-hover]").forEach(el => {
    attachBgHover(el, el.dataset.bgHover);
  });

  // Détection de la section active au scroll pour changer le fond naturellement
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target.dataset.bgTheme) {
        sectionTheme = entry.target.dataset.bgTheme;
        syncTheme();
      }
    });
  }, { threshold: 0.35 });

  document.querySelectorAll("section[data-bg-theme]").forEach(sec => sectionObserver.observe(sec));

  // ---------------- MODAL & CAROUSEL (PHOTOS + VIDÉOS) ----------------
  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalImg = document.getElementById("modal-img");
  const modalVideo = document.getElementById("modal-video");
  const carouselCounter = document.getElementById("carousel-counter");
  const carouselCaption = document.getElementById("carousel-caption");
  const carouselDots = document.getElementById("carousel-dots");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");

  function stopModalVideo() {
    if (!modalVideo) return;
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    modalVideo.style.display = "none";
  }

  function updateCarousel() {
    if (!currentProject) return;
    const mediaList = currentProject.images;
    const item = mediaList[currentImgIdx];
    const isVideo = item.type === "video";

    if (isVideo) {
      modalImg.style.display = "none";
      modalVideo.style.display = "block";
      if (item.poster) modalVideo.setAttribute("poster", item.poster);
      else modalVideo.removeAttribute("poster");
      modalVideo.src = item.src;
      modalVideo.load();
    } else {
      stopModalVideo();
      modalImg.style.display = "block";
      modalImg.src = item.src;
      modalImg.alt = item.caption || currentProject.title;
    }

    carouselCaption.textContent = item.caption || "";

    const multi = mediaList.length > 1;
    prevBtn.classList.toggle("hidden", !multi);
    nextBtn.classList.toggle("hidden", !multi);

    if (carouselCounter) {
      carouselCounter.classList.toggle("hidden", !multi);
      carouselCounter.textContent = `${currentImgIdx + 1} / ${mediaList.length}${isVideo ? " · Vidéo" : ""}`;
    }

    carouselDots.innerHTML = multi
      ? mediaList.map((m, i) => {
          const activeCls = i === currentImgIdx ? "active" : "";
          if (m.type === "video") {
            return `<button class="carousel-dot is-video ${activeCls}" data-idx="${i}" aria-label="Vidéo de démonstration">▶ Vidéo</button>`;
          }
          return `<button class="carousel-dot ${activeCls}" data-idx="${i}" aria-label="Photo ${i + 1}"></button>`;
        }).join("")
      : "";

    carouselDots.querySelectorAll(".carousel-dot").forEach(dot => {
      dot.addEventListener("click", () => {
        currentImgIdx = Number(dot.dataset.idx);
        updateCarousel();
      });
    });
  }

  function openModal(project, updateHash = true) {
    currentProject = project;
    currentImgIdx = 0;

    document.getElementById("modal-meta").innerHTML = `
      <span class="pill-sem">${project.semester}</span>
      <span class="pill-status ${project.statusType === "perso" ? "perso" : ""}">${project.status}</span>
    `;
    document.getElementById("modal-title").textContent = project.title;
    document.getElementById("modal-context").textContent = project.context;
    document.getElementById("modal-highlights").innerHTML = project.highlights.map(h => `<li>${h}</li>`).join("");
    document.getElementById("modal-tools").innerHTML = project.tools.map(t => `<span class="tech-tag">${t}</span>`).join("");

    const refBox = document.getElementById("modal-ref-box");
    const refContent = document.getElementById("modal-ref-content");
    if (project.referentiel) {
      refBox.style.display = "block";
      refContent.innerHTML = `
        <div class="modal-ref-title">${project.referentiel.competence}</div>
        <p style="font-size:0.8rem;color:#94a3b8;margin-bottom:8px;">${project.referentiel.note}</p>
        <ul class="modal-ref-ac">
          ${project.referentiel.acs.map(ac => `<li><strong>${ac.code}</strong> — ${ac.label}</li>`).join("")}
        </ul>
      `;
    } else {
      refBox.style.display = "none";
    }

    updateCarousel();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (updateHash && history.replaceState) {
      history.replaceState(null, "", `#projet-${project.id}`);
    }
  }

  function closeModal() {
    stopModalVideo();
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentProject = null;

    if (window.location.hash.startsWith("#projet-") && history.replaceState) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  modalClose.addEventListener("click", closeModal);
  modal.addEventListener("click", e => {
    if (e.target === modal) closeModal();
  });

  prevBtn.addEventListener("click", () => {
    if (!currentProject) return;
    currentImgIdx = (currentImgIdx - 1 + currentProject.images.length) % currentProject.images.length;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    if (!currentProject) return;
    currentImgIdx = (currentImgIdx + 1) % currentProject.images.length;
    updateCarousel();
  });

  document.addEventListener("keydown", e => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft" && currentProject?.images.length > 1) prevBtn.click();
    if (e.key === "ArrowRight" && currentProject?.images.length > 1) nextBtn.click();
  });

  // ---------------- DIRECT EMAIL FORM (FormSubmit AJAX — sans Outlook) ----------------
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
      const honey = contactForm.querySelector('input[name="_honey"]').value;

      if (honey) return; // Anti-spam

      if (!name || !email || !message) {
        showFormFeedback("error", "Merci de renseigner votre nom, votre adresse e-mail et votre message.");
        return;
      }

      if (window.location.protocol === "file:") {
        showFormFeedback(
          "error",
          "L'envoi direct fonctionne dès que le site est hébergé en ligne (GitHub Pages / HTTPS). En local (file://), les navigateurs bloquent les requêtes d'envoi direct."
        );
        return;
      }

      submitBtn.disabled = true;
      submitBtn.querySelector(".btn-label").textContent = "Envoi en cours...";
      formFeedback.className = "form-feedback";

      try {
        const res = await fetch("https://formsubmit.co/ajax/alguacilaymerick@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify({
            Nom: name,
            Email: email,
            _subject: subject || "Nouveau message depuis le portfolio",
            _replyto: email,
            _template: "table",
            Message: message
          })
        });

        const data = await res.json();
        if (res.ok && (data.success === "true" || data.success === true)) {
          showFormFeedback("success", "Message envoyé ! Merci, je vous répondrai très rapidement.");
          contactForm.reset();
          document.getElementById("sender-subject").value = "Proposition de stage — BUT 2 GEII (Avril 2027)";
        } else {
          throw new Error(data.message || "Erreur d'envoi");
        }
      } catch (err) {
        showFormFeedback(
          "error",
          "L'envoi direct a échoué temporairement. Vous pouvez copier mon adresse e-mail juste à gauche (alguacilaymerick@gmail.com)."
        );
      } finally {
        submitBtn.disabled = false;
        submitBtn.querySelector(".btn-label").textContent = "Envoyer le message";
      }
    });
  }

  // ---------------- NAV & COPY EMAIL ----------------
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");
  const navLinks = document.getElementById("nav-links");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
  });

  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach(a => {
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  const copyBtn = document.getElementById("copy-email-btn");
  const toast = document.getElementById("toast");
  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("alguacilaymerick@gmail.com");
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2200);
    } catch {
      showFormFeedback("success", "Adresse : alguacilaymerick@gmail.com");
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // ---------------- SCROLL REVEAL ----------------
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  // ---------------- LIVE OSCILLOSCOPE ANIMATION ----------------
  const scope = document.getElementById("scope-canvas");
  if (scope) {
    const ctx = scope.getContext("2d");
    let phase = 0;

    function drawScope() {
      if (document.hidden) {
        requestAnimationFrame(drawScope);
        return;
      }
      const w = scope.width;
      const h = scope.height;
      ctx.clearRect(0, 0, w, h);

      ctx.strokeStyle = "rgba(56, 189, 248, 0.1)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 35) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 26) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // CH2: Signal carré PWM
      ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const period = 48;
        const pos = ((x + phase * 1.4) % period) / period;
        const y = pos < 0.38 ? 82 : 106;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // CH1: Sinusoïde
      ctx.strokeStyle = "#00d4ff";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#00d4ff";
      ctx.shadowBlur = 7;
      ctx.beginPath();
      for (let x = 0; x < w; x++) {
        const t = (x + phase * 2) * 0.045;
        const y = 44 + Math.sin(t) * 18 * Math.cos(t * 0.18);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      phase += 0.9;
      requestAnimationFrame(drawScope);
    }
    drawScope();
  }

  // ---------------- CONTEXTUAL AMBIENT BACKGROUND ENGINE ----------------
  const bg = document.getElementById("ambient-canvas");
  if (bg) {
    const ctx = bg.getContext("2d");
    let sprites = [];
    let pads = [];
    const FORMULAS = ["U = R·I", "f = 1/T", "H(jω)", "P = U·I", "∫ f(t)dt", "Δφ", "Σ I = 0"];

    function createSprites() {
      const count = 6;
      sprites = Array.from({ length: count }, (_, i) => ({
        x: (bg.width / count) * i + Math.random() * 120,
        y: Math.random() * bg.height,
        speed: 0.38 + Math.random() * 0.28,
        angle: -0.32,
        scale: 0.8 + Math.random() * 0.35,
        variant: i % 3,
        formula: FORMULAS[i % FORMULAS.length],
        wobble: Math.random() * Math.PI * 2
      }));
    }

    function initAmbient() {
      bg.width = window.innerWidth;
      bg.height = window.innerHeight;

      const padCount = Math.min(24, Math.floor((bg.width * bg.height) / 62000));
      pads = Array.from({ length: padCount }, () => ({
        x: Math.random() * bg.width,
        y: Math.random() * bg.height,
        r: Math.random() * 2 + 1.4
      }));

      createSprites();
    }

    // 1. Avions stylisés qui décollent
    function drawAirplane(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.rotate(s.angle);
      ctx.scale(s.scale, s.scale);

      const grad = ctx.createLinearGradient(-72, 0, 0, 0);
      grad.addColorStop(0, "rgba(0, 212, 255, 0)");
      grad.addColorStop(1, "rgba(0, 212, 255, 0.2)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-72, -2); ctx.lineTo(-10, -2);
      ctx.moveTo(-72, 2); ctx.lineTo(-10, 2);
      ctx.stroke();

      ctx.fillStyle = "rgba(0, 212, 255, 0.22)";
      ctx.strokeStyle = "rgba(0, 212, 255, 0.44)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(14, 0);
      ctx.lineTo(-4, -3);
      ctx.lineTo(-11, -12);
      ctx.lineTo(-14, -12);
      ctx.lineTo(-9, -2);
      ctx.lineTo(-16, -2);
      ctx.lineTo(-19, -6);
      ctx.lineTo(-21, -6);
      ctx.lineTo(-19, 0);
      ctx.lineTo(-21, 6);
      ctx.lineTo(-19, 6);
      ctx.lineTo(-16, 2);
      ctx.lineTo(-9, 2);
      ctx.lineTo(-14, 12);
      ctx.lineTo(-11, 12);
      ctx.lineTo(-4, 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 2. Électronique : mini cartes PCB, puces IC & petits signaux
    function drawElectronics(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = "rgba(0, 212, 255, 0.42)";
      ctx.fillStyle = "rgba(0, 212, 255, 0.12)";
      ctx.lineWidth = 1.3;

      if (s.variant === 0) {
        // Petite carte PCB simpliste
        ctx.strokeRect(-22, -14, 44, 28);
        ctx.fillRect(-22, -14, 44, 28);
        ctx.beginPath();
        ctx.moveTo(-14, -6); ctx.lineTo(-4, -6); ctx.lineTo(2, 0); ctx.lineTo(14, 0);
        ctx.moveTo(-14, 6); ctx.lineTo(0, 6); ctx.lineTo(6, -6);
        ctx.stroke();
        [[-14, -6], [14, 0], [-14, 6], [6, -6]].forEach(([px, py]) => {
          ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        });
      } else if (s.variant === 1) {
        // Petite puce microcontrôleur (STM32)
        ctx.strokeRect(-12, -12, 24, 24);
        ctx.fillRect(-12, -12, 24, 24);
        ctx.strokeRect(-6, -6, 12, 12);
        for (let k = -8; k <= 8; k += 5.3) {
          ctx.beginPath();
          ctx.moveTo(-18, k); ctx.lineTo(-12, k);
          ctx.moveTo(12, k); ctx.lineTo(18, k);
          ctx.moveTo(k, -18); ctx.lineTo(k, -12);
          ctx.moveTo(k, 12); ctx.lineTo(k, 18);
          ctx.stroke();
        }
      } else {
        // Petit signal sinusoïde + créneau
        ctx.beginPath();
        for (let x = -24; x <= 24; x += 2) {
          const y = Math.sin((x + s.wobble * 10) * 0.22) * 8;
          if (x === -24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // 3. Études : petits livres ouverts, toques et formules minimalistes
    function drawStudies(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = "rgba(0, 212, 255, 0.42)";
      ctx.fillStyle = "rgba(0, 212, 255, 0.34)";
      ctx.lineWidth = 1.3;

      if (s.variant === 0) {
        // Petit livre ouvert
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
        // Formule de maths / physique minimaliste
        ctx.font = "600 14px 'JetBrains Mono', monospace";
        ctx.textAlign = "center";
        ctx.fillText(s.formula, 0, 4);
      } else {
        // Petite toque de diplômé
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(20, -3);
        ctx.lineTo(0, 6);
        ctx.lineTo(-20, -3);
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

    // 4. BDE / Équipe : constellations et nœuds collectifs
    function drawTeam(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = "rgba(0, 212, 255, 0.4)";
      ctx.fillStyle = "rgba(0, 212, 255, 0.16)";
      ctx.lineWidth = 1.3;

      const pts = [[0, -12], [-15, 10], [15, 10]];
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]); ctx.closePath();
      ctx.stroke();
      pts.forEach(([px, py]) => {
        ctx.beginPath(); ctx.arc(px, py, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
      ctx.restore();
    }

    // 5. Arts martiaux : ondes d'impact & éclairs minimalistes
    function drawMartial(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = "rgba(0, 212, 255, 0.44)";
      ctx.lineWidth = 1.4;

      if (s.variant % 2 === 0) {
        // Éclair / explosivité
        ctx.beginPath();
        ctx.moveTo(4, -14); ctx.lineTo(-8, 1); ctx.lineTo(1, 1); ctx.lineTo(-4, 14); ctx.lineTo(9, -2); ctx.lineTo(0, -2);
        ctx.closePath();
        ctx.stroke();
      } else {
        // Ondes de choc
        [6, 12, 18].forEach(r => {
          ctx.beginPath();
          ctx.arc(0, 0, r, -0.7, 0.7);
          ctx.stroke();
        });
      }
      ctx.restore();
    }

    // 6. Terrain / Travail : engrenages & épis minimalistes
    function drawWork(s) {
      ctx.save();
      ctx.translate(s.x, s.y);
      ctx.scale(s.scale, s.scale);
      ctx.strokeStyle = "rgba(0, 212, 255, 0.4)";
      ctx.lineWidth = 1.3;

      if (s.variant % 2 === 0) {
        // Petit épi stylisé
        ctx.beginPath();
        ctx.moveTo(0, 14); ctx.lineTo(0, -14);
        ctx.moveTo(0, 6); ctx.lineTo(-8, 0);
        ctx.moveTo(0, 0); ctx.lineTo(8, -6);
        ctx.moveTo(0, -6); ctx.lineTo(-7, -12);
        ctx.stroke();
      } else {
        // Petit rouage d'efficacité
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

    function drawSpriteByTheme(theme, s) {
      switch (theme) {
        case "electronics": drawElectronics(s); break;
        case "studies": drawStudies(s); break;
        case "team": drawTeam(s); break;
        case "martial": drawMartial(s); break;
        case "work": drawWork(s); break;
        case "planes":
        default: drawAirplane(s); break;
      }
    }

    function animateAmbient() {
      if (document.hidden) {
        requestAnimationFrame(animateAmbient);
        return;
      }
      ctx.clearRect(0, 0, bg.width, bg.height);

      // Transition douce (fondu) lorsqu'on change de thème
      if (currentTheme !== targetTheme) {
        themeAlpha -= 0.045;
        if (themeAlpha <= 0) {
          themeAlpha = 0;
          currentTheme = targetTheme;
        }
      } else if (themeAlpha < 1) {
        themeAlpha = Math.min(1, themeAlpha + 0.045);
      }

      // Pistes orthogonales discrètes permanentes
      ctx.strokeStyle = "rgba(0, 212, 255, 0.05)";
      ctx.lineWidth = 1;
      for (let i = 0; i < pads.length; i++) {
        const a = pads[i];
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.stroke();

        if (i + 1 < pads.length) {
          const b = pads[i + 1];
          if (Math.hypot(a.x - b.x, a.y - b.y) < 210) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Dessin des éléments thématiques mobiles
      ctx.save();
      ctx.globalAlpha = themeAlpha;
      sprites.forEach(s => {
        s.wobble += 0.015;
        if (currentTheme === "planes") {
          s.x += Math.cos(s.angle) * s.speed * 1.15;
          s.y += Math.sin(s.angle) * s.speed * 1.15;
          if (s.x > bg.width + 90 || s.y < -90) {
            s.x = Math.random() * (bg.width * 0.65) - 60;
            s.y = bg.height + 40;
          }
        } else {
          // Dérive douce vers le haut-droite pour élec, études, etc.
          s.x += s.speed * 0.35;
          s.y -= s.speed * 0.32 + Math.sin(s.wobble) * 0.12;
          if (s.x > bg.width + 60) s.x = -50;
          if (s.y < -60) {
            s.y = bg.height + 40;
            s.x = Math.random() * bg.width;
          }
        }
        drawSpriteByTheme(currentTheme, s);
      });
      ctx.restore();

      requestAnimationFrame(animateAmbient);
    }

    window.addEventListener("resize", initAmbient);
    initAmbient();
    animateAmbient();
  }

  renderFilters();
  renderProjects();

  // Ouverture directe d'un projet si lien partagé (ex: #projet-robots-suiveurs)
  if (window.location.hash.startsWith("#projet-")) {
    const targetId = window.location.hash.replace("#projet-", "");
    const targetProj = projects.find(p => p.id === targetId);
    if (targetProj) openModal(targetProj, false);
  }
})();
