// ============================================================================
// GEO-PYQ STUDIO — UNIVERSAL EXAM, YEAR & SUBJECT REGISTRY (v5)
// Supports: UPSC GSI · GATE (GG) · CSIR-NET (Earth Sci.) · IIT JAM (GG)
//
// To activate a new subject file:
// 1. Place the .js file inside public/pyq/data/<exam>/<subject>.js
// 2. Flip `ready: true` below. No edits to engine.js needed!
// ============================================================================

window.PYQ_REGISTRY = {
  exams: [
    {
      id: "GSI",
      label: "UPSC GSI",
      fullName: "UPSC Combined Geo-Scientist Prelims (Paper II)",
      // Official UPSC CGSE Prelims: Paper I = +1 / -1/3, Paper II (Geology) = +2.5 / -5/6 (300M / 120 Qs)
      scoring: {
        mcq:       { pos: 2.5, neg: -0.8333, negRatio: 1 / 3 },
        statement: { pos: 2.5, neg: -0.8333, negRatio: 1 / 3 },
        assertion: { pos: 2.5, neg: -0.8333, negRatio: 1 / 3 },
        match:     { pos: 2.5, neg: -0.8333, negRatio: 1 / 3 }
      },
      sectionScoring: {
        "Paper 1": { pos: 1.0, neg: -0.3333, negRatio: 1 / 3 },
        "Paper 2": { pos: 2.5, neg: -0.8333, negRatio: 1 / 3 }
      },
      years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
      subjects: [
        { id: "physical",     label: "Physical Geology",      file: "data/gsi/physical.js",     ready: true  },
        { id: "structural",   label: "Structural Geology",    file: "data/gsi/structural.js",   ready: true  },
        { id: "mineralogy",   label: "Mineralogy",            file: "data/gsi/mineralogy.js",   ready: true  },
        { id: "igneous",      label: "Igneous Petrology",     file: "data/gsi/igneous.js",      ready: true  },
        { id: "metamorphic",  label: "Metamorphic Petrology", file: "data/gsi/metamorphic.js",  ready: true  },
        { id: "sedimentary",  label: "Sedimentary Geology",   file: "data/gsi/sedimentary.js",  ready: true  },
        { id: "paleontology", label: "Paleontology",          file: "data/gsi/paleontology.js", ready: true  },
        { id: "stratigraphy", label: "Stratigraphy",          file: "data/gsi/stratigraphy.js", ready: true  },
        { id: "economic",     label: "Economic Geology",      file: "data/gsi/economic.js",     ready: true  },
        { id: "hydrogeology", label: "Hydrogeology",          file: "data/gsi/hydrogeology.js", ready: true  }
      ]
    },
    {
      id: "GATE",
      label: "GATE GG",
      fullName: "GATE Geology & Geophysics (GG)",
      // Official GATE: MCQ = +1/-1/3 or +2/-2/3 (auto-scaled by q.marks); MSQ & NAT = 0 negative
      scoring: {
        mcq:       { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        statement: { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        assertion: { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        match:     { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        msq:       { pos: 2.0, neg: 0 },
        nat:       { pos: 2.0, neg: 0 }
      },
      sectionScoring: {
        "GA":      { pos: 1.0, neg: -0.3333, negRatio: 1 / 3 },
        "Part A":  { pos: 1.0, neg: -0.3333, negRatio: 1 / 3 },
        "Part B1": { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        "Part B2": { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 }
      },
      years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
      subjects: [
        { id: "aptitude",      label: "General Aptitude",      file: "data/gate/aptitude.js",      ready: false },
        { id: "geomorphology", label: "Geomorphology & RS",    file: "data/gate/geomorphology.js", ready: false },
        { id: "structural",    label: "Structural Geology",    file: "data/gate/structural.js",    ready: false },
        { id: "mineralogy",    label: "Mineralogy",            file: "data/gate/mineralogy.js",    ready: false },
        { id: "petrology",     label: "Igneous & Metamorphic", file: "data/gate/petrology.js",     ready: false },
        { id: "sedimentary",   label: "Sedimentology",         file: "data/gate/sedimentary.js",   ready: false },
        { id: "paleontology",  label: "Paleontology & Strat.", file: "data/gate/paleontology.js",  ready: false },
        { id: "economic",      label: "Economic Geology",      file: "data/gate/economic.js",      ready: false },
        { id: "hydrogeology",  label: "Hydrogeology",          file: "data/gate/hydrogeology.js",  ready: false },
        { id: "engineering",   label: "Engineering Geology",   file: "data/gate/engineering.js",   ready: false },
        { id: "geochemistry",  label: "Geochem & Geophysics",  file: "data/gate/geochemistry.js",  ready: false }
      ]
    },
    {
      id: "NET",
      label: "CSIR NET",
      fullName: "CSIR NET Earth Sciences",
      // Official CSIR-NET Earth Sciences: Part A & B = +2 / -0.5 (25%), Part C = +4 / -1.32 (33%)
      scoring: {
        mcq:       { pos: 2.0, neg: -0.5,  negRatio: 0.25 },
        statement: { pos: 4.0, neg: -1.32, negRatio: 0.33 },
        assertion: { pos: 4.0, neg: -1.32, negRatio: 0.33 },
        match:     { pos: 4.0, neg: -1.32, negRatio: 0.33 }
      },
      sectionScoring: {
        "Part A": { pos: 2.0, neg: -0.5,  negRatio: 0.25 },
        "Part B": { pos: 2.0, neg: -0.5,  negRatio: 0.25 },
        "Part C": { pos: 4.0, neg: -1.32, negRatio: 0.33 }
      },
      years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
      subjects: [
        { id: "aptitude",      label: "Part A Aptitude",        file: "data/net/aptitude.js",      ready: false },
        { id: "physical",      label: "Geomorphology & Earth",  file: "data/net/physical.js",      ready: false },
        { id: "structural",    label: "Structural & Tectonics", file: "data/net/structural.js",    ready: false },
        { id: "mineralogy",    label: "Mineralogy & Geochem",   file: "data/net/mineralogy.js",    ready: false },
        { id: "petrology",     label: "Igneous & Metamorphic",  file: "data/net/petrology.js",     ready: false },
        { id: "sedimentary",   label: "Sedimentology",          file: "data/net/sedimentary.js",   ready: false },
        { id: "paleontology",  label: "Paleontology & Strat.",  file: "data/net/paleontology.js",  ready: false },
        { id: "economic",      label: "Economic Geology",       file: "data/net/economic.js",      ready: false },
        { id: "hydrogeology",  label: "Hydrogeology & Engg.",   file: "data/net/hydrogeology.js",  ready: false },
        { id: "geophysics",    label: "Geophysics",             file: "data/net/geophysics.js",    ready: false },
        { id: "ocean_atmos",   label: "Ocean & Atmosphere",     file: "data/net/ocean_atmos.js",   ready: false }
      ]
    },
    {
      id: "JAM",
      label: "IIT JAM",
      fullName: "IIT JAM Geology (GG)",
      // Official IIT JAM: Section A MCQ (+1/-1/3 or +2/-2/3), Section B MSQ (+2/0), Section C NAT (+1 or +2 / 0)
      scoring: {
        mcq:       { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        statement: { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        assertion: { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        match:     { pos: 2.0, neg: -0.6667, negRatio: 1 / 3 },
        msq:       { pos: 2.0, neg: 0 },
        nat:       { pos: 2.0, neg: 0 }
      },
      sectionScoring: {
        "Section A": { pos: 1.0, neg: -0.3333, negRatio: 1 / 3 },
        "Section B": { pos: 2.0, neg: 0 },
        "Section C": { pos: 2.0, neg: 0 }
      },
      years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
      subjects: [
        { id: "physical",     label: "Planet Earth & Geomorph.", file: "data/jam/physical.js",     ready: false },
        { id: "structural",   label: "Structural Geology",       file: "data/jam/structural.js",   ready: false },
        { id: "mineralogy",   label: "Mineralogy",               file: "data/jam/mineralogy.js",   ready: false },
        { id: "petrology",    label: "Igneous & Metamorphic",    file: "data/jam/petrology.js",    ready: false },
        { id: "sedimentary",  label: "Sedimentary Petrology",    file: "data/jam/sedimentary.js",  ready: false },
        { id: "paleontology", label: "Paleontology",             file: "data/jam/paleontology.js", ready: false },
        { id: "stratigraphy", label: "Stratigraphy",             file: "data/jam/stratigraphy.js", ready: false },
        { id: "economic",     label: "Economic Geology",         file: "data/jam/economic.js",     ready: false },
        { id: "applied",      label: "Applied & Hydrogeology",   file: "data/jam/applied.js",      ready: false }
      ]
    }
  ]
};

// ============================================================================
// GLOBAL MODULAR QUESTION DATABASE (Works offline via file:// and on Vercel)
// Backward-compatible: PYQ_DB.register(examId, subjectId, questions[, meta])
// Optional `meta.passages` maps `groupId` -> shared passage object automatically.
// ============================================================================
window.PYQ_DB = {
  _store: {},
  _passages: {},

  register(examId, subjectId, questions, meta = {}) {
    const key = `${examId}:${subjectId}`;
    const passageMap = (meta && meta.passages && typeof meta.passages === "object")
      ? meta.passages
      : {};
    this._passages[key] = passageMap;

    const seenUids = new Set();
    this._store[key] = (Array.isArray(questions) ? questions : []).map((q, idx) => {
      const sessionPart = q.session ? `_${String(q.session).replace(/\s+/g, "")}` : "";
      let uid = q.uid || `${examId}_${subjectId}_${q.year}${sessionPart}_${q.no}`;
      if (seenUids.has(uid)) {
        console.warn(`[PYQ_DB] Duplicate uid "${uid}" in ${key}; disambiguating with index ${idx}.`);
        uid = `${uid}_${idx}`;
      }
      seenUids.add(uid);

      const resolvedPassage = q.passage || (q.groupId ? passageMap[q.groupId] : undefined);
      const tags = Array.isArray(q.tags)
        ? q.tags.map((t) => String(t).trim()).filter(Boolean)
        : [];

      return {
        ...q,
        type: q.type || "mcq",
        status: q.status || "active",
        tags,
        ...(resolvedPassage ? { passage: resolvedPassage } : {}),
        exam: examId,
        subject: subjectId,
        uid
      };
    });
  },

  get(examId, subjectId) {
    return this._store[`${examId}:${subjectId}`] || null;
  },

  getByExam(examId) {
    return Object.entries(this._store)
      .filter(([k]) => k.startsWith(`${examId}:`))
      .flatMap(([, qs]) => qs);
  },

  getAllLoaded() {
    return Object.values(this._store).flat();
  },

  count(examId, subjectId) {
    if (examId && subjectId) return (this.get(examId, subjectId) || []).length;
    if (examId) return this.getByExam(examId).length;
    return this.getAllLoaded().length;
  }
};
