/* ==========================================================================
   SIMULADORES INTERACTIVOS, MATRIZ ITIL S02 Y VISOR DE CAPTURAS SWING S12
   ========================================================================== */

(function () {
  "use strict";

  const ITIL_RULES = {
    P1: {
      code: "P1_CRITICAL",
      label: "P1 - Crítica",
      level: "Nivel 1 / Nivel 2 (Fast-Track N3)",
      slaR: "<= 15 min",
      slaT: "<= 2 horas",
      observer: "75% consumido (1.5 h)",
      rule: "Si expira SLA-T o no hay resolución en N1 -> salto forzoso a Nivel 3."
    },
    P2: {
      code: "P2_HIGH",
      label: "P2 - Alta",
      level: "Nivel 1 inicial",
      slaR: "<= 30 min",
      slaT: "<= 4 horas",
      observer: "75% consumido (3.0 h)",
      rule: "Vence N1 -> escala a Nivel 2 (con olaDueAt); vence OLA N2 -> escala a Nivel 3."
    },
    P3: {
      code: "P3_MEDIUM",
      label: "P3 - Media",
      level: "Nivel 1 inicial",
      slaR: "<= 1 hora",
      slaT: "<= 8 horas",
      observer: "80% consumido (6.4 h)",
      rule: "Vence N1 -> escala a Nivel 2; vence OLA N2 -> escala a Nivel 3."
    },
    P4: {
      code: "P4_LOW",
      label: "P4 - Baja",
      level: "Nivel 1 inicial",
      slaR: "<= 2 horas",
      slaT: "<= 24 horas",
      observer: "85% consumido (20.4 h)",
      rule: "Vence N1 -> escala a Nivel 2; vence OLA N2 -> escala a Nivel 3."
    }
  };

  const FACTORY_SPECS = {
    HARDWARE: {
      factory: "HardwareTicketFactory",
      product: "HardwareTicket",
      baseHours: { P1_CRITICAL: 2, P2_HIGH: 4, P3_MEDIUM: 8, P4_LOW: 24 },
      protocol: "Diagnóstico físico in situ, reemplazo de componente periférico/UPS e inventario patrimonial."
    },
    SOFTWARE: {
      factory: "SoftwareTicketFactory",
      product: "SoftwareTicket",
      baseHours: { P1_CRITICAL: 2, P2_HIGH: 4, P3_MEDIUM: 8, P4_LOW: 24 },
      protocol: "Captura de trazas/logs de aplicativo institucional, validación de versión y parcheo controlado."
    },
    NETWORK: {
      factory: "NetworkTicketFactory",
      product: "NetworkTicket",
      baseHours: { P1_CRITICAL: 2, P2_HIGH: 4, P3_MEDIUM: 8, P4_LOW: 24 },
      protocol: "Pruebas de enlace VLAN/switch, latencia LAN, DNS institucional y enlace principal."
    },
    ACCESS: {
      factory: "AccessTicketFactory",
      product: "AccessTicket",
      baseHours: { P1_CRITICAL: 2, P2_HIGH: 4, P3_MEDIUM: 8, P4_LOW: 24 },
      protocol: "Verificación de identidad del servidor público, desbloqueo de cuenta y auditoría de permisos."
    }
  };

  function initItilMatrix() {
    const cells = document.querySelectorAll(".itil-cell[data-prio]");
    const detail = document.getElementById("itil-detail");
    if (!cells.length || !detail) return;

    function selectCell(btn) {
      cells.forEach((c) => c.classList.remove("selected"));
      btn.classList.add("selected");
      const r = ITIL_RULES[btn.dataset.prio];
      if (!r) return;

      const head = document.createElement("div");
      head.className = "card-title";
      const s1 = document.createElement("span");
      s1.textContent = r.label;
      const s2 = document.createElement("span");
      s2.className = "tag tag-accent";
      s2.textContent = r.code;
      head.append(s1, s2);

      const grid = document.createElement("div");
      grid.className = "grid-2";
      grid.style.cssText = "gap:8px;margin-bottom:8px;font-size:12px;";
      [
        ["SLA Respuesta: ", r.slaR],
        ["SLA Resolución: ", r.slaT],
        ["Nivel Inicial: ", r.level],
        ["Alerta Observer: ", r.observer]
      ].forEach(([lbl, val]) => {
        const d = document.createElement("div");
        const b = document.createElement("strong");
        b.textContent = lbl;
        d.append(b, document.createTextNode(val));
        grid.appendChild(d);
      });

      const foot = document.createElement("div");
      foot.style.cssText = "font-size:12px;color:var(--text-muted);";
      const bf = document.createElement("strong");
      bf.textContent = "Escalamiento automático: ";
      foot.append(bf, document.createTextNode(r.rule));

      detail.replaceChildren(head, grid, foot);
    }

    cells.forEach((c) => c.addEventListener("click", () => selectCell(c)));
    selectCell(cells[0]);
  }

  function initSwingTabs() {
    const tabs = document.querySelectorAll(".tab-btn[data-swing]");
    const img = document.getElementById("swing-preview-img");
    const cap = document.getElementById("swing-preview-caption");
    const zoomBtn = document.getElementById("btn-swing-zoom");
    if (!tabs.length || !img) return;

    function selectTab(btn) {
      const key = btn.dataset.swing;
      const d = window.PRESENTATION_DATA.diagrams[key];
      if (!d) return;
      tabs.forEach((t) => t.classList.remove("active"));
      btn.classList.add("active");
      img.src = d.src;
      img.alt = d.title;
      img.dataset.currentSwing = key;
      if (cap) cap.textContent = `${d.title} — ${d.caption}`;
      if (zoomBtn) zoomBtn.dataset.openLightbox = key;
    }

    tabs.forEach((t) => t.addEventListener("click", () => selectTab(t)));
    img.addEventListener("click", () => {
      const key = img.dataset.currentSwing || "swing-requester";
      window.openDiagramLightbox?.(key);
    });
    selectTab(tabs[0]);
  }

  function initFactorySimulator() {
    const catSelect = document.getElementById("sim-factory-cat");
    const prioSelect = document.getElementById("sim-factory-prio");
    const out = document.getElementById("sim-factory-out");
    const toggleBtn = document.getElementById("btn-refactor-toggle");
    const refactorPanel = document.getElementById("refactor-compare");
    if (!catSelect || !prioSelect || !out) return;

    function update() {
      const cat = catSelect.value;
      const prio = prioSelect.value;
      const spec = FACTORY_SPECS[cat];
      const hours = spec.baseHours[prio];

      const row1 = document.createElement("div");
      row1.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;flex-wrap:wrap;";
      const chip = document.createElement("span");
      chip.className = "code-chip";
      chip.textContent = `${spec.factory}.buildTicket(...)`;
      const tag = document.createElement("span");
      tag.className = "tag tag-success";
      tag.textContent = `Instancia: ${spec.product}`;
      row1.append(chip, tag);

      const row2 = document.createElement("div");
      row2.style.cssText = "font-size:12.5px;margin-bottom:6px;";
      row2.textContent = `dueAt: createdAt + ${hours}h  |  Nivel inicial: LEVEL_1`;

      const row3 = document.createElement("div");
      row3.style.cssText = "font-size:12px;color:var(--text-muted);";
      row3.textContent = `Protocolo polimórfico: ${spec.protocol}`;

      out.replaceChildren(row1, row2, row3);
    }

    catSelect.addEventListener("change", update);
    prioSelect.addEventListener("change", update);
    update();

    if (toggleBtn && refactorPanel) {
      let showAfter = true;
      toggleBtn.addEventListener("click", () => {
        showAfter = !showAfter;
        refactorPanel.dataset.state = showAfter ? "after" : "before";
        const beforeEl = refactorPanel.querySelector(".ref-before");
        const afterEl = refactorPanel.querySelector(".ref-after");
        if (beforeEl && afterEl) {
          beforeEl.style.display = showAfter ? "none" : "block";
          afterEl.style.display = showAfter ? "block" : "none";
        }
        toggleBtn.textContent = showAfter
          ? "Ver código ANTES (switch rígido)"
          : "Ver código DESPUÉS (Factory Method OCP)";
      });
    }
  }

  function initChainSimulator() {
    const btnStd = document.getElementById("btn-chain-std");
    const btnP1 = document.getElementById("btn-chain-p1");
    const log = document.getElementById("sim-chain-log");
    const nodes = [
      document.getElementById("chain-n1"),
      document.getElementById("chain-n2"),
      document.getElementById("chain-n3")
    ];
    if (!btnStd || !btnP1 || !log || nodes.some((n) => !n)) return;

    let timers = [];
    function resetNodes() {
      timers.forEach((t) => clearTimeout(t));
      timers = [];
      nodes.forEach((n) => n.classList.remove("is-active", "is-done", "is-skipped"));
    }

    function runScenario(isP1) {
      resetNodes();
      if (!isP1) {
        log.textContent = "[t=0s] Ticket INC-0042 (P2_HIGH) vence SLA en LEVEL_1...";
        nodes[0].classList.add("is-active");
        timers.push(setTimeout(() => {
          nodes[0].classList.remove("is-active");
          nodes[0].classList.add("is-done");
          nodes[1].classList.add("is-active");
          log.textContent += "\n[L1SupportHandler] Escala LEVEL_1 -> LEVEL_2 | calcula nuevo olaDueAt (+4h).";
        }, 650));
        timers.push(setTimeout(() => {
          nodes[1].classList.remove("is-active");
          nodes[1].classList.add("is-done");
          nodes[2].classList.add("is-active");
          log.textContent += "\n[L2SupportHandler] Expira olaDueAt -> Escala LEVEL_2 -> LEVEL_3 (Especialistas).";
        }, 1500));
        timers.push(setTimeout(() => {
          nodes[2].classList.remove("is-active");
          nodes[2].classList.add("is-done");
          log.textContent += "\n[L3SupportHandler] Tope jerárquico documentado en EscalationRecord (sin excepciones).";
        }, 2350));
      } else {
        log.textContent = "[t=0s] Ticket INC-0099 (P1_CRITICAL) vence SLA en LEVEL_1...";
        nodes[0].classList.add("is-active");
        timers.push(setTimeout(() => {
          nodes[0].classList.remove("is-active");
          nodes[0].classList.add("is-done");
          nodes[1].classList.add("is-skipped");
          nodes[2].classList.add("is-active");
          log.textContent += "\n[L1SupportHandler] Política Fast-Track P1_CRITICAL: salta LEVEL_2 -> directo a LEVEL_3.";
        }, 700));
        timers.push(setTimeout(() => {
          nodes[2].classList.remove("is-active");
          nodes[2].classList.add("is-done");
          log.textContent += "\n[Ticket] status=ESCALATED, currentLevel=LEVEL_3, EscalationRecord persistido en SQLite.";
        }, 1500));
      }
    }

    btnStd.addEventListener("click", () => runScenario(false));
    btnP1.addEventListener("click", () => runScenario(true));
  }

  function initObserverSimulator() {
    const triggerBtn = document.getElementById("btn-obs-fire");
    const faultToggle = document.getElementById("chk-obs-fault");
    const log = document.getElementById("sim-obs-log");
    const cards = {
      console: document.getElementById("obs-card-console"),
      email: document.getElementById("obs-card-email"),
      tcp: document.getElementById("obs-card-tcp")
    };
    if (!triggerBtn || !faultToggle || !log) return;

    triggerBtn.addEventListener("click", () => {
      const failTcp = faultToggle.checked;
      Object.values(cards).forEach((c) => c && c.classList.remove("is-done", "is-active"));
      const lines = [
        "[SlaBreachNotifier.notifyObservers] Evento SlaBreachEvent(INC-0018, BREACHED)"
      ];

      setTimeout(() => {
        if (cards.console) cards.console.classList.add("is-done");
        lines.push("  -> ConsoleLogObserver: OK | Auditoría registrada en ConcurrentLinkedDeque");
        log.textContent = lines.join("\n");
      }, 200);

      setTimeout(() => {
        if (cards.email) cards.email.classList.add("is-done");
        lines.push("  -> EmailAlertObserver: OK | Despacho SMTP simulado a guardia OGTI");
        log.textContent = lines.join("\n");
      }, 450);

      setTimeout(() => {
        if (failTcp) {
          if (cards.tcp) cards.tcp.classList.add("is-active");
          lines.push("  -> TcpBroadcastObserver: CATCH RuntimeException ('Socket desconectado') -> AISLADO en try-catch!");
          lines.push("  [OK] El proceso de escalamiento y SQLite continúan sin interrupción (RNF-02).");
        } else {
          if (cards.tcp) cards.tcp.classList.add("is-done");
          lines.push("  -> TcpBroadcastObserver: OK | Push NDJSON 'SLA_ALERT' enviado a clientes Swing en puerto 5050.");
        }
        log.textContent = lines.join("\n");
      }, 750);
    });
  }

  function initTcpAnimator() {
    const btnCreate = document.getElementById("btn-tcp-create");
    const btnAlert = document.getElementById("btn-tcp-alert");
    const log = document.getElementById("sim-tcp-log");
    const hops = [
      document.getElementById("tcp-hop-1"),
      document.getElementById("tcp-hop-2"),
      document.getElementById("tcp-hop-3"),
      document.getElementById("tcp-hop-4")
    ];
    if (!btnCreate || !btnAlert || !log || hops.some((h) => !h)) return;

    function pulseHops(sequence, payload) {
      hops.forEach((h) => h.classList.remove("lit"));
      log.textContent = payload;
      sequence.forEach((idx, step) => {
        setTimeout(() => {
          hops.forEach((h) => h.classList.remove("lit"));
          if (hops[idx]) hops[idx].classList.add("lit");
        }, step * 380);
      });
    }

    btnCreate.addEventListener("click", () => {
      pulseHops(
        [0, 1, 2, 3, 2, 1, 0],
        '{"type":"REQUEST","requestId":"req-84a1","action":"CREATE_TICKET","payload":{"title":"Caída enlace piso 4","category":"NETWORK","impact":"HIGH","urgency":"HIGH"}}\n// -> Virtual Thread procesa TicketFactory -> SQLite WAL (P95 <= 200ms) -> ok=true'
      );
    });

    btnAlert.addEventListener("click", () => {
      pulseHops(
        [3, 2, 1, 0],
        '{"type":"EVENT","action":"SLA_ALERT","payload":{"ticketCode":"INC-0012","alertType":"BREACHED","currentLevel":"LEVEL_2","reason":"SLA_BREACH_TIMEOUT"}}\n// <- Push asíncrono en vivo sin polling HTTP hacia MainDashboardFrame (EDT)'
      );
    });
  }

  function initBvaSlider() {
    const slider = document.getElementById("bva-slider");
    const readout = document.getElementById("bva-readout");
    if (!slider || !readout) return;

    function render(val) {
      const sec = Number(val);
      const breached = sec > 0;
      const sign = sec > 0 ? `+${sec} s` : sec === 0 ? "0 s (Límite T)" : `${sec} s`;

      const row = document.createElement("div");
      row.style.cssText = "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;";
      const strong = document.createElement("strong");
      strong.textContent = "Instante evaluado: ";
      const chip = document.createElement("span");
      chip.className = "code-chip";
      chip.textContent = `dueAt ${sign}`;
      strong.appendChild(chip);

      const stateTag = document.createElement("span");
      stateTag.className = breached ? "tag tag-danger" : "tag tag-success";
      stateTag.textContent = breached
        ? "isSlaBreached() = true -> DISPARA ESCALAMIENTO"
        : "isSlaBreached() = false -> DENTRO DE PLAZO";
      row.append(strong, stateTag);

      const note = document.createElement("div");
      note.style.cssText = "font-size:12px;color:var(--text-muted);margin-top:6px;";
      note.textContent = "Regla verificada en BlackBoxSlaTest: frontera estricta now.isAfter(dueAt) (en T exacto no vence; en T+1s sí vence).";

      readout.replaceChildren(row, note);
    }

    slider.addEventListener("input", () => render(slider.value));
    render(slider.value);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initItilMatrix();
    initSwingTabs();
    initFactorySimulator();
    initChainSimulator();
    initObserverSimulator();
    initTcpAnimator();
    initBvaSlider();
  });
})();
