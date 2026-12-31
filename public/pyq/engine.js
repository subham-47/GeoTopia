// ============================================================================
// GEO-PYQ STUDIO — CORE INTERACTIVE ENGINE (v5.2 — Fixed Shell + Collapsible Chrome)
// Supports: UPSC GSI · GATE (GG) · IIT JAM (GG) · CSIR-NET (Earth Sciences)
// Storage:  "bySubject" (1 file/subject, e.g. GSI) & "byYear" (1 file/year +
//           virtual Subject filtering via Master Tag List `tags[0]`, e.g. GATE)
// Layout:   Permanent fixed 1200px shell (zero horizontal jump), collapsible
//           1-line filter breadcrumb, 75ch prose cap + right explanation rail
// ============================================================================

(() => {
  const STORAGE_KEY = "geopyq_studio_v1";
  const SESSION_KEY = "geopyq_session_v1";

  const state = {
    examId: "GSI",
    subjectId: "sedimentary",
    year: 2020,
    currentNo: 57,
    currentPosIdx: 0,
    mode: "practice",         // 'practice' | 'test'
    testSubmitted: false,
    jumpMode: "nearest",      // 'nearest' | 'index'
    statusFilter: "all",      // 'all' | 'unattempted' | 'wrong' | 'bookmarked'
    showAllOptNotes: false,   // default: Selected + Correct only; 1-click to show all
    filtersOpen: false,       // collapsible EXAM / YEAR / SUBJECT drawer
    activeTag: null,
    loadedScripts: new Set(),
    attemptedScripts: new Set(),
    progress: {},
  };

  const $ = (id) => document.getElementById(id);
  const els = {
    examFullTitle: $("examFullTitle"),
    examBar: $("examBar"),
    yearBar: $("yearBar"),
    subjectBar: $("subjectBar"),
    questionBar: $("questionBar"),
    qBarLabel: $("qBarLabel"),
    progressFill: $("progressFill"),
    progressText: $("progressText"),
    questionCard: $("questionCard"),
    statusFilter: $("statusFilter"),
    tagBanner: $("tagBanner"),
    activeTagLabel: $("activeTagLabel"),
    activeTagCount: $("activeTagCount"),
    btnClearTag: $("btnClearTag"),
    btnModePractice: $("btnModePractice"),
    btnModeTest: $("btnModeTest"),
    btnJumpMode: $("btnJumpMode"),
    jumpModeLabel: $("jumpModeLabel"),
    statCorrect: $("statCorrect"),
    statWrong: $("statWrong"),
    statScore: $("statScore"),
    btnGear: $("btnGear"),
    gearMenu: $("gearMenu"),
    btnExport: $("btnExport"),
    importInput: $("importInput"),
    btnReset: $("btnReset"),
    btnPrev: $("btnPrev"),
    btnNext: $("btnNext"),
    btnReveal: $("btnReveal"),
    btnSubmitTest: $("btnSubmitTest"),
    btnHelp: $("btnHelp"),
    helpModal: $("helpModal"),
    btnHelpClose: $("btnHelpClose"),
    toast: $("toast"),
    lightbox: $("lightbox"),
    lightboxImg: $("lightboxImg"),
    lightboxCaption: $("lightboxCaption"),
    btnLightboxInvert: $("btnLightboxInvert"),
    btnLightboxClose: $("btnLightboxClose"),
  };

  let filterCardEl = null;
  let filterSummaryBar = null;

  // ==========================================================================
  // CHROME INIT: COLLAPSIBLE FILTER BREADCRUMB + BOTTOM DOCK ALIGNMENT
  // ==========================================================================
  function setupLayoutChrome() {
    // 1. Align bottom dock inner container to match fixed 1200px .app-shell
    if (els.btnPrev && els.btnNext) {
      let node = els.btnPrev.parentElement;
      while (node && node !== document.body) {
        if (node.contains(els.btnNext)) {
          if (node.tagName !== "FOOTER" && getComputedStyle(node).maxWidth !== "none") {
            node.classList.add("pyq-dock-aligned");
          }
          break;
        }
        node = node.parentElement;
      }
    }

    // 2. Wire collapsible EXAM / YEAR / SUBJECT drawer above the QUESTIONS row
    const examRow = els.examBar?.closest(".bar-row");
    const yearRow = els.yearBar?.closest(".bar-row");
    const subjRow = els.subjectBar?.closest(".bar-row");
    if (!examRow || !yearRow || !subjRow) return;

    [examRow, yearRow, subjRow].forEach((r) => r.classList.add("filter-collapsible-row"));
    filterCardEl = examRow.parentElement;

    filterSummaryBar = document.createElement("button");
    filterSummaryBar.type = "button";
    filterSummaryBar.id = "filterBreadcrumbBar";
    filterSummaryBar.className = "filter-breadcrumb-bar";
    filterSummaryBar.setAttribute("aria-expanded", "false");
    filterSummaryBar.addEventListener("click", () => setFiltersOpen(!state.filtersOpen));

    filterCardEl.insertBefore(filterSummaryBar, examRow);
    syncFilterDrawerState();

      // 3. Replace native #statusFilter <select> with themed pill dropdown
    if (els.statusFilter && !document.getElementById("statusDd")) {
      els.statusFilter.classList.add("status-select-hidden");
      const opts = [...els.statusFilter.options].map((o) => ({ value: o.value, label: o.textContent.trim() }));

      const wrap = document.createElement("div");
      wrap.id = "statusDd";
      wrap.className = "status-dd";
      wrap.innerHTML = `
        <button type="button" class="status-dd-btn" aria-haspopup="listbox" aria-expanded="false">
          <span class="status-dd-label">${escapeHtml(opts[0]?.label || "All")}</span>
          <span class="status-dd-caret" aria-hidden="true">▾</span>
        </button>
        <div class="status-dd-menu hidden" role="listbox">
          ${opts.map((o) => `
            <button type="button" class="status-dd-item ${o.value === state.statusFilter ? "active" : ""}" data-status="${escapeHtml(o.value)}" role="option">
              <span>${escapeHtml(o.label)}</span>
              <span class="status-dd-check">${o.value === state.statusFilter ? "✓" : ""}</span>
            </button>
          `).join("")}
        </div>
      `;
      els.statusFilter.insertAdjacentElement("afterend", wrap);

      const btn = wrap.querySelector(".status-dd-btn");
      const lbl = wrap.querySelector(".status-dd-label");
      const menu = wrap.querySelector(".status-dd-menu");

      const closeMenu = () => {
        wrap.classList.remove("open");
        menu.classList.add("hidden");
        btn.setAttribute("aria-expanded", "false");
      };

      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = wrap.classList.toggle("open");
        menu.classList.toggle("hidden", !isOpen);
        btn.setAttribute("aria-expanded", String(isOpen));
      });

      menu.addEventListener("click", (e) => {
        const item = e.target.closest("[data-status]");
        if (!item) return;
        const val = item.dataset.status;
        state.statusFilter = val;
        els.statusFilter.value = val;
        lbl.textContent = item.querySelector("span").textContent;
        menu.querySelectorAll(".status-dd-item").forEach((el) => {
          const on = el.dataset.status === val;
          el.classList.toggle("active", on);
          el.querySelector(".status-dd-check").textContent = on ? "✓" : "";
        });
        closeMenu();
        renderAll();
      });

      document.addEventListener("click", (e) => { if (!wrap.contains(e.target)) closeMenu(); });
      document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
    }

  }

  function setFiltersOpen(open) {
    state.filtersOpen = Boolean(open);
    syncFilterDrawerState();
    renderFilterBreadcrumb();
  }

  function syncFilterDrawerState() {
    if (!filterCardEl) return;
    filterCardEl.classList.toggle("filters-collapsed", !state.filtersOpen);
    filterCardEl.classList.toggle("filters-expanded", state.filtersOpen);
    if (filterSummaryBar) {
      filterSummaryBar.setAttribute("aria-expanded", String(state.filtersOpen));
    }
  }

  function renderFilterBreadcrumb() {
    if (!filterSummaryBar) return;
    const exam = getExam();
    const subj = getSubject();
    const count = getFilteredQuestions().length;
    const yearPart = state.activeTag ? "All Years" : String(state.year);
    const subjPart = state.activeTag ? `#${state.activeTag}` : (subj ? subj.label : "");
    const actionLabel = state.filtersOpen ? "Done ▲" : "Change ▾";

    filterSummaryBar.innerHTML = `
      <span class="fb-trail">
        <span class="fb-chip fb-exam">${escapeHtml(exam.label)}</span>
        <span class="fb-sep" aria-hidden="true">›</span>
        <span class="fb-chip fb-year">${escapeHtml(yearPart)}</span>
        <span class="fb-sep" aria-hidden="true">›</span>
        <span class="fb-chip fb-subj">${escapeHtml(subjPart)}</span>
        <span class="fb-count">${count} Q${count === 1 ? "" : "s"}</span>
      </span>
      <span class="fb-toggle">${actionLabel}</span>
    `;
  }

  // ==========================================================================
  // PERSISTENCE & STORAGE-MODE HELPERS (bySubject vs byYear)
  // ==========================================================================
  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") state.progress = parsed;
      }
    } catch (e) { console.warn("Could not read localStorage:", e); }
  }

  function saveProgress() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress)); }
    catch (e) { console.warn("Could not save localStorage:", e); }
  }

  function loadSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") return;

      const exam = window.PYQ_REGISTRY.exams.find((e) => e.id === saved.examId);
      if (!exam || !isExamReady(exam)) return;
      state.examId = exam.id;

      const subj = exam.subjects.find((s) => s.id === saved.subjectId);
      if (subj && (isByYearExam(exam) || subj.ready)) {
        state.subjectId = subj.id;
      } else {
        state.subjectId = (isByYearExam(exam)
          ? (exam.subjects.find((s) => s.id === "all") || exam.subjects[0])
          : (exam.subjects.find((s) => s.ready) || exam.subjects[0])).id;
      }

      const yr = Number(saved.year);
      if (exam.years.includes(yr) && isYearReady(exam, yr)) {
        state.year = yr;
      } else {
        state.year = getDefaultYearForExam(exam);
      }

      if (Number.isFinite(Number(saved.currentNo)) && Number(saved.currentNo) > 0) {
        state.currentNo = Number(saved.currentNo);
      }
      if (saved.jumpMode === "nearest" || saved.jumpMode === "index") {
        state.jumpMode = saved.jumpMode;
      }
    } catch (e) { console.warn("Could not read session:", e); }
  }

  function saveSession() {
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify({
        examId: state.examId,
        subjectId: state.subjectId,
        year: state.year,
        currentNo: state.currentNo,
        jumpMode: state.jumpMode,
      }));
    } catch (e) { console.warn("Could not save session:", e); }
  }

  function getExam(examId = state.examId) {
    return window.PYQ_REGISTRY.exams.find((e) => e.id === examId) || window.PYQ_REGISTRY.exams[0];
  }

  function isByYearExam(exam = getExam()) {
    return exam?.storage === "byYear";
  }

  function isYearReady(exam, yr) {
    if (!isByYearExam(exam)) return true;
    return Array.isArray(exam.readyYears) && exam.readyYears.includes(Number(yr));
  }

  function isExamReady(exam) {
    if (isByYearExam(exam)) {
      return Array.isArray(exam.readyYears) && exam.readyYears.length > 0;
    }
    return (exam.subjects || []).some((s) => s.ready);
  }

  function getYearFile(exam, yr) {
    if (exam.yearFiles && exam.yearFiles[yr]) return exam.yearFiles[yr];
    if (exam.yearFilePattern) return exam.yearFilePattern.replace("{year}", String(yr));
    return `data/${exam.id.toLowerCase()}/${yr}.js`;
  }

  function getDefaultYearForExam(exam) {
    if (isByYearExam(exam) && Array.isArray(exam.readyYears) && exam.readyYears.length) {
      return [...exam.readyYears].sort((a, b) => b - a)[0];
    }
    return exam.years[0];
  }

  function getOrderedYears(exam) {
    return [...(exam.years || [])].sort((a, b) => b - a);
  }

  function getSubject() {
    const exam = getExam();
    return exam.subjects.find((s) => s.id === state.subjectId) || exam.subjects[0];
  }

  function getYearQuestions(examId, yr) {
    return window.PYQ_DB.get(examId, String(yr)) || [];
  }

  function matchesVirtualSubject(q, subj) {
    if (!subj || subj.id === "all" || !subj.tag) return true;
    const target = String(subj.tag).trim().toLowerCase();
    const primary = String((Array.isArray(q.tags) ? q.tags[0] : "") || q.topic || "").trim().toLowerCase();
    if (primary === target) return true;
    if (subj.section && String(q.section || "").trim().toLowerCase() === String(subj.section).trim().toLowerCase()) {
      return true;
    }
    return false;
  }

  function getSubjectQuestions() {
    const exam = getExam();
    if (isByYearExam(exam)) {
      const yearQs = getYearQuestions(state.examId, state.year);
      const subj = getSubject();
      return yearQs.filter((q) => matchesVirtualSubject(q, subj));
    }
    return window.PYQ_DB.get(state.examId, state.subjectId) || [];
  }

  function getQuestionType(q) {
    return String(q?.type || "mcq").toLowerCase();
  }

  function getQuestionStatus(q) {
    return String(q?.status || "active").toLowerCase(); // 'active' | 'mta' | 'dropped'
  }

  function hasAnswerValue(q, ans) {
    if (ans === undefined || ans === null) return false;
    const type = getQuestionType(q);
    if (type === "nat") return String(ans).trim() !== "";
    if (type === "msq") return Array.isArray(ans) && ans.length > 0;
    if (type === "match" && !q.options) {
      return typeof ans === "object" && Object.values(ans).some((v) => String(v || "").trim() !== "");
    }
    return String(ans).trim() !== "";
  }

  function getAllQuestionTags(q) {
    const primary = Array.isArray(q.tags) ? q.tags : [];
    const secondary = Array.isArray(q.alsoTags) ? q.alsoTags.flat() : [];
    return [...primary, ...secondary];
  }

  function getFilteredQuestions() {
    if (state.activeTag) {
      return window.PYQ_DB.getAllLoaded()
        .filter((q) => q.exam === state.examId && getAllQuestionTags(q).includes(state.activeTag))
        .sort((a, b) => a.year - b.year || a.no - b.no);
    }
    const exam = getExam();
    const all = isByYearExam(exam)
      ? getSubjectQuestions()
      : getSubjectQuestions().filter((q) => q.year === state.year);

    const filtered = all.filter((q) => {
      const p = state.progress[q.uid];
      const answered = hasAnswerValue(q, p?.answer);
      if (state.statusFilter === "unattempted") return !answered;
      if (state.statusFilter === "wrong") return Boolean(p && p.revealed && p.isCorrect === false);
      if (state.statusFilter === "bookmarked") return Boolean(p && p.bookmarked);
      return true;
    });
    return filtered.sort((a, b) => a.no - b.no);
  }

  function getCurrentQuestion() {
    const list = getFilteredQuestions();
    if (!list.length) return null;
    if (state.activeTag) {
      return list[Math.min(state.currentPosIdx, list.length - 1)] || list[0];
    }
    let found = list.find((q) => q.no === state.currentNo);
    if (!found) {
      found = list[0];
      state.currentNo = found.no;
    }
    state.currentPosIdx = list.indexOf(found);
    return found;
  }

  // ==========================================================================
  // FORMATTING, SANITIZATION & MEDIA NORMALIZATION
  // ==========================================================================
  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2600);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(str) {
    return escapeHtml(str)
      .replace(/&lt;(\/?)(sub|sup|b|i|em|strong|code|u|s)&gt;/gi, "<$1$2>")
      .replace(/&lt;br\s*\/?&gt;/gi, "<br>")
      .replace(/\r?\n/g, "<br>")
      .replace(/(\[(?:Use|Given|Assume|Take|Note|Hint)(?:\s*:|\s+)[^\]]+\])/gi, '<span class="q-ref-note">$1</span>')
      .replace(/\\,\^/g, "\\,{}^");
  }

  function normalizeMediaItem(item, defaultAlt = "Question diagram") {
    if (!item) return null;
    if (typeof item === "string") return { src: item, alt: defaultAlt, caption: "" };
    if (typeof item === "object" && (item.src || item.img)) {
      return {
        src: item.src || item.img,
        alt: item.alt || item.caption || defaultAlt,
        caption: item.caption || "",
      };
    }
    return null;
  }

  function getMediaList(sourceObj, defaultAlt = "Question diagram") {
    if (!sourceObj) return [];
    const list = [];
    if (Array.isArray(sourceObj.media)) {
      sourceObj.media.forEach((m) => { const n = normalizeMediaItem(m, defaultAlt); if (n) list.push(n); });
    } else if (sourceObj.media) {
      const n = normalizeMediaItem(sourceObj.media, defaultAlt);
      if (n) list.push(n);
    }
    if (Array.isArray(sourceObj.imgs)) {
      sourceObj.imgs.forEach((m) => { const n = normalizeMediaItem(m, defaultAlt); if (n) list.push(n); });
    }
    if (sourceObj.img) {
      const n = normalizeMediaItem(
        { src: sourceObj.img, alt: sourceObj.imgAlt || defaultAlt, caption: sourceObj.imgCaption || "" },
        defaultAlt
      );
      if (n) list.push(n);
    }
    return list;
  }

  function normalizeOption(val) {
    if (val && typeof val === "object") {
      return {
        img: val.img || val.src || "",
        text: val.text ?? val.label ?? "",
        alt: val.alt || "Option diagram",
      };
    }
    return { img: "", text: String(val ?? ""), alt: "" };
  }

  function getShortSubjectLabel(examId, subjectId, q = null) {
    const exam = window.PYQ_REGISTRY.exams.find((e) => e.id === examId);
    if (exam && isByYearExam(exam)) {
      const raw = (q && Array.isArray(q.tags) && q.tags[0]) || (q && q.section) || "";
      return raw ? raw.replace(/\s+(Geology|Petrology)$/i, "") : "";
    }
    const subj = exam?.subjects.find((s) => s.id === subjectId);
    if (!subj) return subjectId;
    return subj.label.replace(/\s+(Geology|Petrology)$/i, "");
  }

  // ==========================================================================
  // DYNAMIC SCRIPT LOADER (Supports both bySubject and byYear)
  // ==========================================================================
  function loadScriptFile(filePath, checkFn) {
    return new Promise((resolve) => {
      if (checkFn()) return resolve(true);
      if (state.loadedScripts.has(filePath) || state.attemptedScripts.has(filePath)) {
        return resolve(Boolean(checkFn()));
      }
      state.attemptedScripts.add(filePath);
      const script = document.createElement("script");
      script.src = filePath;
      script.onload = () => { state.loadedScripts.add(filePath); resolve(Boolean(checkFn())); };
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  function ensureYearLoaded(examId, yr) {
    const exam = getExam(examId);
    if (!exam || !isByYearExam(exam) || !isYearReady(exam, yr)) return Promise.resolve(false);
    const file = getYearFile(exam, yr);
    return loadScriptFile(file, () => Boolean(window.PYQ_DB.get(examId, String(yr))));
  }

  function ensureSubjectLoaded(examId, subjectId) {
    const exam = getExam(examId);
    if (!exam) return Promise.resolve(false);
    if (isByYearExam(exam)) {
      return ensureYearLoaded(examId, state.year);
    }
    if (window.PYQ_DB.get(examId, subjectId)) return Promise.resolve(true);
    const subj = exam.subjects.find((s) => s.id === subjectId);
    if (!subj || !subj.ready) return Promise.resolve(false);
    return loadScriptFile(subj.file, () => Boolean(window.PYQ_DB.get(examId, subjectId)));
  }

  async function ensureAllExamSubjectsLoaded(examId) {
    const exam = getExam(examId);
    if (!exam) return;
    if (isByYearExam(exam)) {
      const pendingYears = (exam.readyYears || []).filter(
        (yr) => !window.PYQ_DB.get(examId, String(yr)) && !state.attemptedScripts.has(getYearFile(exam, yr))
      );
      if (!pendingYears.length) return;
      showToast(`Scanning all ${exam.label} years…`);
      await Promise.all(pendingYears.map((yr) => ensureYearLoaded(examId, yr)));
      return;
    }
    const pending = exam.subjects.filter(
      (s) => s.ready && !window.PYQ_DB.get(examId, s.id) && !state.attemptedScripts.has(s.file)
    );
    if (!pending.length) return;
    showToast(`Scanning all ${exam.label} subjects…`);
    await Promise.all(pending.map((s) => ensureSubjectLoaded(examId, s.id)));
  }

  function updateTagBanner(hits) {
    const span = els.tagBanner.querySelector("span");
    if (!span) return;
    const subjNames = [...new Set(hits.map((q) => getShortSubjectLabel(q.exam, q.subject, q)).filter(Boolean))];
    const subjText = subjNames.length ? ` (${subjNames.join(", ")})` : "";
    span.innerHTML = `Concept Drill: <strong>#${escapeHtml(state.activeTag)}</strong> · ${hits.length} question${hits.length === 1 ? "" : "s"}${escapeHtml(subjText)}`;
  }

  async function switchYear(newYear) {
    if (state.activeTag) {
      state.activeTag = null;
      els.tagBanner.classList.add("hidden");
    }
    const prevYear = state.year;
    const prevNo = state.currentNo;
    const prevIdx = state.currentPosIdx;

    state.year = Number(newYear);
    const exam = getExam();
    if (isByYearExam(exam) && isYearReady(exam, state.year)) {
      await ensureYearLoaded(state.examId, state.year);
    }

    const nextList = isByYearExam(exam)
      ? getSubjectQuestions().sort((a, b) => a.no - b.no)
      : getSubjectQuestions().filter((q) => q.year === state.year).sort((a, b) => a.no - b.no);

    if (nextList.length > 0) {
      if (state.jumpMode === "index") {
        const target = nextList[Math.min(prevIdx, nextList.length - 1)];
        state.currentNo = target.no;
        if (target.no !== prevNo) showToast(`Slot #${prevIdx + 1} in ${state.year} → Q#${target.no}`);
      } else {
        const exact = nextList.find((q) => q.no === prevNo);
        if (exact) {
          state.currentNo = exact.no;
        } else {
          const sortedByDist = [...nextList].sort((a, b) => {
            const da = Math.abs(a.no - prevNo), db = Math.abs(b.no - prevNo);
            return da !== db ? da - db : b.no - a.no;
          });
          state.currentNo = sortedByDist[0].no;
          if (prevYear !== state.year) showToast(`#${prevNo} not in ${state.year} → jumped to nearest #${state.currentNo}`);
        }
      }
    }
    renderAll();
  }

  // ==========================================================================
  // UNIVERSAL EVALUATION & MULTI-EXAM SCORING
  // ==========================================================================
  function parseNatInput(raw) {
    const cleaned = String(raw ?? "")
      .trim()
      .replace(/,/g, "")
      .replace(/\u2212/g, "-");
    if (cleaned === "" || !/^[-+]?(\d+(\.\d*)?|\.\d+)([eE][-+]?\d+)?$/.test(cleaned)) {
      return NaN;
    }
    return Number(cleaned);
  }

  function getNatRanges(q) {
    if (Array.isArray(q.answerRanges) && q.answerRanges.length) {
      return q.answerRanges
        .map((r) => (Array.isArray(r) ? [Number(r[0]), Number(r[1])] : [Number(r), Number(r)]))
        .filter(([lo, hi]) => Number.isFinite(lo) && Number.isFinite(hi))
        .map(([lo, hi]) => (lo <= hi ? [lo, hi] : [hi, lo]));
    }
    if (Array.isArray(q.ans)) {
      if (q.ans.length && Array.isArray(q.ans[0])) {
        return q.ans
          .map((r) => [Number(r[0]), Number(r[1])])
          .filter(([lo, hi]) => Number.isFinite(lo) && Number.isFinite(hi))
          .map(([lo, hi]) => (lo <= hi ? [lo, hi] : [hi, lo]));
      }
      if (q.ans.length >= 2) {
        const lo = Number(q.ans[0]), hi = Number(q.ans[1]);
        if (Number.isFinite(lo) && Number.isFinite(hi)) return [lo <= hi ? [lo, hi] : [hi, lo]];
      }
    }
    const single = Number(q.ans);
    return Number.isFinite(single) ? [[single, single]] : [];
  }

  function formatNatAnswer(q) {
    if (q.displayAns) return String(q.displayAns);
    const ranges = getNatRanges(q);
    if (!ranges.length) return String(q.ans ?? "—");
    const core = ranges
      .map(([lo, hi]) => (Math.abs(lo - hi) < 1e-12 ? `${lo}` : `${lo} to ${hi}`))
      .join(" or ");
    return q.unit ? `${core} ${q.unit}` : core;
  }

  function getCorrectOptionKeys(q) {
    if (Array.isArray(q.ans)) return q.ans.map((k) => String(k).toLowerCase());
    if (q.ans !== undefined && q.ans !== null) return [String(q.ans).toLowerCase()];
    return [];
  }

  function evaluateAnswer(q, userAns) {
    const status = getQuestionStatus(q);
    if (status === "mta") return true;
    if (status === "dropped") return null;

    if (!hasAnswerValue(q, userAns)) return false;
    const type = getQuestionType(q);

    if (type === "match" && !q.options) {
      return Object.keys(q.ans || {}).every(
        (k) => String(userAns[k] || "").trim().toLowerCase() === String(q.ans[k]).trim().toLowerCase()
      );
    }

    if (type === "msq") {
      const userSet = [...new Set((Array.isArray(userAns) ? userAns : []).map((k) => String(k).toLowerCase()))].sort();
      const ansSet = [...new Set(getCorrectOptionKeys(q))].sort();
      return ansSet.length > 0 && userSet.length === ansSet.length && userSet.every((v, i) => v === ansSet[i]);
    }

    if (type === "nat") {
      const num = parseNatInput(userAns);
      if (Number.isNaN(num)) return false;
      const ranges = getNatRanges(q);
      return ranges.some(([lo, hi]) => {
        const eps = Math.abs(lo - hi) < 1e-12 ? 1e-6 : 1e-9;
        return num >= lo - eps && num <= hi + eps;
      });
    }

    const accepted = getCorrectOptionKeys(q);
    return accepted.includes(String(userAns).toLowerCase());
  }

  function getQuestionScoring(exam, q) {
    const type = getQuestionType(q);
    const secRule = q.section && exam.sectionScoring && exam.sectionScoring[q.section];
    const typeRule = (exam.scoring && (exam.scoring[type] || exam.scoring.mcq)) || { pos: 2, neg: -0.6667 };
    const base = secRule || typeRule;

    const pos = typeof q.marks === "number" ? q.marks : base.pos;
    let neg;
    if (typeof q.neg === "number") {
      neg = q.neg;
    } else if (type === "msq" || type === "nat") {
      neg = 0;
    } else if (typeof base.negRatio === "number") {
      neg = -(pos * Math.abs(base.negRatio));
    } else if (typeof q.marks === "number" && base.pos > 0) {
      neg = (base.neg / base.pos) * pos;
    } else {
      neg = base.neg;
    }
    return { pos, neg };
  }

  function isQuestionRevealed(q) {
    const p = state.progress[q.uid];
    if (state.mode === "test") return state.testSubmitted;
    return Boolean(p && p.revealed);
  }

  // ==========================================================================
  // NAVIGATION BARS & SCORE STATS
  // ==========================================================================
  function renderBars() {
    const exam = getExam();
    const byYear = isByYearExam(exam);

    // 1. EXAM BAR
    els.examBar.innerHTML = window.PYQ_REGISTRY.exams
      .map((ex) => {
        const ready = isExamReady(ex);
        const badge = !ready ? ` <span class="pill-soon">Soon</span>` : "";
        return `<button class="pill ${ex.id === state.examId ? "active" : ""} ${!ready ? "muted-soon" : ""}" data-exam="${ex.id}">
          ${escapeHtml(ex.label)}${badge}
        </button>`;
      }).join("");

    // 2. YEAR BAR
    if (byYear) {
      els.yearBar.innerHTML = getOrderedYears(exam)
        .map((yr) => {
          const ready = isYearReady(exam, yr);
          const loadedQs = getYearQuestions(state.examId, yr);
          const badge = loadedQs.length > 0
            ? ` <span class="pill-badge">${loadedQs.length}</span>`
            : ready
              ? ` <span class="pill-badge">✓</span>`
              : "";
          return `<button class="pill ${!state.activeTag && yr === state.year ? "active" : ""} ${!ready ? "muted-soon" : ""}" data-year="${yr}">
            ${yr}${badge}
          </button>`;
        }).join("");
    } else {
      const subjQs = getSubjectQuestions();
      els.yearBar.innerHTML = getOrderedYears(exam)
        .map((yr) => {
          const count = subjQs.filter((q) => q.year === yr).length;
          return `<button class="pill ${!state.activeTag && yr === state.year ? "active" : ""} ${count === 0 ? "muted-soon" : ""}" data-year="${yr}">
            ${yr}${count > 0 ? ` <span class="pill-badge">${count}</span>` : ""}
          </button>`;
        }).join("");
    }

    // 3. SUBJECT BAR (Virtual Master-Tag Filter for byYear; File-Backed for bySubject)
    if (byYear) {
      const yearReady = isYearReady(exam, state.year);
      const yearQs = getYearQuestions(state.examId, state.year);
      els.subjectBar.innerHTML = exam.subjects
        .map((s) => {
          const active = s.id === state.subjectId;
          const count = yearQs.filter((q) => matchesVirtualSubject(q, s)).length;
          const badge = count > 0 ? ` <span class="pill-badge">${count}</span>` : "";
          const muted = !yearReady || (yearQs.length > 0 && count === 0);
          return `<button class="pill ${active ? "active" : ""} ${muted ? "muted-soon" : ""}" data-subject="${s.id}">
            ${escapeHtml(s.label)}${badge}
          </button>`;
        }).join("");
    } else {
      els.subjectBar.innerHTML = exam.subjects
        .map((s) => {
          const active = s.id === state.subjectId;
          const badge = s.ready ? `<span class="pill-badge">✓</span>` : `<span class="pill-soon">Soon</span>`;
          return `<button class="pill ${active ? "active" : ""} ${!s.ready ? "muted-soon" : ""}" data-subject="${s.id}">
            ${escapeHtml(s.label)} ${badge}
          </button>`;
        }).join("");
    }

    const inTagDrill = Boolean(state.activeTag);
    els.yearBar.closest(".bar-row")?.classList.toggle("dimmed", inTagDrill);
    els.subjectBar.closest(".bar-row")?.classList.toggle("dimmed", inTagDrill);

    // 4. QUESTION BAR + PROGRESS BAR
    const list = getFilteredQuestions();
    const cur = getCurrentQuestion();
    const qRow = els.questionBar.closest(".bar-row");
    const progRow = els.progressText.closest(".progress-strip");
    els.qBarLabel.textContent = state.activeTag ? "TAG" : "Questions";
    qRow?.classList.toggle("tag-active-row", inTagDrill);
    progRow?.classList.toggle("tag-active-row", inTagDrill);

    if (!list.length) {
      els.questionBar.innerHTML = `<span style="font-size:12px;color:var(--text-dim);padding:4px 6px;">No questions match current filter</span>`;
      els.progressFill.style.width = "0%";
      els.progressText.textContent = "0 of 0";
    } else {
      const curIdx = cur ? list.findIndex((item) => item.uid === cur.uid) : 0;
      const pct = Math.round(((curIdx + 1) / list.length) * 100);
      els.progressFill.style.width = `${pct}%`;
      els.progressText.textContent = `${curIdx + 1} of ${list.length}`;

      els.questionBar.innerHTML = list
        .map((q, idx) => {
          const p = state.progress[q.uid];
          const status = getQuestionStatus(q);
          const answered = hasAnswerValue(q, p?.answer);
          const revealed = isQuestionRevealed(q);
          let st = "";
          if (revealed && (status === "mta" || status === "dropped")) {
            st = "st-mta";
          } else if (answered) {
            st = revealed ? (p.isCorrect ? "st-correct" : "st-wrong") : "st-pending";
          }
          const isCur = cur && cur.uid === q.uid;
          const bm = p && p.bookmarked ? "bookmarked" : "";
          const label = state.activeTag ? `${String(q.year).slice(-2)}#${q.no}` : `#${q.no}`;
          const tagCls = state.activeTag ? "tag-pill" : "";
          return `<button class="pill q-pill ${tagCls} ${st} ${bm} ${isCur ? "active" : ""}" data-qno="${q.no}" data-qidx="${idx}">${label}</button>`;
        }).join("");

      const activePill = els.questionBar.querySelector(".q-pill.active");
      if (activePill) activePill.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    }

    renderFilterBreadcrumb();
  }

  function renderStats() {
    const exam = getExam();
    const qs = getSubjectQuestions();
    let ok = 0, bad = 0, pts = 0;

    qs.forEach((q) => {
      const p = state.progress[q.uid];
      const status = getQuestionStatus(q);
      const revealed = isQuestionRevealed(q);

      if (status === "dropped") return;
      if (status === "mta") {
        if (!revealed) return;
        const rule = getQuestionScoring(exam, q);
        ok++;
        pts += rule.pos;
        return;
      }

      if (!hasAnswerValue(q, p?.answer)) return;
      if (!revealed) return;
      const rule = getQuestionScoring(exam, q);
      if (p.isCorrect) { ok++; pts += rule.pos; }
      else { bad++; pts += rule.neg; }
    });

    els.statCorrect.textContent = `${ok}✓`;
    els.statWrong.textContent = `${bad}✕`;
    els.statScore.textContent = `${pts.toFixed(2)} pts`;
  }

  // ==========================================================================
  // MEDIA, TABLES & PASSAGE RENDERERS
  // ==========================================================================
  function openLightbox(src, caption = "Diagram", inverted = false) {
    if (!src) return;
    els.lightboxImg.src = src;
    els.lightboxImg.className = inverted ? "inverted" : "";
    els.lightboxCaption.textContent = caption;
    els.lightbox.classList.remove("hidden");
  }

  function renderMediaGroupHTML(mediaList, boxId = "mediaBox") {
    if (!mediaList.length) return "";
    const multiCls = mediaList.length > 1 ? "media-multi-grid" : "";
    return `
      <div class="media-box ${multiCls}" id="${boxId}">
        ${mediaList.map((m, idx) => `
          <figure class="media-figure">
            <div class="media-img-wrap" data-media-src="${escapeHtml(m.src)}">
              <img
                src="${escapeHtml(m.src)}"
                alt="${escapeHtml(m.alt)}"
                class="media-img zoomable-media-img"
                fetchpriority="high"
                decoding="async"
                data-caption="${escapeHtml(m.caption || (mediaList.length > 1 ? `Figure ${idx + 1}` : "Diagram"))}"
              />
              <span class="media-zoom-badge" aria-hidden="true">⤢ Zoom</span>
            </div>
            ${m.caption ? `<figcaption class="media-caption">${formatRichText(m.caption)}</figcaption>` : ""}
          </figure>
        `).join("")}
      </div>
    `;
  }

  function renderTableHTML(tbl) {
    if (!tbl || !Array.isArray(tbl.rows)) return "";
    const headers = Array.isArray(tbl.headers) ? tbl.headers : [];
    return `
      <div class="q-table-wrap">
        <table class="q-data-table">
          ${tbl.caption ? `<caption>${formatRichText(tbl.caption)}</caption>` : ""}
          ${headers.length ? `<thead><tr>${headers.map((h) => `<th>${formatRichText(h)}</th>`).join("")}</tr></thead>` : ""}
          <tbody>
            ${tbl.rows.map((row) =>
              `<tr>${(Array.isArray(row) ? row : []).map((cell) => `<td>${formatRichText(cell)}</td>`).join("")}</tr>`
            ).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderPassageHTML(q) {
    if (!q.passage) return "";
    const p = typeof q.passage === "string" ? { text: q.passage } : q.passage;
    const pMedia = getMediaList(p, "Shared passage diagram");
    const title = p.title || (q.groupId ? "Common Data / Linked Context" : "Passage");
    return `
      <details class="passage-box" open>
        <summary class="passage-header">
          <span>${escapeHtml(title)}</span>
          <span class="passage-caret" aria-hidden="true">▾</span>
        </summary>
        <div class="passage-body">
          ${p.text ? `<div class="passage-text">${formatRichText(p.text)}</div>` : ""}
          ${renderTableHTML(p.table)}
          ${renderMediaGroupHTML(pMedia, "passageMediaBox")}
        </div>
      </details>
    `;
  }

  const _prefetchedMedia = new Set();

  function preloadNeighborMedia() {
    const list = getFilteredQuestions();
    const cur = getCurrentQuestion();
    if (!list.length || !cur) return;
    const idx = list.findIndex((item) => item.uid === cur.uid);
    if (idx < 0) return;

    [list[idx + 1], list[idx + 2], list[idx - 1]].forEach((q) => {
      if (!q) return;
      getMediaList(q).forEach((m) => {
        if (!m || !m.src || _prefetchedMedia.has(m.src)) return;
        _prefetchedMedia.add(m.src);
        const img = new Image();
        img.decoding = "async";
        img.src = m.src;
      });
      if (q.options && typeof q.options === "object") {
        Object.values(q.options).forEach((opt) => {
          const src = opt && typeof opt === "object" ? opt.img : null;
          if (!src || _prefetchedMedia.has(src)) return;
          _prefetchedMedia.add(src);
          const img = new Image();
          img.decoding = "async";
          img.src = src;
        });
      }
    });
  }

  function attachAllMediaHandlers() {
    if ("requestIdleCallback" in window) {
      requestIdleCallback(preloadNeighborMedia, { timeout: 600 });
    } else {
      setTimeout(preloadNeighborMedia, 200);
    }
    els.questionCard.querySelectorAll(".zoomable-media-img").forEach((img) => {
      const wrap = img.closest(".media-img-wrap");
      const srcPath = wrap?.dataset.mediaSrc || img.getAttribute("src") || "";

      const showPlaceholder = () => {
        const tr = els.questionCard.querySelector(".match-transcript");
        if (tr) tr.open = true;
        if (!wrap) return;
        wrap.innerHTML = `
          <div class="media-placeholder">
            <div class="media-placeholder-icon">🖼</div>
            <div class="media-placeholder-title">Diagram Image Holder</div>
            <div class="media-placeholder-path">${escapeHtml(srcPath)}</div>
            <div class="media-placeholder-hint">
              Crop the diagram from the PYQ PDF and save it at the exact path above inside your repo. Refresh the page and it will appear here automatically.
            </div>
          </div>
        `;
      };

      img.addEventListener("error", showPlaceholder);
      if (img.complete && img.naturalWidth === 0) showPlaceholder();

      img.addEventListener("click", () => {
        if (img.naturalWidth === 0) return;
        openLightbox(img.src, img.dataset.caption || "Diagram", img.classList.contains("inverted"));
      });
    });

    els.questionCard.querySelectorAll(".opt-img").forEach((img) => {
      const wrap = img.closest(".opt-img-wrap");
      const srcPath = wrap?.dataset.mediaSrc || img.getAttribute("src") || "";

      const showOptPlaceholder = () => {
        if (!wrap) return;
        wrap.innerHTML = `
          <div class="opt-img-placeholder">
            <span class="opt-img-ph-icon">🖼</span>
            <span class="opt-img-ph-path">${escapeHtml(srcPath)}</span>
          </div>
        `;
      };

      img.addEventListener("error", showOptPlaceholder);
      if (img.complete && img.naturalWidth === 0) showOptPlaceholder();
    });
  }

  // ==========================================================================
  // QUESTION CARD RENDERER
  // ==========================================================================
  function clearCardLayoutClasses() {
    els.questionCard.classList.remove("has-media-split", "layout-text-rail", "layout-nat-split", "layout-full");
  }

  function renderQuestion() {
    const subj = getSubject();
    const exam = getExam();
    const byYear = isByYearExam(exam);

    if (byYear && !state.activeTag && !isYearReady(exam, state.year)) {
      clearCardLayoutClasses();
      const readyText = (exam.readyYears || []).length
        ? `Available year${exam.readyYears.length > 1 ? "s" : ""}: <strong>${[...exam.readyYears].sort((a, b) => b - a).join(", ")}</strong>.`
        : "No years activated yet.";
      els.questionCard.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(exam.label)} — ${state.year} (Coming Soon)</h3>
          <p>Drop the year file into the repo and add <code>${state.year}</code> to <code>readyYears</code> in <code>registry.js</code> to activate it instantly. ${readyText}</p>
          <div class="empty-code">Expected file: ${escapeHtml(getYearFile(exam, state.year))}</div>
        </div>
      `;
      updateDockButtons(null);
      return;
    }

    if (!byYear && !subj.ready) {
      clearCardLayoutClasses();
      els.questionCard.classList.toggle("tag-drill-card", Boolean(state.activeTag));
      els.questionCard.innerHTML = `
        <div class="empty-state">
          <h3>${escapeHtml(exam.label)} — ${escapeHtml(subj.label)} (Coming Soon)</h3>
          <p>Drop your modular subject file into the repo and flip <code>ready: true</code> in <code>registry.js</code> to activate it instantly.</p>
          <div class="empty-code">Expected file: ${escapeHtml(subj.file)}</div>
        </div>
      `;
      updateDockButtons(null);
      return;
    }

    const q = getCurrentQuestion();
    if (!q) {
      clearCardLayoutClasses();
      els.questionCard.innerHTML = `
        <div class="empty-state">
          <h3>No questions in this view</h3>
          <p>${byYear
            ? `No questions in <strong>${escapeHtml(exam.label)} ${state.year}</strong> match <strong>${escapeHtml(subj.label)}</strong> or the active status filter. Switch back to <strong>All (Full Paper)</strong> or change the filter.`
            : `Try switching the filter back to <strong>All</strong> or selecting another year in the Year bar.`}</p>
        </div>
      `;
      updateDockButtons(null);
      return;
    }

    const type = getQuestionType(q);
    const status = getQuestionStatus(q);
    const prog = state.progress[q.uid] || {};
    const answered = hasAnswerValue(q, prog.answer);
    const revealed = isQuestionRevealed(q);
    const scoring = getQuestionScoring(exam, q);

    const typeLabel = {
      mcq: "Single Choice",
      statement: "Statement Code",
      assertion: "Statement 1 & 2",
      match: q.options ? "Match (Code)" : "Interactive Match",
      msq: "Multiple Select (MSQ)",
      nat: "Numerical (NAT)",
    }[type] || "MCQ";

    const marksBadgeHTML = (typeof q.marks === "number" || q.section)
      ? `<span class="q-marks-badge">${q.section ? `${escapeHtml(q.section)} · ` : ""}${scoring.pos}M${scoring.neg === 0 ? " · No −ve" : ""}</span>`
      : "";

    const statusBadgeHTML = status === "mta"
      ? `<span class="q-status-badge status-mta">Official Key: Marks to All (MTA)</span>`
      : status === "dropped"
        ? `<span class="q-status-badge status-dropped">Official Key: Question Dropped</span>`
        : "";

    const statusNoticeHTML = (revealed && (status === "mta" || status === "dropped"))
      ? `<div class="official-key-notice">
          <strong>${status === "mta" ? "Marks to All (MTA):" : "Question Dropped:"}</strong>
          ${escapeHtml(q.statusNote || (status === "mta"
            ? "This question was awarded full marks to all candidates in the final official answer key."
            : "This question was dropped in the final official answer key and is excluded from negative marking."))}
        </div>`
      : "";

    // Statements
    let statementsHTML = "";
    if (q.statements && q.statements.length) {
      statementsHTML = `<div class="stmt-list">` + q.statements.map((st, idx) => {
        const noteObj = q.statementNotes && q.statementNotes[idx];
        let noteHTML = "";
        if (revealed && noteObj) {
          const cls = noteObj.truth ? "is-true" : "is-false";
          const prefix = noteObj.truth ? "✓ TRUE — " : "✕ FALSE — ";
          noteHTML = `<div class="stmt-note ${cls}">${prefix}${formatRichText(noteObj.reason)}</div>`;
        }
        return `<div class="stmt-item">
          <div class="stmt-head">
            <span class="stmt-idx">${type === "assertion" ? `S${idx + 1}.` : `${idx + 1}.`}</span>
            <span>${formatRichText(st)}</span>
          </div>
          ${noteHTML}
        </div>`;
      }).join("") + `</div>`;
    }

    // 2-Column or 3-Column Match
    let matchHTML = "";
    let pairNotesHTML = "";
    const mediaList = getMediaList(q);

    if (q.list1 && q.list2) {
      const interactive = !q.options;
      const userMap = (prog.answer && typeof prog.answer === "object") ? prog.answer : {};
      const l1Keys = Object.keys(q.list1);
      const l2Keys = Object.keys(q.list2);
      const l3Keys = q.list3 ? Object.keys(q.list3) : [];
      const gridCls = l3Keys.length ? "match-grid match-grid-3" : "match-grid";

      const gridMarkup = `
        <div class="${gridCls}">
          <div class="match-col">
            <div class="match-col-title">${escapeHtml(q.list1Title || "List-I")}</div>
            ${l1Keys.map((k) => {
              let selHTML = "";
              if (interactive) {
                const val = userMap[k] || "";
                const cls = revealed ? (String(val).toLowerCase() === String(q.ans[k]).toLowerCase() ? "ok" : "bad") : "";
                selHTML = `<select class="match-select ${cls}" data-match-key="${escapeHtml(k)}" ${revealed && state.mode === "practice" ? "disabled" : ""}>
                  <option value="">Match…</option>
                  ${l2Keys.map((n) => `<option value="${escapeHtml(n)}" ${String(val) === String(n) ? "selected" : ""}>${escapeHtml(n)}</option>`).join("")}
                </select>`;
              }
              return `<div class="match-item"><span><strong>${escapeHtml(k)}.</strong> ${formatRichText(q.list1[k])}</span>${selHTML}</div>`;
            }).join("")}
          </div>
          <div class="match-col">
            <div class="match-col-title">${escapeHtml(q.list2Title || "List-II")}</div>
            ${l2Keys.map((n) => `<div class="match-item"><span><strong>${escapeHtml(n)}.</strong> ${formatRichText(q.list2[n])}</span></div>`).join("")}
          </div>
          ${l3Keys.length ? `
          <div class="match-col">
            <div class="match-col-title">${escapeHtml(q.list3Title || "List-III")}</div>
            ${l3Keys.map((m) => `<div class="match-item"><span><strong>${escapeHtml(m)}.</strong> ${formatRichText(q.list3[m])}</span></div>`).join("")}
          </div>` : ""}
        </div>
      `;

      if (mediaList.length && q.options && q.diagramIncludesLists !== false) {
        matchHTML = `
          <details class="match-transcript">
            <summary class="match-transcript-toggle">
              <span>Show text transcript of Lists</span>
              <span class="match-transcript-caret" aria-hidden="true">▾</span>
            </summary>
            <div class="match-transcript-body">${gridMarkup}</div>
          </details>
        `;
      } else {
        matchHTML = gridMarkup;
      }

      if (revealed && q.pairNotes) {
        pairNotesHTML = `<div class="pair-notes">` +
          Object.entries(q.pairNotes).map(([k, txt]) =>
            `<div class="pair-note"><strong>${escapeHtml(k)} → ${escapeHtml(q.ans && typeof q.ans === "object" ? q.ans[k] : "")}:</strong> ${formatRichText(txt)}</div>`
          ).join("") +
        `</div>`;
      }
    }

    // Options (Text, Image-only 2x2 Grid, Hybrid Image+Text, MCQ, Dual-Key MCQ, MSQ)
    let optionsHTML = "";
    let hasOptionImages = false;

    if (q.options) {
      const optEntries = Object.entries(q.options);
      const normalizedOpts = optEntries.map(([key, val]) => [key, normalizeOption(val)]);
      hasOptionImages = normalizedOpts.some(([, opt]) => Boolean(opt.img));
      const correctKeys = getCorrectOptionKeys(q);
      const isMultiKeyMcq = type !== "msq" && correctKeys.length > 1;
      const selectedArr = type === "msq" && Array.isArray(prog.answer)
        ? prog.answer.map((k) => String(k).toLowerCase())
        : [];

      const headerBar = revealed
        ? `<div class="options-header">
            <span>Explanation${isMultiKeyMcq ? ` · Official key accepts ${correctKeys.map((k) => k.toUpperCase()).join(" or ")}` : ""}</span>
            <button type="button" class="mini-btn" id="btnToggleOptNotes">
              ${state.showAllOptNotes ? "Show Selected + Correct Only" : `Show All ${optEntries.length} Options`}
            </button>
          </div>`
        : type === "msq"
          ? `<div class="msq-hint-bar">
              <span>Select <strong>all</strong> correct options (no partial credit, no negative marking)</span>
              ${state.mode === "practice" ? `<button type="button" class="msq-check-btn" id="btnCheckMsq" ${selectedArr.length ? "" : "disabled"}>Check Selection</button>` : ""}
            </div>`
          : "";

      const listCls = `options-list${hasOptionImages ? " options-grid-2x2" : ""}${type === "msq" ? " is-msq-list" : ""}`;

      optionsHTML = headerBar + `<div class="${listCls}">` + normalizedOpts.map(([key, opt]) => {
        const keyLower = String(key).toLowerCase();
        const isSelected = type === "msq"
          ? selectedArr.includes(keyLower)
          : (prog.answer !== undefined && prog.answer !== null && String(prog.answer).toLowerCase() === keyLower);
        const isCorrectKey = status !== "dropped" && correctKeys.includes(keyLower);

        let cls = "", icon = "";
        if (revealed) {
          if (isCorrectKey) {
            cls = isSelected ? "correct locked" : (type === "msq" ? "correct missed-correct locked" : "correct locked");
            icon = isSelected ? "✓" : (type === "msq" ? "✓ Missed" : "✓");
          } else if (isSelected) {
            cls = "wrong locked";
            icon = "✕";
          } else {
            cls = "locked";
          }
        } else if (isSelected) {
          cls = "selected";
        }

        const noteText = q.optionNotes && (q.optionNotes[key] ?? q.optionNotes[keyLower] ?? q.optionNotes[key.toUpperCase()]);
        const showNote = revealed && noteText && (state.showAllOptNotes || isSelected || isCorrectKey);
        const msqCls = type === "msq" ? "is-msq" : "";
        const imgCardCls = opt.img ? "has-opt-img" : "";

        if (opt.img) {
          return `
            <div class="opt-card ${msqCls} ${imgCardCls} ${cls}" data-opt="${escapeHtml(key)}">
              <div class="opt-img-head">
                <div class="opt-key">${escapeHtml(key)}</div>
                <div class="opt-head-right">
                  ${icon ? `<div class="opt-status-icon">${icon}</div>` : ""}
                  <button type="button" class="opt-zoom-btn" data-zoom-src="${escapeHtml(opt.img)}" data-zoom-caption="Option ${escapeHtml(key.toUpperCase())}" title="Zoom option diagram" aria-label="Zoom option ${escapeHtml(key.toUpperCase())} diagram">⤢</button>
                </div>
              </div>
              <div class="opt-img-wrap" data-media-src="${escapeHtml(opt.img)}">
                <img src="${escapeHtml(opt.img)}" alt="${escapeHtml(opt.alt)}" class="opt-img" decoding="async" />
              </div>
              ${opt.text ? `<div class="opt-text opt-caption">${formatRichText(opt.text)}</div>` : ""}
              ${showNote ? `<div class="opt-note">${formatRichText(noteText)}</div>` : ""}
            </div>
          `;
        }

        return `
          <div class="opt-card ${msqCls} ${cls}" data-opt="${escapeHtml(key)}">
            <div class="opt-main">
              <div class="opt-key">${escapeHtml(key)}</div>
              <div class="opt-text">${formatRichText(opt.text)}</div>
              ${icon ? `<div class="opt-status-icon">${icon}</div>` : ""}
            </div>
            ${showNote ? `<div class="opt-note">${formatRichText(noteText)}</div>` : ""}
          </div>
        `;
      }).join("") + `</div>`;
    }

    // NAT (Numerical Answer Type)
    let natHTML = "";
    if (type === "nat") {
      const val = prog.answer ?? "";
      const natStateCls = revealed
        ? (status === "mta" || status === "dropped"
            ? "nat-mta"
            : (!answered ? "nat-unattempted" : (prog.isCorrect ? "nat-correct" : "nat-wrong")))
        : "";
      const natVerdict = revealed
        ? (status === "mta"
            ? "★ Marks to All"
            : status === "dropped"
              ? "• Dropped"
              : !answered
                ? "Unattempted"
                : prog.isCorrect ? "✓ Correct" : "✕ Incorrect")
        : "";

      natHTML = `
        <div class="nat-panel ${natStateCls}">
          <div class="nat-row">
            <input
              type="text"
              inputmode="decimal"
              autocomplete="off"
              spellcheck="false"
              class="nat-input"
              id="natInput"
              value="${escapeHtml(val)}"
              placeholder="Enter numerical value…"
              ${revealed ? "disabled" : ""}
            />
            ${q.unit ? `<span class="nat-unit">${formatRichText(q.unit)}</span>` : ""}
            ${(!revealed && state.mode === "practice") ? `<button type="button" class="nat-check-btn" id="btnCheckNat">Check</button>` : ""}
          </div>
          ${revealed ? `
            <div class="nat-result-bar">
              <span class="nat-verdict">${natVerdict}</span>
              <span class="nat-official-key">Official Key: <strong>${formatRichText(formatNatAnswer(q))}</strong></span>
            </div>
          ` : `<div class="nat-helper">Type integer or decimal (negatives allowed, e.g. -5.4). ${state.mode === "practice" ? "Press Enter or click Check." : "Saved automatically for test submission."}</div>`}
        </div>
      `;
    }

    const summaryHTML = revealed && q.summary ? `
      <div class="summary-box">
        <div class="summary-title">Core Takeaway</div>
        <div>${formatRichText(q.summary)}</div>
      </div>
    ` : "";

    const tagsHTML = (revealed && q.tags && q.tags.length) ? `
      <div class="tags-row">
        ${q.tags.map((t) => `<button type="button" class="tag-chip" data-tag="${escapeHtml(t)}">#${escapeHtml(t)}</button>`).join("")}
      </div>
    ` : "";

    const tableHTML = renderTableHTML(q.table);
    const passageHTML = renderPassageHTML(q);
    const mediaHTML = renderMediaGroupHTML(mediaList, "mediaBox");
    const insightHTML = `${statusNoticeHTML}${pairNotesHTML}${summaryHTML}${tagsHTML}`;

    // Determine internal layout mode (shell stays permanently locked at 1200px)
    const hasMatchGrid = Boolean(q.list1 && q.list2);
    const hasDataTable = Boolean(q.table && Array.isArray(q.table.rows));

    const useMediaSplit = Boolean(
      mediaList.length === 1 &&
      !hasOptionImages &&
      q.mediaLayout !== "stack" &&
      (statementsHTML || optionsHTML || natHTML || matchHTML)
    );
    const useNatSplit = Boolean(!useMediaSplit && type === "nat" && !mediaList.length && !hasMatchGrid && !hasDataTable);
    const useFullWidth = Boolean(!useMediaSplit && !useNatSplit && (hasOptionImages || hasMatchGrid || hasDataTable || mediaList.length > 1));
    const useTextRail = Boolean(!useMediaSplit && !useNatSplit && !useFullWidth);

    const tagDrillSubj = state.activeTag ? getShortSubjectLabel(q.exam, q.subject, q) : "";

    clearCardLayoutClasses();
    if (useMediaSplit) els.questionCard.classList.add("has-media-split");
    else if (useNatSplit) els.questionCard.classList.add("layout-nat-split");
    else if (useFullWidth) els.questionCard.classList.add("layout-full");
    else if (useTextRail) els.questionCard.classList.add("layout-text-rail");
    els.questionCard.classList.toggle("tag-drill-card", Boolean(state.activeTag));

    let bodyHTML = "";
    if (useMediaSplit) {
      bodyHTML = `
        ${passageHTML}
        <div class="q-stem">${formatRichText(q.q)}</div>
        ${tableHTML}
        ${q.promptTail ? `<div class="q-prompt-tail">${formatRichText(q.promptTail)}</div>` : ""}
        <div class="media-split-grid">
          <div class="media-split-left">
            ${mediaHTML}
            ${matchHTML}
          </div>
          <div class="media-split-right">
            ${statementsHTML}
            ${optionsHTML}
            ${natHTML}
            ${insightHTML}
          </div>
        </div>
      `;
    } else if (useNatSplit) {
      bodyHTML = `
        <div class="card-two-col nat-two-col">
          <div class="card-col-main">
            ${passageHTML}
            <div class="q-stem">${formatRichText(q.q)}</div>
            ${q.promptTail ? `<div class="q-prompt-tail">${formatRichText(q.promptTail)}</div>` : ""}
            ${statementsHTML}
          </div>
          <div class="card-col-rail">
            ${natHTML}
            ${insightHTML}
          </div>
        </div>
      `;
    } else if (useTextRail) {
      bodyHTML = `
        <div class="card-two-col text-rail-grid">
          <div class="card-col-main">
            ${passageHTML}
            <div class="q-stem">${formatRichText(q.q)}</div>
            ${q.promptTail ? `<div class="q-prompt-tail">${formatRichText(q.promptTail)}</div>` : ""}
            ${statementsHTML}
            ${optionsHTML}
          </div>
          <aside class="card-col-rail ${revealed ? "is-revealed" : "is-idle"}">
            ${insightHTML}
          </aside>
        </div>
      `;
    } else {
      bodyHTML = `
        ${passageHTML}
        <div class="q-stem">${formatRichText(q.q)}</div>
        ${tableHTML}
        ${q.promptTail ? `<div class="q-prompt-tail">${formatRichText(q.promptTail)}</div>` : ""}
        ${mediaHTML}
        ${statementsHTML}
        ${matchHTML}
        ${optionsHTML}
        ${natHTML}
        ${insightHTML}
      `;
    }

    els.questionCard.innerHTML = `
      <div class="q-meta-row">
        <div class="q-id-group">
          <span class="q-num-badge">${escapeHtml(q.exam)} ${q.year}${tagDrillSubj ? ` · ${escapeHtml(tagDrillSubj)}` : ""} · Q#${q.no}</span>
          <span class="q-type-badge">${typeLabel}</span>
          ${marksBadgeHTML}
          ${statusBadgeHTML}
          ${q.note ? `<span class="q-note-badge">${escapeHtml(q.note)}</span>` : ""}
        </div>
        <div class="q-meta-actions">
          <button type="button" class="mini-btn ${prog.bookmarked ? "active" : ""}" id="btnBookmark">
            ${prog.bookmarked ? "★ Bookmarked" : "☆ Bookmark"}
          </button>
          <button type="button" class="mini-btn flag-btn" id="btnFlagQ" title="Spotted a mistake? Report this question" aria-label="Report a mistake in this question">
            <svg class="mini-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 20.5V4.5"/><path d="M5 4.5h11.5l-2 4.25 2 4.25H5"/></svg>
            <span>Flag</span>
          </button>
          ${(answered || revealed) ? `<button type="button" class="mini-btn" id="btnClearQ">Clear</button>` : ""}
        </div>
      </div>
      ${bodyHTML}
    `;

    attachAllMediaHandlers();
    bindQuestionEvents(q);
    updateDockButtons(q);

    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(els.questionCard, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  }

  // ==========================================================================
  // QUESTION INTERACTION BINDINGS
  // ==========================================================================
  function submitCurrentQuestionCheck(q) {
    if (state.filtersOpen) setFiltersOpen(false);
    const type = getQuestionType(q);
    const p = state.progress[q.uid] || {};

    if (type === "nat") {
      const natEl = document.getElementById("natInput");
      const raw = natEl ? natEl.value : (p.answer ?? "");
      const cleaned = String(raw).trim();
      if (cleaned !== "" && Number.isNaN(parseNatInput(cleaned))) {
        showToast("Please enter a valid number (e.g. 16.97 or -5.4)");
        natEl?.focus();
        return;
      }
      if (cleaned === "") {
        delete p.answer;
        delete p.isCorrect;
      } else {
        p.answer = cleaned;
        p.isCorrect = evaluateAnswer(q, cleaned);
      }
    } else if (hasAnswerValue(q, p.answer)) {
      p.isCorrect = evaluateAnswer(q, p.answer);
    }

    p.revealed = true;
    state.progress[q.uid] = p;
    saveProgress();
    renderAll();
  }

  function bindQuestionEvents(q) {
    const type = getQuestionType(q);

    const bm = document.getElementById("btnBookmark");
    if (bm) {
      bm.addEventListener("click", () => {
        const p = state.progress[q.uid] || {};
        p.bookmarked = !p.bookmarked;
        state.progress[q.uid] = p;
        saveProgress();
        renderAll();
      });
    }

    const flagBtn = document.getElementById("btnFlagQ");
    if (flagBtn) {
      flagBtn.addEventListener("click", () => openFlagModal(q, flagBtn));
    }

    const clr = document.getElementById("btnClearQ");
    if (clr) {
      clr.addEventListener("click", () => {
        const wasBm = state.progress[q.uid]?.bookmarked;
        state.progress[q.uid] = wasBm ? { bookmarked: true } : {};
        saveProgress();
        renderAll();
      });
    }

    const togNotes = document.getElementById("btnToggleOptNotes");
    if (togNotes) {
      togNotes.addEventListener("click", () => {
        state.showAllOptNotes = !state.showAllOptNotes;
        renderQuestion();
      });
    }

    els.questionCard.querySelectorAll(".opt-zoom-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const card = btn.closest(".opt-card");
        const img = card?.querySelector(".opt-img");
        const src = (img && img.naturalWidth > 0) ? img.src : btn.dataset.zoomSrc;
        openLightbox(src, btn.dataset.zoomCaption || "Option Diagram", Boolean(img?.classList.contains("inverted")));
      });
    });

    els.questionCard.querySelectorAll(".opt-card").forEach((card) => {
      card.addEventListener("click", () => {
        if (isQuestionRevealed(q)) return;
        if (state.filtersOpen) setFiltersOpen(false);
        const opt = card.dataset.opt;
        const p = state.progress[q.uid] || {};

        if (type === "msq") {
          const optLower = String(opt).toLowerCase();
          const current = Array.isArray(p.answer) ? p.answer.map((k) => String(k).toLowerCase()) : [];
          const set = new Set(current);
          if (set.has(optLower)) set.delete(optLower); else set.add(optLower);
          const nextArr = [...set];
          if (nextArr.length) {
            p.answer = nextArr;
            p.isCorrect = evaluateAnswer(q, nextArr);
          } else {
            delete p.answer;
            delete p.isCorrect;
          }
        } else {
          p.answer = opt;
          p.isCorrect = evaluateAnswer(q, p.answer);
          if (state.mode === "practice") p.revealed = true;
        }

        state.progress[q.uid] = p;
        saveProgress();
        renderAll();
      });
    });

    const btnCheckMsq = document.getElementById("btnCheckMsq");
    if (btnCheckMsq) {
      btnCheckMsq.addEventListener("click", () => submitCurrentQuestionCheck(q));
    }

    els.questionCard.querySelectorAll(".match-select").forEach((sel) => {
      sel.addEventListener("change", () => {
        if (state.filtersOpen) setFiltersOpen(false);
        const p = state.progress[q.uid] || {};
        const map = (p.answer && typeof p.answer === "object") ? { ...p.answer } : {};
        if (sel.value === "") delete map[sel.dataset.matchKey];
        else map[sel.dataset.matchKey] = sel.value;

        if (hasAnswerValue(q, map)) {
          p.answer = map;
          p.isCorrect = evaluateAnswer(q, map);
        } else {
          delete p.answer;
          delete p.isCorrect;
        }
        state.progress[q.uid] = p;
        saveProgress();
        renderBars();
      });
    });

    const nat = document.getElementById("natInput");
    const btnCheckNat = document.getElementById("btnCheckNat");
    if (nat) {
      nat.addEventListener("focus", () => {
        if (state.filtersOpen) setFiltersOpen(false);
      });
      nat.addEventListener("input", () => {
        const p = state.progress[q.uid] || {};
        const cleaned = nat.value.trim();
        if (cleaned === "") {
          delete p.answer;
          delete p.isCorrect;
        } else {
          p.answer = cleaned;
          p.isCorrect = evaluateAnswer(q, cleaned);
        }
        state.progress[q.uid] = p;
        saveProgress();
        renderBars();
      });

      nat.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          if (state.mode === "practice" && !isQuestionRevealed(q)) {
            submitCurrentQuestionCheck(q);
          } else {
            nat.blur();
            showToast("Answer saved");
          }
        } else if (e.key === "Escape") {
          nat.blur();
        }
      });
    }
    if (btnCheckNat) {
      btnCheckNat.addEventListener("click", () => submitCurrentQuestionCheck(q));
    }

    els.questionCard.querySelectorAll(".tag-chip").forEach((chip) => {
      chip.addEventListener("click", async () => {
        const tag = chip.dataset.tag;
        await ensureAllExamSubjectsLoaded(state.examId);
        state.activeTag = tag;
        state.currentPosIdx = 0;
        if (state.filtersOpen) setFiltersOpen(false);
        const hits = getFilteredQuestions();
        updateTagBanner(hits);
        els.tagBanner.classList.remove("hidden");
        renderAll();
      });
    });
  }

  function getNextBucketTarget() {
    if (state.activeTag) return null;
    const exam = getExam();
    if (isByYearExam(exam)) {
      if (state.subjectId === "all") return null;
      const yearQs = getYearQuestions(state.examId, state.year);
      const curIdx = exam.subjects.findIndex((s) => s.id === state.subjectId);
      if (curIdx < 0) return null;
      for (let i = curIdx + 1; i < exam.subjects.length; i++) {
        const s = exam.subjects[i];
        if (s.id === "all") continue;
        if (yearQs.some((q) => matchesVirtualSubject(q, s))) {
          return { kind: "subject", subject: s };
        }
      }
      return null;
    } else {
      const subjQs = getSubjectQuestions();
      const orderedYears = getOrderedYears(exam);
      const curYrIdx = orderedYears.indexOf(state.year);
      if (curYrIdx < 0) return null;
      for (let i = curYrIdx + 1; i < orderedYears.length; i++) {
        const yr = orderedYears[i];
        if (subjQs.some((q) => q.year === yr)) {
          return { kind: "year", year: yr };
        }
      }
      return null;
    }
  }

  function updateDockButtons(q) {
    const list = getFilteredQuestions();
    const idx = q ? list.findIndex((item) => item.uid === q.uid) : -1;
    const atEnd = idx >= 0 && idx >= list.length - 1;
    const nextTarget = atEnd ? getNextBucketTarget() : null;

    els.btnPrev.disabled = idx <= 0;
    els.btnNext.disabled = idx < 0 || (atEnd && !nextTarget);

    if (nextTarget) {
      const shortLbl = nextTarget.kind === "subject"
        ? nextTarget.subject.label.replace(/\s+(Geology|Petrology|& Hazards|& GIS)$/i, "")
        : String(nextTarget.year);
      els.btnNext.textContent = `Next: ${shortLbl} →`;
    } else {
      els.btnNext.textContent = "Next →";
    }

    els.btnReveal.classList.toggle("hidden", state.mode === "test");
    els.btnSubmitTest.classList.toggle("hidden", state.mode !== "test");
    if (q) {
      const p = state.progress[q.uid];
      els.btnReveal.textContent = (p && p.revealed) ? "Hide Explanation" : "Reveal / Check";
    }
  }

  function renderAll() {
    renderBars();
    renderStats();
    renderQuestion();
    saveSession();
  }

  // ==========================================================================
  // NAVIGATION & GLOBAL EVENTS
  // ==========================================================================
  async function stepQuestion(delta) {
    const list = getFilteredQuestions();
    const cur = getCurrentQuestion();
    if (!cur || !list.length) return;
    const idx = list.findIndex((q) => q.uid === cur.uid);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < list.length) {
      if (state.filtersOpen) setFiltersOpen(false);
      state.currentPosIdx = nextIdx;
      state.currentNo = list[nextIdx].no;
      renderAll();
      return;
    }
    if (delta > 0 && idx >= list.length - 1) {
      const target = getNextBucketTarget();
      if (!target) return;
      if (state.filtersOpen) setFiltersOpen(false);
      if (target.kind === "subject") {
        state.subjectId = target.subject.id;
        state.currentNo = 0;
        state.currentPosIdx = 0;
        showToast(`Next subject → ${target.subject.label}`);
        renderAll();
      } else if (target.kind === "year") {
        state.currentNo = 0;
        state.currentPosIdx = 0;
        await switchYear(target.year);
        showToast(`Next year → ${target.year}`);
      }
    }
  }

  function stepYear(delta) {
    const exam = getExam();
    const orderedYears = getOrderedYears(exam);
    const idx = orderedYears.indexOf(state.year);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < orderedYears.length) switchYear(orderedYears[nextIdx]);
  }

  let touchStartX = 0, touchStartY = 0, touchActive = false;
  els.questionCard.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) { touchActive = false; return; }
    if (e.target.closest("select, input, textarea, .q-table-wrap")) { touchActive = false; return; }
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchActive = true;
  }, { passive: true });

  els.questionCard.addEventListener("touchend", (e) => {
    if (!touchActive || !e.changedTouches.length) return;
    touchActive = false;
    const dx = e.changedTouches[0].clientX - touchStartX;
    const dy = e.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) stepQuestion(1);
      else stepQuestion(-1);
    }
  }, { passive: true });

  document.querySelectorAll(".scroll-strip").forEach((strip) => {
    strip.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        strip.scrollLeft += e.deltaY;
      }
    }, { passive: false });
  });

  els.btnGear.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = !els.gearMenu.classList.contains("hidden");
    els.gearMenu.classList.toggle("hidden", open);
    els.btnGear.setAttribute("aria-expanded", String(!open));
  });
  document.addEventListener("click", (e) => {
    if (!els.gearMenu.contains(e.target) && e.target !== els.btnGear) {
      els.gearMenu.classList.add("hidden");
      els.btnGear.setAttribute("aria-expanded", "false");
    }
  });

  const btnShowProverb = document.getElementById("btnShowProverb");
  if (btnShowProverb) {
    btnShowProverb.addEventListener("click", (e) => {
      e.stopPropagation();
      els.gearMenu.classList.add("hidden");
      els.btnGear.setAttribute("aria-expanded", "false");
      showDailyProverb(true);
    });
  }
  const proverbOverlay = document.getElementById("proverbOverlay");
  if (proverbOverlay) {
    proverbOverlay.addEventListener("click", () => dismissProverbCard());
  }

  els.btnHelp.addEventListener("click", () => els.helpModal.classList.remove("hidden"));
  els.btnHelpClose.addEventListener("click", () => els.helpModal.classList.add("hidden"));
  els.helpModal.addEventListener("click", (e) => { if (e.target === els.helpModal) els.helpModal.classList.add("hidden"); });

  els.examBar.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-exam]");
    if (!btn) return;
    state.examId = btn.dataset.exam;
    state.activeTag = null;
    els.tagBanner.classList.add("hidden");
    const exam = getExam();
    if (isByYearExam(exam)) {
      state.subjectId = (exam.subjects.find((s) => s.id === "all") || exam.subjects[0]).id;
      const targetYear = getDefaultYearForExam(exam);
      state.year = targetYear;
      state.currentNo = 1;
      await ensureYearLoaded(state.examId, targetYear);
      await switchYear(targetYear);
    } else {
      state.subjectId = (exam.subjects.find((s) => s.ready) || exam.subjects[0]).id;
      await ensureSubjectLoaded(state.examId, state.subjectId);
      await switchYear(getDefaultYearForExam(exam));
    }
  });

  els.yearBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-year]");
    if (btn) switchYear(Number(btn.dataset.year));
  });

  els.subjectBar.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-subject]");
    if (!btn) return;
    state.subjectId = btn.dataset.subject;
    state.activeTag = null;
    els.tagBanner.classList.add("hidden");
    await ensureSubjectLoaded(state.examId, state.subjectId);
    setFiltersOpen(false);
    await switchYear(state.year);
  });

  els.questionBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qno]");
    if (!btn) return;
    if (state.filtersOpen) setFiltersOpen(false);
    state.currentNo = Number(btn.dataset.qno);
    state.currentPosIdx = Number(btn.dataset.qidx);
    renderAll();
  });

  els.statusFilter.addEventListener("change", () => { state.statusFilter = els.statusFilter.value; renderAll(); });
  els.btnClearTag.addEventListener("click", () => { state.activeTag = null; els.tagBanner.classList.add("hidden"); renderAll(); });

  els.btnModePractice.addEventListener("click", () => {
    state.mode = "practice";
    els.btnModePractice.classList.add("active");
    els.btnModeTest.classList.remove("active");
    renderAll();
  });
  els.btnModeTest.addEventListener("click", () => {
    state.mode = "test";
    state.testSubmitted = false;
    els.btnModeTest.classList.add("active");
    els.btnModePractice.classList.remove("active");
    renderAll();
  });

  els.btnJumpMode.addEventListener("click", () => {
    state.jumpMode = state.jumpMode === "nearest" ? "index" : "nearest";
    els.jumpModeLabel.textContent = state.jumpMode === "nearest" ? "Jump: Nearest #" : "Jump: Same Slot";
    showToast(state.jumpMode === "nearest"
      ? "Year jump: snaps to exact or nearest Q#"
      : "Year jump: keeps same position (1st, 2nd, 3rd Q)");
  });

  els.btnPrev.addEventListener("click", () => stepQuestion(-1));
  els.btnNext.addEventListener("click", () => stepQuestion(1));

  els.btnReveal.addEventListener("click", () => {
    const q = getCurrentQuestion();
    if (!q) return;
    const p = state.progress[q.uid] || {};
    if (p.revealed) {
      p.revealed = false;
      state.progress[q.uid] = p;
      saveProgress();
      renderAll();
    } else {
      submitCurrentQuestionCheck(q);
    }
  });

  els.btnSubmitTest.addEventListener("click", () => {
    state.testSubmitted = true;
    getSubjectQuestions().forEach((q) => {
      const p = state.progress[q.uid];
      const status = getQuestionStatus(q);
      if (status === "mta") {
        state.progress[q.uid] = { ...(p || {}), revealed: true, isCorrect: true };
      } else if (p && hasAnswerValue(q, p.answer)) {
        p.revealed = true;
        p.isCorrect = evaluateAnswer(q, p.answer);
      }
    });
    saveProgress();
    showToast("Test submitted! Scores and explanations unlocked.");
    renderAll();
  });

  els.btnExport.addEventListener("click", () => {
    els.gearMenu.classList.add("hidden");
    const blob = new Blob([JSON.stringify(state.progress, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `geopyq_progress_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
  });

  els.importInput.addEventListener("change", (e) => {
    els.gearMenu.classList.add("hidden");
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state.progress = { ...state.progress, ...JSON.parse(reader.result) };
        saveProgress();
        showToast("Progress imported!");
        renderAll();
      } catch { showToast("Invalid JSON file"); }
    };
    reader.readAsText(file);
  });

  els.btnReset.addEventListener("click", () => {
    els.gearMenu.classList.add("hidden");
    if (!confirm("Reset all attempts and bookmarks for the current view? This cannot be undone.")) return;
    getSubjectQuestions().forEach((q) => delete state.progress[q.uid]);
    state.testSubmitted = false;
    saveProgress();
    renderAll();
  });

  els.btnLightboxClose.addEventListener("click", () => els.lightbox.classList.add("hidden"));
  els.lightbox.addEventListener("click", (e) => { if (e.target === els.lightbox) els.lightbox.classList.add("hidden"); });
  els.btnLightboxInvert.addEventListener("click", () => els.lightboxImg.classList.toggle("inverted"));

  document.addEventListener("keydown", (e) => {
    const flagModalEl = document.getElementById("flagModal");
    if (flagModalEl && !flagModalEl.classList.contains("hidden")) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeFlagModal();
      }
      return;
    }
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) return;
    const keyLower = e.key.toLowerCase();
    if (e.key === "ArrowRight") stepQuestion(1);
    else if (e.key === "ArrowLeft") stepQuestion(-1);
    else if (e.key === "ArrowUp") { e.preventDefault(); stepYear(-1); }
    else if (e.key === "ArrowDown") { e.preventDefault(); stepYear(1); }
    else if (keyLower === "b") document.getElementById("btnBookmark")?.click();
    else if (e.key === " ") { e.preventDefault(); els.btnReveal.click(); }
    else if (e.key === "Enter") {
      const btnMsq = document.getElementById("btnCheckMsq");
      if (btnMsq && !btnMsq.disabled) { e.preventDefault(); btnMsq.click(); }
    } else if (["a", "b", "c", "d"].includes(keyLower)) {
      const card = els.questionCard.querySelector(`.opt-card[data-opt="${keyLower}"], .opt-card[data-opt="${keyLower.toUpperCase()}"]`);
      if (card) card.click();
    } else if (e.key === "Escape") {
      els.lightbox.classList.add("hidden");
      els.helpModal.classList.add("hidden");
      els.gearMenu.classList.add("hidden");
      if (state.filtersOpen) setFiltersOpen(false);
      dismissProverbCard();
    }
  });

  // ==========================================================================
  // REPORT / FLAG QUESTION MODAL (Google Apps Script -> GeoTopia Reports Sheet)
  // ==========================================================================
  const FLAG_ENDPOINT = "https://script.google.com/macros/s/AKfycbzquEqUXTurl4KLeg1AJkXuaNcho8_6bCGtUqF-ASeaEazRykVs02mNpRtZc_E6XHeh/exec";
  const FLAG_COOLDOWN_MS = 15000;
  let lastFlagSentAt = 0;
  let flagActiveQ = null;
  let flagTriggerEl = null;
  let flagSelectedType = "Wrong answer key";

  const flagModal = document.getElementById("flagModal");
  const flagForm = document.getElementById("flagForm");
  const flagContext = document.getElementById("flagContext");
  const flagChips = document.getElementById("flagChips");
  const flagMsg = document.getElementById("flagMsg");
  const flagCounter = document.getElementById("flagCounter");
  const flagContact = document.getElementById("flagContact");
  const flagWebsite = document.getElementById("flagWebsite");
  const flagError = document.getElementById("flagError");
  const flagSubmit = document.getElementById("btnFlagSubmit");
  const flagSuccess = document.getElementById("flagSuccess");
  const flagSuccessText = document.getElementById("flagSuccessText");

  function formatPickedAnswer(ans) {
    if (ans === undefined || ans === null || ans === "") return "";
    if (Array.isArray(ans)) return ans.map((x) => String(x).toUpperCase()).join(", ");
    if (typeof ans === "object") {
      return Object.entries(ans).map(([k, v]) => `${k}-${v}`).join(", ");
    }
    return String(ans);
  }

  function updateFlagSubmitState() {
    if (!flagMsg || !flagSubmit) return;
    const len = flagMsg.value.length;
    if (flagCounter) flagCounter.textContent = `${len} / 1000`;
    flagSubmit.disabled = flagMsg.value.trim().length < 3;
  }

  function setFlagType(type) {
    flagSelectedType = type;
    if (!flagChips) return;
    flagChips.querySelectorAll(".flag-chip").forEach((chip) => {
      const active = chip.dataset.type === type;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function openFlagModal(q, triggerEl) {
    if (!flagModal || !q) return;
    flagActiveQ = q;
    flagTriggerEl = triggerEl || null;

    const prog = state.progress[q.uid] || {};
    const subjLabel = getShortSubjectLabel(q.exam, q.subject, q) || q.subject || getSubject()?.label || "";
    const picked = formatPickedAnswer(prog.answer);

    if (flagContext) {
      flagContext.innerHTML = [
        `<strong>${escapeHtml(q.exam)} ${escapeHtml(String(q.year))} · Q#${escapeHtml(String(q.no))}</strong>`,
        subjLabel ? `<span>· ${escapeHtml(subjLabel)}</span>` : "",
        picked ? `<span>· Picked: ${escapeHtml(picked)}</span>` : "",
      ].filter(Boolean).join(" ");
    }

    setFlagType("Wrong answer key");
    if (flagMsg) flagMsg.value = "";
    if (flagWebsite) flagWebsite.value = "";
    if (flagError) { flagError.textContent = ""; flagError.classList.add("hidden"); }
    if (flagForm) flagForm.classList.remove("hidden");
    if (flagSuccess) flagSuccess.classList.add("hidden");
    if (flagSubmit) flagSubmit.textContent = "Send report";
    updateFlagSubmitState();

    flagModal.classList.remove("hidden");
    requestAnimationFrame(() => flagMsg?.focus());
  }

  function closeFlagModal() {
    if (!flagModal) return;
    flagModal.classList.add("hidden");
    flagActiveQ = null;
    if (flagTriggerEl && document.contains(flagTriggerEl)) {
      flagTriggerEl.focus();
    }
    flagTriggerEl = null;
  }

  if (flagChips) {
    flagChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".flag-chip");
      if (chip && chip.dataset.type) setFlagType(chip.dataset.type);
    });
  }

  if (flagMsg) {
    flagMsg.addEventListener("input", () => {
      if (flagError) flagError.classList.add("hidden");
      updateFlagSubmitState();
    });
  }

  document.getElementById("btnFlagClose")?.addEventListener("click", closeFlagModal);
  document.getElementById("btnFlagCancel")?.addEventListener("click", closeFlagModal);
  document.getElementById("btnFlagDone")?.addEventListener("click", closeFlagModal);
  flagModal?.addEventListener("click", (e) => {
    if (e.target === flagModal) closeFlagModal();
  });

  if (flagForm) {
    flagForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!flagActiveQ || !flagMsg || !flagSubmit) return;

      const message = flagMsg.value.trim();
      if (message.length < 3) return;

      const waitMs = FLAG_COOLDOWN_MS - (Date.now() - lastFlagSentAt);
      if (waitMs > 0) {
        if (flagError) {
          flagError.textContent = `Please wait ${Math.ceil(waitMs / 1000)}s before sending another report.`;
          flagError.classList.remove("hidden");
        }
        return;
      }

      const q = flagActiveQ;
      const prog = state.progress[q.uid] || {};
      const subjLabel = getShortSubjectLabel(q.exam, q.subject, q) || q.subject || getSubject()?.label || "";

      const payload = {
        reportType: flagSelectedType,
        qid: q.uid || `${q.exam}_${q.year}_Q${q.no}`,
        exam: q.exam || "",
        year: String(q.year || ""),
        qno: String(q.no || ""),
        subject: subjLabel,
        picked: formatPickedAnswer(prog.answer),
        message,
        contact: flagContact ? flagContact.value.trim() : "",
        website: flagWebsite ? flagWebsite.value.trim() : "",
        source: "PYQ Studio",
        pageUrl: window.location.href,
      };

      flagSubmit.disabled = true;
      flagSubmit.textContent = "Sending…";
      if (flagError) flagError.classList.add("hidden");

      try {
        const res = await fetch(FLAG_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
          redirect: "follow",
        });

        let data = { ok: res.ok };
        try { data = await res.json(); } catch (_) {}

        if (!res.ok || data.ok === false) {
          throw new Error(data.error || "Could not send report. Please try again.");
        }

        lastFlagSentAt = Date.now();
        if (flagSuccessText) {
          flagSuccessText.textContent = `Logged for ${q.exam} ${q.year} Q#${q.no}. Thanks for helping keep GeoTopia accurate.`;
        }
        flagForm.classList.add("hidden");
        flagSuccess?.classList.remove("hidden");
        document.getElementById("btnFlagDone")?.focus();
      } catch (err) {
        if (flagError) {
          flagError.textContent = err?.message || "Network error. Please try again.";
          flagError.classList.remove("hidden");
        }
        flagSubmit.textContent = "Send report";
        updateFlagSubmitState();
      }
    });
  }

  // ==========================================================================
  // DAILY PROVERB SPLASH CARD (Once per day, tap to dismiss, fresh lotus replay)
  // ==========================================================================
  const PROVERB_META_KEY = "geopyq_daily_proverb_v1";
  const PROVERB_THEMES = ["royal-blue", "deep-red", "deep-teal", "ivory-white"];
  let proverbAutoTimer = null;
  let proverbHideTimer = null;

  function getTodayLocalStr() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function dismissProverbCard() {
    const overlay = document.getElementById("proverbOverlay");
    if (!overlay || overlay.classList.contains("hidden")) return;
    clearTimeout(proverbAutoTimer);
    overlay.classList.add("fading-out");
    clearTimeout(proverbHideTimer);
    proverbHideTimer = setTimeout(() => {
      overlay.classList.add("hidden");
      overlay.classList.remove("fading-out");
    }, 650);
  }

  function replayProverbLotus() {
    const lotusImg = document.querySelector("#proverbCard .proverb-lotus");
    if (!lotusImg) return;
    const baseSrc = (lotusImg.getAttribute("src") || "").split("?")[0];
    if (baseSrc) lotusImg.setAttribute("src", `${baseSrc}?v=3&t=${Date.now()}`);
  }

  function showDailyProverb(forceShow = false) {
    const deck = window.PYQ_PROVERBS;
    const overlay = document.getElementById("proverbOverlay");
    const card = document.getElementById("proverbCard");
    if (!Array.isArray(deck) || !deck.length || !overlay || !card) return;

    const today = getTodayLocalStr();
    let meta = { lastDate: "", index: 0 };
    try {
      const raw = localStorage.getItem(PROVERB_META_KEY);
      if (raw) meta = { ...meta, ...JSON.parse(raw) };
    } catch {}

    if (!forceShow && meta.lastDate === today) return;

    let idx = Number.isFinite(meta.index) ? meta.index : 0;
    if (meta.lastDate && meta.lastDate !== today) {
      idx = (idx + 1) % deck.length;
    } else if (forceShow && meta.lastDate === today) {
      idx = (idx + 1) % deck.length;
    }

    const item = deck[idx % deck.length];
    const theme = PROVERB_THEMES[idx % PROVERB_THEMES.length];
    card.setAttribute("data-theme", theme);

    const scriptEl = document.getElementById("proverbScript");
    const divEl = document.getElementById("proverbDivider");
    const enEl = document.getElementById("proverbEn");
    const srcEl = document.getElementById("proverbSource");

    if (item.script) {
      scriptEl.textContent = item.script;
      scriptEl.className = `proverb-script lang-${item.lang || "sanskrit"}`;
      scriptEl.classList.remove("hidden");
      divEl.classList.remove("hidden");
      enEl.className = "proverb-en";
    } else {
      scriptEl.textContent = "";
      scriptEl.classList.add("hidden");
      divEl.classList.add("hidden");
      enEl.className = "proverb-en english-only";
    }

    enEl.textContent = item.en;
    srcEl.textContent = item.source || "Wisdom";

    try {
      localStorage.setItem(PROVERB_META_KEY, JSON.stringify({ lastDate: today, index: idx }));
    } catch {}

    replayProverbLotus();

    clearTimeout(proverbAutoTimer);
    clearTimeout(proverbHideTimer);
    overlay.classList.remove("hidden", "fading-out");

    if (!forceShow) {
      proverbAutoTimer = setTimeout(dismissProverbCard, 18000);
    }
  }

  async function init() {
    loadProgress();
    loadSession();
    setupLayoutChrome();
    if (els.jumpModeLabel) {
      els.jumpModeLabel.textContent = state.jumpMode === "nearest" ? "Jump: Nearest #" : "Jump: Same Slot";
    }
    await ensureSubjectLoaded(state.examId, state.subjectId);
    renderAll();
    showDailyProverb(false);
  }

  init();
})();
