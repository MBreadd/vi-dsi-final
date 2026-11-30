/* ==========================================================================
   CONTROLADOR HÍBRIDO: NAVEGACIÓN, <dialog> NATIVOS (SVG + LAB + MAPA), TIMER
   ========================================================================== */

(function () {
  "use strict";

  const TOTAL_SECONDS = 30 * 60;

  const state = {
    current: 1,
    totalSlides: 17,
    timerSeconds: 0,
    timerRunning: false,
    timerInterval: null,
    bgPlaying: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    zoom: 1,
    panX: 0,
    panY: 0
  };

  function getSlideEl(n) {
    return document.querySelector(`.slide[data-slide="${n}"]`);
  }

  function updateNotesDrawer(meta, presenter) {
    const box = document.getElementById("notes-content");
    if (!box || !meta || !presenter) return;

    const badge = document.createElement("div");
    badge.className = "tag tag-accent";
    badge.style.marginBottom = "8px";
    badge.textContent = `Bloque ${presenter.id + 1} · ${presenter.role}`;

    const h3 = document.createElement("h3");
    h3.style.cssText = "margin:4px 0 6px;color:var(--heading);font-family:var(--font-serif);";
    h3.textContent = `${meta.num}. ${meta.title}`;

    const who = document.createElement("div");
    who.style.cssText = "font-size:12px;color:var(--accent-2);font-weight:700;margin-bottom:10px;";
    who.textContent = `${presenter.name} · ${presenter.timeRange}`;

    const body = document.createElement("p");
    body.style.cssText = "margin:0;font-size:13.5px;line-height:1.6;";
    body.textContent = meta.notes;

    const hr = document.createElement("hr");
    hr.style.cssText = "border:0;border-top:1px solid var(--border);margin:14px 0;";

    const hint = document.createElement("div");
    hint.style.cssText = "font-size:11.5px;color:var(--text-muted);";
    hint.textContent = "Atajos: ← / → Navegar · G Mapa · N Guión · T Cronómetro · F Pantalla Completa";

    box.replaceChildren(badge, h3, who, body, hr, hint);
  }

  function updateHudAndFooter() {
    const meta = window.PRESENTATION_DATA.slidesMeta[state.current - 1];
    if (!meta) return;
    const presenter = window.PRESENTATION_DATA.presenters[meta.presenter];

    const counter = document.getElementById("slide-counter");
    if (counter) counter.textContent = `${String(state.current).padStart(2, "0")} / ${state.totalSlides}`;

    const pPill = document.getElementById("hud-presenter");
    if (pPill) pPill.textContent = `Expositor ${presenter.id + 1}: ${presenter.name} (${presenter.timeRange})`;

    document.querySelectorAll(".seg-btn[data-presenter]").forEach((seg) => {
      const pid = Number(seg.dataset.presenter);
      const pInfo = window.PRESENTATION_DATA.presenters[pid];
      const first = pInfo.slides[0];
      const last = pInfo.slides[pInfo.slides.length - 1];
      const fill = seg.querySelector(".seg-bar-fill");

      seg.classList.toggle("active", pid === presenter.id);
      if (fill) {
        if (state.current > last) fill.style.width = "100%";
        else if (state.current < first) fill.style.width = "0%";
        else {
          const idx = pInfo.slides.indexOf(state.current) + 1;
          fill.style.width = `${Math.round((idx / pInfo.slides.length) * 100)}%`;
        }
      }
    });

    updateNotesDrawer(meta, presenter);
  }

  function goToSlide(target) {
    const next = Math.max(1, Math.min(state.totalSlides, target));
    if (next === state.current && getSlideEl(next)?.classList.contains("active")) return;

    const prevEl = getSlideEl(state.current);
    const nextEl = getSlideEl(next);
    const forward = next >= state.current;

    if (prevEl) {
      prevEl.classList.remove("active");
      prevEl.classList.toggle("is-prev", forward);
    }

    state.current = next;
    document.querySelectorAll(".slide").forEach((s) => {
      const n = Number(s.dataset.slide);
      if (n !== next) {
        s.classList.remove("active");
        s.classList.toggle("is-prev", n < next);
      }
    });

    if (nextEl) {
      nextEl.classList.remove("is-prev");
      nextEl.classList.add("active");
      nextEl.scrollTop = 0;
    }

    if (history.replaceState) {
      history.replaceState(null, "", `#slide-${next}`);
    }
    updateHudAndFooter();
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function renderTimer() {
    const el = document.getElementById("timer-display");
    const box = document.getElementById("timer-box");
    if (!el || !box) return;
    el.textContent = formatTime(state.timerSeconds);
    box.classList.remove("warning", "over");
    if (state.timerSeconds >= TOTAL_SECONDS) box.classList.add("over");
    else if (state.timerSeconds >= 25 * 60) box.classList.add("warning");
  }

  function toggleTimer() {
    const btn = document.getElementById("btn-timer");
    if (state.timerRunning) {
      clearInterval(state.timerInterval);
      state.timerRunning = false;
      if (btn) btn.classList.remove("active");
    } else {
      state.timerRunning = true;
      if (btn) btn.classList.add("active");
      state.timerInterval = setInterval(() => {
        state.timerSeconds += 1;
        renderTimer();
      }, 1000);
    }
  }

  function installDialogFallbacks() {
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e, dlg) => {
        const r = dlg.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      for (const dlg of document.querySelectorAll('dialog[closedby="any"]')) {
        let pressedOutside = false;
        dlg.addEventListener("pointerdown", (e) => {
          pressedOutside = outside(e, dlg);
        });
        dlg.addEventListener("pointerup", (e) => {
          if (pressedOutside && outside(e, dlg)) dlg.close();
        });
      }
    }

    if (!("commandForElement" in HTMLButtonElement.prototype)) {
      for (const btn of document.querySelectorAll('button[command="close"][commandfor]')) {
        btn.addEventListener("click", () => {
          document.getElementById(btn.getAttribute("commandfor"))?.close();
        });
      }
    }
  }

  function initGridDialog() {
    const dialog = document.getElementById("grid-dialog");
    const body = document.getElementById("grid-modal-body");
    const openBtn = document.getElementById("btn-grid");
    if (!dialog || !body) return;

    function openGrid() {
      const items = window.PRESENTATION_DATA.slidesMeta.map((m) => {
        const p = window.PRESENTATION_DATA.presenters[m.presenter];
        const card = document.createElement("button");
        card.type = "button";
        card.className = `grid-thumb ${m.num === state.current ? "current" : ""}`;

        const top = document.createElement("div");
        top.style.cssText = "font-size:10.5px;color:#D4A853;font-weight:700;margin-bottom:4px;";
        top.textContent = `S${String(m.num).padStart(2, "0")} · ${p.name}`;

        const title = document.createElement("div");
        title.style.cssText = "font-size:13px;font-weight:700;";
        title.textContent = m.title;

        card.append(top, title);
        card.addEventListener("click", () => {
          goToSlide(m.num);
          dialog.close();
        });
        return card;
      });

      body.replaceChildren(...items);
      dialog.showModal();
    }

    if (openBtn) openBtn.addEventListener("click", openGrid);

    window.toggleGridModal = () => {
      if (dialog.open) dialog.close();
      else openGrid();
    };
  }

  function initLightboxDialog() {
    const dialog = document.getElementById("svg-lightbox");
    const viewport = document.getElementById("lightbox-viewport");
    const img = document.getElementById("lightbox-img");
    const title = document.getElementById("lightbox-title");
    const zoomInBtn = document.getElementById("btn-zoom-in");
    const zoomOutBtn = document.getElementById("btn-zoom-out");
    const zoomResetBtn = document.getElementById("btn-zoom-reset");
    if (!dialog || !viewport || !img) return;

    function applyTransform() {
      img.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
    }

    function resetZoom() {
      state.zoom = 1;
      state.panX = 0;
      state.panY = 0;
      applyTransform();
    }

    window.openDiagramLightbox = (key) => {
      const d = window.PRESENTATION_DATA.diagrams[key];
      if (!d) return;
      img.src = d.src;
      img.alt = d.title;
      if (title) title.textContent = d.title;
      resetZoom();
      dialog.showModal();
    };

    if (zoomInBtn) zoomInBtn.addEventListener("click", () => { state.zoom = Math.min(5, state.zoom + 0.35); applyTransform(); });
    if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => { state.zoom = Math.max(0.5, state.zoom - 0.35); applyTransform(); });
    if (zoomResetBtn) zoomResetBtn.addEventListener("click", resetZoom);

    viewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.2 : -0.2;
      state.zoom = Math.max(0.5, Math.min(5, state.zoom + delta));
      applyTransform();
    }, { passive: false });

    let dragging = false;
    let startX = 0;
    let startY = 0;
    viewport.addEventListener("mousedown", (e) => {
      dragging = true;
      startX = e.clientX - state.panX;
      startY = e.clientY - state.panY;
    });
    window.addEventListener("mousemove", (e) => {
      if (!dragging) return;
      state.panX = e.clientX - startX;
      state.panY = e.clientY - startY;
      applyTransform();
    });
    window.addEventListener("mouseup", () => { dragging = false; });
  }

  function initLabDialog() {
    const dialog = document.getElementById("lab-dialog");
    const title = document.getElementById("lab-dialog-title");
    if (!dialog) return;

    const titles = {
      itil: "Laboratorio Interactivo: Matriz de Criticidad ITIL v4",
      factory: "Laboratorio GoF: Factory Method (TicketFactory)",
      chain: "Laboratorio GoF: Chain of Responsibility (N1 → N2 → N3)",
      observer: "Laboratorio GoF: Observer y Aislamiento de Fallos",
      tcp: "Animador de Tramas TCP NDJSON (:5050) y SQLite WAL",
      roles: "Explorador Multi-Rol: Java Swing + FlatLaf 3.8",
      qa: "Laboratorio QA: Frontera BVA (T-5s..T+5s), JaCoCo y Defectos DEF"
    };

    window.openLabDialog = (labId) => {
      dialog.querySelectorAll(".lab-pane").forEach((pane) => {
        pane.classList.toggle("active", pane.dataset.lab === labId);
      });
      if (title) title.textContent = titles[labId] || "Laboratorio Interactivo";
      dialog.showModal();
    };

    document.querySelectorAll("[data-open-lab]").forEach((btn) => {
      btn.addEventListener("click", () => window.openLabDialog(btn.dataset.openLab));
    });
  }

  function initAnimatedCanvas() {
    const canvas = document.getElementById("bg-canvas");
    const toggleBtn = document.getElementById("btn-bg-motion");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const nodes = Array.from({ length: 24 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.30,
      vy: (Math.random() - 0.5) * 0.30,
      r: 1.8 + Math.random() * 2
    }));

    window.addEventListener("resize", () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    function drawFrame(move) {
      ctx.clearRect(0, 0, w, h);
      const styles = getComputedStyle(document.documentElement);
      const dotColor = styles.getPropertyValue("--canvas-dot").trim() || "rgba(56,189,248,0.4)";
      const lineColor = styles.getPropertyValue("--canvas-line").trim() || "rgba(56,189,248,0.1)";

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        if (move) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }

        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 165) {
            ctx.strokeStyle = lineColor;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
    }

    let rafId = null;
    function tick() {
      drawFrame(true);
      if (state.bgPlaying) rafId = requestAnimationFrame(tick);
    }

    function syncButtonLabel() {
      if (!toggleBtn) return;
      toggleBtn.textContent = state.bgPlaying ? "Pausar fondo" : "Animar fondo";
    }

    if (toggleBtn) {
      syncButtonLabel();
      toggleBtn.addEventListener("click", () => {
        state.bgPlaying = !state.bgPlaying;
        syncButtonLabel();
        if (state.bgPlaying) rafId = requestAnimationFrame(tick);
        else if (rafId) cancelAnimationFrame(rafId);
      });
    }

    drawFrame(false);
    if (state.bgPlaying) rafId = requestAnimationFrame(tick);
  }

  document.addEventListener("DOMContentLoaded", () => {
    state.totalSlides = document.querySelectorAll(".slide").length;

    initAnimatedCanvas();
    initGridDialog();
    initLightboxDialog();
    initLabDialog();
    installDialogFallbacks();

    document.getElementById("btn-prev")?.addEventListener("click", () => goToSlide(state.current - 1));
    document.getElementById("btn-next")?.addEventListener("click", () => goToSlide(state.current + 1));
    document.getElementById("btn-timer")?.addEventListener("click", toggleTimer);

    document.querySelectorAll(".seg-btn[data-presenter]").forEach((seg) => {
      seg.addEventListener("click", () => {
        const pid = Number(seg.dataset.presenter);
        const firstSlide = window.PRESENTATION_DATA.presenters[pid].slides[0];
        goToSlide(firstSlide);
      });
    });

    const notesDrawer = document.getElementById("notes-drawer");
    document.getElementById("btn-notes")?.addEventListener("click", (e) => {
      notesDrawer?.classList.toggle("open");
      e.currentTarget.classList.toggle("active");
    });
    document.getElementById("btn-close-notes")?.addEventListener("click", () => {
      notesDrawer?.classList.remove("open");
      document.getElementById("btn-notes")?.classList.remove("active");
    });

    document.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (btn.dataset.openLightbox && window.openDiagramLightbox) {
          window.openDiagramLightbox(btn.dataset.openLightbox);
        }
      });
    });

    document.getElementById("btn-fullscreen")?.addEventListener("click", () => {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    });

    document.getElementById("btn-demo-fs")?.addEventListener("click", () => {
      const wrap = document.getElementById("demo-frame-wrap");
      wrap?.requestFullscreen?.();
    });

    document.addEventListener("keydown", (e) => {
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA") return;

      const lightbox = document.getElementById("svg-lightbox");
      const gridDialog = document.getElementById("grid-dialog");
      const labDialog = document.getElementById("lab-dialog");
      if (lightbox?.open || gridDialog?.open || labDialog?.open) return;

      if (e.key === "Escape") {
        notesDrawer?.classList.remove("open");
        document.getElementById("btn-notes")?.classList.remove("active");
        return;
      }

      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        goToSlide(state.current + 1);
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        goToSlide(state.current - 1);
      } else if (e.key === "Home") {
        goToSlide(1);
      } else if (e.key === "End") {
        goToSlide(state.totalSlides);
      } else if (e.key.toLowerCase() === "n") {
        notesDrawer?.classList.toggle("open");
        document.getElementById("btn-notes")?.classList.toggle("active");
      } else if (e.key.toLowerCase() === "g") {
        window.toggleGridModal?.();
      } else if (e.key.toLowerCase() === "t") {
        toggleTimer();
      } else if (e.key.toLowerCase() === "f") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
      }
    });

    function syncFromHash() {
      const m = window.location.hash.match(/^#slide-(\d+)$/);
      if (m) goToSlide(Number(m[1]));
    }
    const m = window.location.hash.match(/^#slide-(\d+)$/);
    goToSlide(m ? Number(m[1]) : 1);
    renderTimer();
    window.addEventListener("hashchange", syncFromHash);

    window.deckNav = { goToSlide };
  });
})();
