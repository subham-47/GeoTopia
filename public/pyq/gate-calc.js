// ============================================================================
// GEO-PYQ STUDIO — GATE VIRTUAL SCIENTIFIC CALCULATOR (TCS iON Style)
// Standalone module: mounts toggle button in bottom dock + draggable calc UI
// ============================================================================

(() => {
  if (document.getElementById("gateCalcModal")) return;

  const state = {
    expr: "",
    display: "0",
    angleMode: "DEG", // 'DEG' | 'RAD'
    memory: 0,
    hasMemory: false,
    justEvaluated: false,
    open: false,
  };

  // ==========================================================================
  // MATH ENGINE
  // ==========================================================================
  function toRad(x) {
    return state.angleMode === "DEG" ? (x * Math.PI) / 180 : x;
  }
  function fromRad(x) {
    return state.angleMode === "DEG" ? (x * 180) / Math.PI : x;
  }
  function factorial(n) {
    if (!Number.isFinite(n) || n < 0 || Math.floor(n) !== n) return NaN;
    if (n > 170) return Infinity;
    let r = 1;
    for (let i = 2; i <= n; i++) r *= i;
    return r;
  }

  function formatNumber(n) {
    if (!Number.isFinite(n)) return "Error";
    if (Object.is(n, -0)) return "0";
    const abs = Math.abs(n);
    if ((abs !== 0 && abs < 1e-7) || abs >= 1e12) {
      return n.toExponential(8).replace(/\.?0+e/, "e");
    }
    return Number(n.toPrecision(12)).toString();
  }

  function safeEval(rawExpr) {
    if (!rawExpr || !rawExpr.trim()) return 0;
    let s = rawExpr
      .replace(/×/g, "*")
      .replace(/÷/g, "/")
      .replace(/−/g, "-")
      .replace(/π/g, "PI")
      .replace(/\^/g, "**");

    // Auto-close unclosed parentheses
    const opens = (s.match(/\(/g) || []).length;
    const closes = (s.match(/\)/g) || []).length;
    if (opens > closes) s += ")".repeat(opens - closes);

    // Reject anything outside safe math tokens
    if (/[^0-9a-zA-Z_+\-*/%().,\s]/.test(s)) return NaN;

    const scope = {
      PI: Math.PI,
      E: Math.E,
      sin: (x) => Math.sin(toRad(x)),
      cos: (x) => Math.cos(toRad(x)),
      tan: (x) => Math.tan(toRad(x)),
      asin: (x) => fromRad(Math.asin(x)),
      acos: (x) => fromRad(Math.acos(x)),
      atan: (x) => fromRad(Math.atan(x)),
      sinh: Math.sinh,
      cosh: Math.cosh,
      tanh: Math.tanh,
      ln: Math.log,
      log: Math.log10,
      log2: Math.log2,
      sqrt: Math.sqrt,
      cbrt: Math.cbrt,
      abs: Math.abs,
      exp: Math.exp,
      pow: Math.pow,
      fact: factorial,
    };

    try {
      const fn = new Function(...Object.keys(scope), `"use strict"; return (${s});`);
      return fn(...Object.values(scope));
    } catch {
      return NaN;
    }
  }

  // ==========================================================================
  // DOM CREATION
  // ==========================================================================
  const modal = document.createElement("div");
  modal.id = "gateCalcModal";
  modal.className = "gcalc-window hidden";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-label", "GATE Scientific Calculator");

  modal.innerHTML = `
    <div class="gcalc-header" id="gcalcDragHandle">
      <div class="gcalc-title">
        <span class="gcalc-badge">GATE</span>
        <span>Scientific Calculator</span>
      </div>
      <div class="gcalc-head-actions">
        <button type="button" class="gcalc-fill-btn" id="gcalcFillNat" title="Paste result into NAT input">→ Fill NAT</button>
        <button type="button" class="gcalc-close-btn" id="gcalcClose" aria-label="Close calculator">✕</button>
      </div>
    </div>

    <div class="gcalc-screen">
      <div class="gcalc-expr" id="gcalcExpr">&nbsp;</div>
      <div class="gcalc-display" id="gcalcDisplay">0</div>
    </div>

    <div class="gcalc-mode-bar">
      <div class="gcalc-angle-group" role="radiogroup" aria-label="Angle unit">
        <label class="gcalc-radio"><input type="radio" name="gcalcAngle" value="DEG" checked /> Deg</label>
        <label class="gcalc-radio"><input type="radio" name="gcalcAngle" value="RAD" /> Rad</label>
      </div>
      <div class="gcalc-mem-group">
        <span class="gcalc-mem-flag" id="gcalcMemFlag"></span>
        <button type="button" class="gcalc-mbtn" data-mem="MC">MC</button>
        <button type="button" class="gcalc-mbtn" data-mem="MR">MR</button>
        <button type="button" class="gcalc-mbtn" data-mem="MS">MS</button>
        <button type="button" class="gcalc-mbtn" data-mem="M+">M+</button>
        <button type="button" class="gcalc-mbtn" data-mem="M-">M-</button>
      </div>
    </div>

    <div class="gcalc-grid">
      <!-- Row 1 -->
      <button type="button" class="gcalc-key fn" data-fn="sin(">sin</button>
      <button type="button" class="gcalc-key fn" data-fn="cos(">cos</button>
      <button type="button" class="gcalc-key fn" data-fn="tan(">tan</button>
      <button type="button" class="gcalc-key fn" data-val="(">(</button>
      <button type="button" class="gcalc-key fn" data-val=")">)</button>
      <button type="button" class="gcalc-key danger" data-act="back">⌫</button>
      <button type="button" class="gcalc-key danger" data-act="clear">C</button>

      <!-- Row 2 -->
      <button type="button" class="gcalc-key fn" data-fn="asin(">sin⁻¹</button>
      <button type="button" class="gcalc-key fn" data-fn="acos(">cos⁻¹</button>
      <button type="button" class="gcalc-key fn" data-fn="atan(">tan⁻¹</button>
      <button type="button" class="gcalc-key num" data-val="7">7</button>
      <button type="button" class="gcalc-key num" data-val="8">8</button>
      <button type="button" class="gcalc-key num" data-val="9">9</button>
      <button type="button" class="gcalc-key op" data-val="÷">÷</button>

      <!-- Row 3 -->
      <button type="button" class="gcalc-key fn" data-fn="sinh(">sinh</button>
      <button type="button" class="gcalc-key fn" data-fn="cosh(">cosh</button>
      <button type="button" class="gcalc-key fn" data-fn="tanh(">tanh</button>
      <button type="button" class="gcalc-key num" data-val="4">4</button>
      <button type="button" class="gcalc-key num" data-val="5">5</button>
      <button type="button" class="gcalc-key num" data-val="6">6</button>
      <button type="button" class="gcalc-key op" data-val="×">×</button>

      <!-- Row 4 -->
      <button type="button" class="gcalc-key fn" data-fn="ln(">ln</button>
      <button type="button" class="gcalc-key fn" data-fn="log(">log₁₀</button>
      <button type="button" class="gcalc-key fn" data-fn="log2(">log₂</button>
      <button type="button" class="gcalc-key num" data-val="1">1</button>
      <button type="button" class="gcalc-key num" data-val="2">2</button>
      <button type="button" class="gcalc-key num" data-val="3">3</button>
      <button type="button" class="gcalc-key op" data-val="−">−</button>

      <!-- Row 5 -->
      <button type="button" class="gcalc-key fn" data-act="sq">x²</button>
      <button type="button" class="gcalc-key fn" data-act="cube">x³</button>
      <button type="button" class="gcalc-key fn" data-val="^">xʸ</button>
      <button type="button" class="gcalc-key num" data-val="0">0</button>
      <button type="button" class="gcalc-key num" data-val=".">.</button>
      <button type="button" class="gcalc-key fn" data-act="neg">+/−</button>
      <button type="button" class="gcalc-key op" data-val="+">+</button>

      <!-- Row 6 -->
      <button type="button" class="gcalc-key fn" data-fn="sqrt(">√x</button>
      <button type="button" class="gcalc-key fn" data-fn="cbrt(">∛x</button>
      <button type="button" class="gcalc-key fn" data-act="inv">1/x</button>
      <button type="button" class="gcalc-key fn" data-fn="exp(">eˣ</button>
      <button type="button" class="gcalc-key fn" data-val="10^">10ˣ</button>
      <button type="button" class="gcalc-key fn" data-act="fact">n!</button>
      <button type="button" class="gcalc-key eq" data-act="eval">=</button>

      <!-- Row 7 (Constants & Quick) -->
      <button type="button" class="gcalc-key fn" data-val="π">π</button>
      <button type="button" class="gcalc-key fn" data-val="E">e</button>
      <button type="button" class="gcalc-key fn" data-fn="abs(">|x|</button>
      <button type="button" class="gcalc-key fn" data-val="e">EXP</button>
      <button type="button" class="gcalc-key fn" data-val="%">mod</button>
      <button type="button" class="gcalc-key fn gcalc-span2" data-act="ans">Ans</button>
    </div>
  `;

  document.body.appendChild(modal);

  const elExpr = document.getElementById("gcalcExpr");
  const elDisp = document.getElementById("gcalcDisplay");
  const elMemFlag = document.getElementById("gcalcMemFlag");
  const elFillNat = document.getElementById("gcalcFillNat");
  let lastAns = "0";

  function render() {
    elExpr.textContent = state.expr || "\u00A0";
    elDisp.textContent = state.display;
    elMemFlag.textContent = state.hasMemory ? "M" : "";
    const natEl = document.getElementById("natInput");
    const canFill = Boolean(natEl && !natEl.disabled && state.display !== "Error");
    elFillNat.disabled = !canFill;
    elFillNat.classList.toggle("is-ready", canFill);
  }

  function appendToken(tok) {
    if (state.justEvaluated) {
      const isOp = /^[+\-−×÷^%]$/.test(tok);
      state.expr = isOp ? state.display : "";
      state.justEvaluated = false;
    }
    state.expr += tok;
    state.display = state.expr;
    render();
  }

  function applyUnary(wrapperFn) {
    const val = state.justEvaluated ? Number(state.display) : safeEval(state.expr || state.display);
    const out = formatNumber(wrapperFn(val));
    state.expr = out === "Error" ? "" : out;
    state.display = out;
    state.justEvaluated = true;
    if (out !== "Error") lastAns = out;
    render();
  }

  function evaluateNow() {
    if (!state.expr) return;
    const res = safeEval(state.expr);
    const out = formatNumber(res);
    elExpr.textContent = `${state.expr} =`;
    state.display = out;
    state.expr = out === "Error" ? "" : out;
    state.justEvaluated = true;
    if (out !== "Error") lastAns = out;
    elDisp.textContent = state.display;
    const natEl = document.getElementById("natInput");
    elFillNat.disabled = !(natEl && !natEl.disabled && out !== "Error");
  }

  // ==========================================================================
  // EVENTS
  // ==========================================================================
  modal.addEventListener("click", (e) => {
    const mbtn = e.target.closest("[data-mem]");
    if (mbtn) {
      const cur = Number(state.justEvaluated ? state.display : safeEval(state.expr || state.display));
      const cmd = mbtn.dataset.mem;
      if (cmd === "MC") { state.memory = 0; state.hasMemory = false; }
      else if (cmd === "MR") { appendToken(formatNumber(state.memory)); }
      else if (cmd === "MS" && Number.isFinite(cur)) { state.memory = cur; state.hasMemory = true; }
      else if (cmd === "M+" && Number.isFinite(cur)) { state.memory += cur; state.hasMemory = true; }
      else if (cmd === "M-" && Number.isFinite(cur)) { state.memory -= cur; state.hasMemory = true; }
      render();
      return;
    }

    const key = e.target.closest(".gcalc-key");
    if (!key) return;

    if (key.dataset.val) {
      appendToken(key.dataset.val);
    } else if (key.dataset.fn) {
      appendToken(key.dataset.fn);
    } else if (key.dataset.act) {
      const act = key.dataset.act;
      if (act === "clear") {
        state.expr = "";
        state.display = "0";
        state.justEvaluated = false;
        render();
      } else if (act === "back") {
        if (state.justEvaluated) {
          state.expr = "";
          state.display = "0";
          state.justEvaluated = false;
        } else {
          state.expr = state.expr.slice(0, -1);
          state.display = state.expr || "0";
        }
        render();
      } else if (act === "eval") {
        evaluateNow();
      } else if (act === "sq") {
        applyUnary((x) => x * x);
      } else if (act === "cube") {
        applyUnary((x) => x * x * x);
      } else if (act === "inv") {
        applyUnary((x) => 1 / x);
      } else if (act === "fact") {
        applyUnary(factorial);
      } else if (act === "neg") {
        applyUnary((x) => -x);
      } else if (act === "ans") {
        appendToken(lastAns);
      }
    }
  });

  modal.querySelectorAll('input[name="gcalcAngle"]').forEach((r) => {
    r.addEventListener("change", () => { state.angleMode = r.value; });
  });

  elFillNat.addEventListener("click", () => {
    const natEl = document.getElementById("natInput");
    if (!natEl || natEl.disabled || state.display === "Error") return;
    natEl.value = state.display;
    natEl.dispatchEvent(new Event("input", { bubbles: true }));
    natEl.focus();
  });

    // Inject self-contained morph CSS once (never breaks on style.css cache)
  if (!document.getElementById("gcalcMorphStyles")) {
    const st = document.createElement("style");
    st.id = "gcalcMorphStyles";
    st.textContent = `
      .gcalc-morph-svg {
        overflow: visible;
        flex-shrink: 0;
        display: block;
      }
      .gcalc-morph-body {
        transform-box: view-box;
        transform-origin: 12px 12px;
        transform: scale(1);
        opacity: 1;
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease;
      }
      .gcalc-morph-cross {
        transform-box: view-box;
        transform-origin: 12px 12px;
        transform: scale(0) rotate(-45deg);
        opacity: 0;
        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.22s ease;
      }
      .is-open .gcalc-morph-body {
        transform: scale(0.6);
        opacity: 0;
      }
      .is-open .gcalc-morph-cross {
        transform: scale(1) rotate(0deg);
        opacity: 1;
      }
    `;
    document.head.appendChild(st);
  }

  function getCalcMorphSVG(size = 18) {
    return `
      <svg
        width="${size}"
        height="${size}"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="gcalc-morph-svg"
        aria-hidden="true"
      >
        <g class="gcalc-morph-body">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="8" y1="10" x2="8.01" y2="10" />
          <line x1="12" y1="10" x2="12.01" y2="10" />
          <line x1="16" y1="10" x2="16.01" y2="10" />
          <line x1="8" y1="14" x2="8.01" y2="14" />
          <line x1="12" y1="14" x2="12.01" y2="14" />
          <line x1="16" y1="14" x2="16.01" y2="14" />
          <line x1="8" y1="18" x2="8.01" y2="18" />
          <line x1="12" y1="18" x2="12.01" y2="18" />
          <line x1="16" y1="18" x2="16.01" y2="18" />
        </g>
        <g class="gcalc-morph-cross">
          <line x1="6" y1="6" x2="18" y2="18" />
          <line x1="18" y1="6" x2="6" y2="18" />
        </g>
      </svg>
    `;
  }

  function syncCalcButtons() {
    document.querySelectorAll("#btnGateCalc, .gcalc-nat-btn").forEach((btn) => {
      btn.classList.toggle("active", state.open);
      btn.classList.toggle("is-open", state.open);
      btn.setAttribute("aria-pressed", String(state.open));
      btn.setAttribute("aria-label", state.open ? "Close GATE Calculator" : "Open GATE Calculator");
    });
  }

  function setOpen(flag) {
    state.open = Boolean(flag);
    modal.classList.toggle("hidden", !state.open);
    syncCalcButtons();
    if (state.open) render();
  }


  document.getElementById("gcalcClose").addEventListener("click", () => setOpen(false));

  // Mount trigger button next to #btnHelp in the bottom dock
  const helpBtn = document.getElementById("btnHelp");
  if (helpBtn && !document.getElementById("btnGateCalc")) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "btnGateCalc";
    btn.className = "gcalc-dock-btn";
    btn.title = "GATE Scientific Calculator (Alt+C)";
    btn.innerHTML = `${getCalcMorphSVG(17)}<span>Calc</span>`;
    btn.addEventListener("click", () => setOpen(!state.open));
    helpBtn.insertAdjacentElement("afterend", btn);
  }
    // Mount contextual Calculator button directly inside .nat-panel on NAT questions
  function syncNatCalcButton() {
    const natPanel = document.querySelector("#questionCard .nat-panel");
    if (!natPanel || natPanel.querySelector(".gcalc-nat-btn")) return;

    const bar = document.createElement("div");
    bar.className = "gcalc-nat-bar";
    bar.innerHTML = `
      <button type="button" class="gcalc-nat-btn" title="Open GATE Scientific Calculator (Alt+C)">
        ${getCalcMorphSVG(17)}
        <span>Scientific Calculator</span>
        <kbd>Alt+C</kbd>
      </button>
    `;
    bar.querySelector(".gcalc-nat-btn").addEventListener("click", () => setOpen(!state.open));
    natPanel.appendChild(bar);
  }

  const qCard = document.getElementById("questionCard");
  if (qCard) {
    new MutationObserver(syncNatCalcButton).observe(qCard, { childList: true, subtree: true });
    syncNatCalcButton();
  }

  // Draggable header on desktop
  const handle = document.getElementById("gcalcDragHandle");
  let dragging = false, startX = 0, startY = 0, origLeft = 0, origTop = 0;

  handle.addEventListener("mousedown", (e) => {
    if (e.target.closest("button") || window.innerWidth < 768) return;
    dragging = true;
    const rect = modal.getBoundingClientRect();
    startX = e.clientX;
    startY = e.clientY;
    origLeft = rect.left;
    origTop = rect.top;
    modal.style.right = "auto";
    modal.style.bottom = "auto";
    modal.style.left = `${origLeft}px`;
    modal.style.top = `${origTop}px`;
    e.preventDefault();
  });

  document.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    const nx = Math.max(8, Math.min(window.innerWidth - modal.offsetWidth - 8, origLeft + (e.clientX - startX)));
    const ny = Math.max(8, Math.min(window.innerHeight - modal.offsetHeight - 8, origTop + (e.clientY - startY)));
    modal.style.left = `${nx}px`;
    modal.style.top = `${ny}px`;
  });

  document.addEventListener("mouseup", () => { dragging = false; });

  // Keyboard shortcut: Alt+C to toggle, Esc to close
  document.addEventListener("keydown", (e) => {
    if (e.altKey && e.key.toLowerCase() === "c") {
      e.preventDefault();
      setOpen(!state.open);
    } else if (e.key === "Escape" && state.open) {
      setOpen(false);
    }
  });
})();
