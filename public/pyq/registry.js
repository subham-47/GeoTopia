// ============================================================================
// GEO-PYQ STUDIO — EXAM, YEAR & SUBJECT REGISTRY
// To add a new subject file:
// 1. Place the .js file inside data/<exam>/<subject>.js
// 2. Set `ready: true` (or add the entry) below. No edits to engine.js needed!
// ============================================================================

window.PYQ_REGISTRY = {
  exams: [
    {
      id: "GSI",
      label: "UPSC GSI",
      fullName: "UPSC Combined Geo-Scientist Prelims (Paper II)",
      scoring: { mcq: { pos: 2.0, neg: -0.6667 }, statement: { pos: 2.0, neg: -0.6667 }, assertion: { pos: 2.0, neg: -0.6667 }, match: { pos: 2.0, neg: -0.6667 } },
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
      id: "NET",
      label: "CSIR NET",
      fullName: "CSIR NET Earth Sciences",
      scoring: { mcq: { pos: 2.0, neg: -0.5 }, statement: { pos: 4.0, neg: -1.0 }, match: { pos: 4.0, neg: -1.0 } },
      years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
      subjects: [
        { id: "sedimentary",  label: "Sedimentology",         file: "data/net/sedimentary.js",  ready: false },
        { id: "structural",   label: "Structural & Tectonics",file: "data/net/structural.js",   ready: false },
        { id: "mineralogy",   label: "Mineralogy & Geochem",  file: "data/net/mineralogy.js",   ready: false },
        { id: "geophysics",   label: "Geophysics",            file: "data/net/geophysics.js",   ready: false }
      ]
    },
    {
      id: "GATE",
      label: "GATE GG",
      fullName: "GATE Geology & Geophysics",
      scoring: { mcq: { pos: 2.0, neg: -0.6667 }, msq: { pos: 2.0, neg: 0 }, nat: { pos: 2.0, neg: 0 } },
      years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
      subjects: [
        { id: "sedimentary",  label: "Sedimentology",         file: "data/gate/sedimentary.js", ready: false },
        { id: "structural",   label: "Structural Geology",    file: "data/gate/structural.js",  ready: false },
        { id: "mineralogy",   label: "Mineralogy",            file: "data/gate/mineralogy.js",  ready: false },
        { id: "petrology",    label: "Igneous & Metamorphic", file: "data/gate/petrology.js",   ready: false },
        { id: "economic",     label: "Economic Geology",      file: "data/gate/economic.js",    ready: false },
        { id: "hydrogeology", label: "Hydrogeology",          file: "data/gate/hydrogeology.js",ready: false }
      ]
    },
    {
      id: "JAM",
      label: "IIT JAM",
      fullName: "IIT JAM Geology (GG)",
      scoring: { mcq: { pos: 2.0, neg: -0.6667 }, msq: { pos: 2.0, neg: 0 }, nat: { pos: 2.0, neg: 0 } },
      years: [2020, 2021, 2022, 2023, 2024, 2025, 2026],
      subjects: [
        { id: "sedimentary",  label: "Sedimentary Petrology", file: "data/jam/sedimentary.js",  ready: false },
        { id: "structural",   label: "Structural Geology",    file: "data/jam/structural.js",   ready: false },
        { id: "mineralogy",   label: "Mineralogy",            file: "data/jam/mineralogy.js",   ready: false },
        { id: "paleontology", label: "Paleontology",          file: "data/jam/paleontology.js", ready: false }
      ]
    }
  ]
};

// Global modular question database (works offline via file:// and online via GitHub/Vercel)
window.PYQ_DB = {
  _store: {},
  register(examId, subjectId, questions) {
    const key = `${examId}:${subjectId}`;
    this._store[key] = questions.map(q => ({
      ...q,
      exam: examId,
      subject: subjectId,
      uid: `${examId}_${subjectId}_${q.year}_${q.no}`
    }));
  },
  get(examId, subjectId) {
    return this._store[`${examId}:${subjectId}`] || null;
  },
  getAllLoaded() {
    return Object.values(this._store).flat();
  }
};
