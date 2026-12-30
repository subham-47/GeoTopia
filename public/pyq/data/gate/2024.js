/**
 * GeoPYQ Studio v5 — GATE Geology & Geophysics (GG1) 2024
 * Source: GG24.pdf (Organizing Institute: IISc Bengaluru) + Official Final Answer Key (GG-1)
 * Scope: GA (Q1–Q10) + Part A Common (Q11–Q26) + Part B1 Geology (Q27–Q65)
 * File: public/pyq/data/gate/2024.js
 */
window.PYQ_DB.register("GATE", "2024", [
  {
    year: 2024,
    no: 1,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "If ‘→’ denotes increasing order of intensity, then the meaning of the words\n[simmer → seethe → smolder] is analogous to [break → raze → ________ ].\n\nWhich one of the given options is appropriate to fill the blank?",
    options: {
      a: "obfuscate",
      b: "obliterate",
      c: "fracture",
      d: "fissure"
    },
    ans: "b",
    optionNotes: {
      a: "Means to confuse or obscure; unrelated to destruction.",
      b: "Means to destroy completely, escalating beyond 'break' and 'raze'.",
      c: "Similar to or milder than 'break'.",
      d: "A narrow crack; milder than 'raze'."
    },
    summary: "Just as simmer → seethe → smolder escalates in heat/anger intensity, break → raze → obliterate escalates to total destruction.",
    tags: ["General Aptitude", "Analytical", "Analogy"]
  },
  {
    year: 2024,
    no: 2,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "In a locality, the houses are numbered in the following way:\n\nThe house-numbers on one side of a road are consecutive odd integers starting from 301, while the house-numbers on the other side of the road are consecutive even numbers starting from 302. The total number of houses is the same on both sides of the road.\n\nIf the difference of the sum of the house-numbers between the two sides of the road is 27, then the number of houses on each side of the road is",
    options: {
      a: "27",
      b: "52",
      c: "54",
      d: "26"
    },
    ans: "a",
    optionNotes: {
      a: "Each opposite pair differs by $302 - 301 = 1$, so $n$ pairs yield a total difference of $n = 27$.",
      b: "Incorrect.",
      c: "Twice the count (both sides combined).",
      d: "Off by one."
    },
    summary: "Each pair of opposite houses differs by exactly $1$ ($302-301=1$, $304-303=1$, etc.). For $n$ houses on each side, the difference of sums is $n = 27$.",
    tags: ["General Aptitude", "Quantitative", "Arithmetic"]
  },
  {
    year: 2024,
    no: 3,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "For positive integers $p$ and $q$, with $\\frac{p}{q} \\neq 1$, $\\left(\\frac{p}{q}\\right)^{\\frac{p}{q}} = p^{\\left(\\frac{p}{q} - 1\\right)}$. Then,",
    options: {
      a: "$q^p = p^q$",
      b: "$q^p = p^{2q}$",
      c: "$\\sqrt{q} = \\sqrt{p}$",
      d: "$\\sqrt[p]{q} = \\sqrt[q]{p}$"
    },
    ans: "a",
    optionNotes: {
      a: "Rearranging $\\frac{p^{p/q}}{q^{p/q}} = \\frac{p^{p/q}}{p}$ gives $q^{p/q} = p \\implies q^p = p^q$.",
      b: "Incorrect exponent factor of 2.",
      c: "Violates $\\frac{p}{q} \\neq 1$.",
      d: "Swaps the roots ($q^{1/p} = p^{1/q}$ instead of $q^p = p^q$)."
    },
    summary: "Canceling $p^{p/q}$ from both sides gives $q^{-p/q} = p^{-1} \\implies q^{p/q} = p$. Raising both sides to the $q$-th power yields $q^p = p^q$.",
    tags: ["General Aptitude", "Quantitative", "Algebra & Series"]
  },
  {
    year: 2024,
    no: 4,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "Which one of the given options is a possible value of $x$ in the following sequence?\n\n$$3, 7, 15, x, 63, 127, 255$$",
    options: {
      a: "35",
      b: "40",
      c: "45",
      d: "31"
    },
    ans: "d",
    optionNotes: {
      a: "Does not fit $2^n - 1$ or $2a_{n-1} + 1$.",
      b: "Does not fit the pattern.",
      c: "Does not fit the pattern.",
      d: "$2^5 - 1 = 31$ (equivalently $15 \\times 2 + 1 = 31$)."
    },
    summary: "Each term follows $a_n = 2^{n+1} - 1$ (or $a_n = 2a_{n-1} + 1$), giving $x = 2(15) + 1 = 31$ (verified by $2(31) + 1 = 63$).",
    tags: ["General Aptitude", "Quantitative", "Algebra & Series"]
  },
  {
    year: 2024,
    no: 5,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "On a given day, how many times will the second-hand and the minute-hand of a clock cross each other during the clock time 12:05:00 hours to 12:55:00 hours?",
    options: {
      a: "51",
      b: "49",
      c: "50",
      d: "55"
    },
    ans: "c",
    optionNotes: {
      a: "Overcounts by 1.",
      b: "Undercounts by 1.",
      c: "The second hand crosses the minute hand once every minute between 12:05:00 and 12:55:00, giving $55 - 5 = 50$ crossings.",
      d: "Counts from 12:00 rather than 12:05."
    },
    summary: "From 12:05:00 to 12:55:00 is 50 minutes. The second hand overtakes the minute hand once inside each 1-minute interval, producing exactly 50 crossings.",
    tags: ["General Aptitude", "Quantitative", "Arithmetic"]
  },
  {
    year: 2024,
    no: 6,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "In the given text, the blanks are numbered (i)–(iv). Select the best match for all the blanks.\n\nFrom the ancient Athenian arena to the modern Olympic stadiums, athletics ___(i)___ the potential for a spectacle. The crowd ___(ii)___ with bated breath as the Olympian artist twists his body, stretching the javelin behind him. Twelve strides in, he begins to cross-step. Six cross-steps ___(iii)___ in an abrupt stop on his left foot. As his body ___(iv)___ like a door turning on a hinge, the javelin is launched skyward at a precise angle.",
    options: {
      a: "(i) hold   (ii) waits   (iii) culminates   (iv) pivot",
      b: "(i) holds   (ii) wait   (iii) culminates   (iv) pivot",
      c: "(i) hold   (ii) wait   (iii) culminate   (iv) pivots",
      d: "(i) holds   (ii) waits   (iii) culminate   (iv) pivots"
    },
    ans: "d",
    optionNotes: {
      a: "Subject-verb mismatch on (i), (iii), and (iv).",
      b: "Subject-verb mismatch on (ii), (iii), and (iv).",
      c: "Subject-verb mismatch on (i) and (ii).",
      d: "Singular: athletics holds, crowd waits, body pivots; plural: six cross-steps culminate."
    },
    summary: "Agreement requires singular verbs for 'athletics' (holds), 'the crowd' (waits), and 'his body' (pivots), and a plural verb for 'six cross-steps' (culminate).",
    tags: ["General Aptitude", "Verbal", "Grammar"]
  },
  {
    year: 2024,
    no: 7,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Three distinct sets of indistinguishable twins are to be seated at a circular table that has 8 identical chairs. Unique seating arrangements are defined by the relative positions of the people.\n\nHow many unique seating arrangements are possible such that each person is sitting next to their twin?",
    options: {
      a: "12",
      b: "14",
      c: "10",
      d: "28"
    },
    ans: "a",
    optionNotes: {
      a: "Treating each pair as one unit plus 2 identical empty chairs gives 5 items in a circle: $\\frac{(5-1)!}{2!} = \\frac{24}{2} = 12$.",
      b: "Incorrect.",
      c: "Incorrect.",
      d: "Incorrect."
    },
    summary: "Each indistinguishable twin pair acts as 1 inseparable block. Arranging 3 distinct blocks and 2 identical empty chairs around a circle yields $\\frac{(5-1)!}{2!} = 12$ unique seating arrangements.",
    tags: ["General Aptitude", "Quantitative", "Statistics & Probability"]
  },
  {
    year: 2024,
    no: 8,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "The chart given below compares the Installed Capacity (MW) of four power generation technologies, T1, T2, T3, and T4, and their Electricity Generation (MWh) in a time of 1000 hours (h).\n\nThe Capacity Factor of a power generation technology is:\n\n$$\\text{Capacity Factor} = \\frac{\\text{Electricity Generation (MWh)}}{\\text{Installed Capacity (MW)} \\times 1000\\text{ (h)}}$$\n\nWhich one of the given technologies has the highest Capacity Factor?",
    media: {
      src: "assets/gate/2024/q08.webp",
      alt: "Dual-axis chart comparing Installed Capacity (MW) bars and Electricity Generation (MWh) crosses for technologies T1, T2, T3, and T4"
    },
    options: {
      a: "T1",
      b: "T2",
      c: "T3",
      d: "T4"
    },
    ans: "a",
    optionNotes: {
      a: "T1: $\\frac{10000}{20 \\times 1000} = 0.50$ (highest).",
      b: "T2: $\\frac{9000}{30 \\times 1000} = 0.30$.",
      c: "T3: $\\frac{7000}{15 \\times 1000} = 0.47$.",
      d: "T4: $\\frac{12000}{40 \\times 1000} = 0.30$."
    },
    summary: "Computing Capacity Factor for each technology gives T1 = 0.50, T2 = 0.30, T3 = 0.47, and T4 = 0.30, so T1 is highest.",
    tags: ["General Aptitude", "Quantitative", "Data Interpretation"]
  },
  {
    year: 2024,
    no: 9,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "In the $4 \\times 4$ array shown below, each cell of the first three columns has either a cross (X) or a number, as per the given rule.\n\n**Rule:** The number in a cell represents the count of crosses around its immediate neighboring cells (left, right, top, bottom, diagonals).\n\nAs per this rule, the **maximum** number of crosses possible in the empty column is",
    media: {
      src: "assets/gate/2024/q09.webp",
      alt: "4x4 grid with first three columns filled (row 1: 1,1,2; row 2: 2,X,3; row 3: 2,X,4; row 4: 1,2,X) and empty fourth column"
    },
    options: {
      a: "0",
      b: "1",
      c: "2",
      d: "3"
    },
    ans: "c",
    optionNotes: {
      a: "Impossible because column 3 cells each still need 1 neighboring X in column 4.",
      b: "Valid placement exists (e.g., row 2 or 3) but is not the maximum.",
      c: "Placing X at row 1 col 4 and row 4 col 4 satisfies all three constraints (2, 3, 4) simultaneously.",
      d: "Any third X in column 4 violates the count in at least one cell of column 3."
    },
    summary: "Cells (1,3)=2, (2,3)=3, and (3,3)=4 each require exactly 1 additional X from column 4. Placing crosses in (1,4) and (4,4) satisfies all three simultaneously, so the maximum is 2.",
    tags: ["General Aptitude", "Analytical", "Logic"]
  },
  {
    year: 2024,
    no: 10,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "During a half-moon phase, the Earth-Moon-Sun form a right triangle. If the Moon-Earth-Sun angle at this half-moon phase is measured to be $89.85^\\circ$, the ratio of the Earth-Sun and Earth-Moon distances is closest to",
    options: {
      a: "328",
      b: "382",
      c: "238",
      d: "283"
    },
    ans: "b",
    optionNotes: {
      a: "Incorrect rounding/calculation.",
      b: "$\\frac{d_{ES}}{d_{EM}} = \\frac{1}{\\cos(89.85^\\circ)} = \\frac{1}{0.002618} \\approx 381.97 \\approx 382$.",
      c: "Incorrect.",
      d: "Incorrect."
    },
    summary: "With the right angle at the Moon, $\\cos(89.85^\\circ) = \\frac{d_{EM}}{d_{ES}}$, giving $\\frac{d_{ES}}{d_{EM}} = \\sec(89.85^\\circ) \\approx 382$.",
    tags: ["General Aptitude", "Quantitative", "Geometry"]
  },
  {
    year: 2024,
    no: 11,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "The Earth’s magnetic field originates from convection in which one of the following layers?",
    options: {
      a: "Inner core",
      b: "Outer core",
      c: "Lithosphere",
      d: "Asthenosphere"
    },
    ans: "b",
    optionNotes: {
      a: "Solid Fe–Ni alloy; does not sustain liquid convection.",
      b: "Convection of liquid metallic Fe–Ni in the outer core drives the geodynamo.",
      c: "Rigid silicate outer shell.",
      d: "Ductile silicate mantle layer; not electrically conductive enough to generate the main geomagnetic field."
    },
    summary: "Earth's main magnetic field is generated by thermally and compositionally driven convection of electrically conducting liquid Fe–Ni in the outer core (the geodynamo).",
    tags: ["Earth & Planetary System", "Earth Interior", "Geomagnetism"]
  },
  {
    year: 2024,
    no: 12,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Which one of the following logging tools is used to measure the diameter of a borehole?",
    options: {
      a: "Sonic",
      b: "Density",
      c: "Neutron",
      d: "Caliper"
    },
    ans: "d",
    optionNotes: {
      a: "Measures acoustic travel time (slowness).",
      b: "Measures electron/bulk density.",
      c: "Measures hydrogen index (apparent porosity).",
      d: "Mechanical spring-loaded arms directly record borehole diameter and washouts."
    },
    summary: "The caliper log uses articulated arms pressed against the borehole wall to continuously measure borehole diameter and detect caving or mudcake buildup.",
    tags: ["Geophysical Prospecting", "Methods", "Well Logging"]
  },
  {
    year: 2024,
    no: 13,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "The given figure depicts an array used in DC resistivity surveys, where the current electrodes are denoted by C1 and C2, and potential electrodes by P1 and P2. If all the electrodes are equally spaced, then the given array corresponds to which one of the following configurations?",
    media: {
      src: "assets/gate/2024/q13.webp",
      alt: "Linear DC resistivity electrode array ordered C1, C2, P1, P2 with equal spacing"
    },
    options: {
      a: "Wenner",
      b: "Schlumberger",
      c: "Dipole–Dipole",
      d: "Pole–Pole"
    },
    ans: "c",
    optionNotes: {
      a: "Ordered C1–P1–P2–C2 with equal spacing.",
      b: "Ordered C1–P1–P2–C2 with small central P1–P2 spacing.",
      c: "Current pair (C1–C2) is separated from potential pair (P1–P2) in the sequence C1–C2–P1–P2.",
      d: "Places one current and one potential electrode at infinity."
    },
    summary: "An inline array with the current dipole (C1–C2) placed beside the potential dipole (P1–P2) in equal spacing defines the dipole–dipole configuration.",
    tags: ["Geophysical Prospecting", "Methods", "Electrical"]
  },
  {
    year: 2024,
    no: 14,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Which one of the following is an ultramafic rock?",
    options: {
      a: "Granite",
      b: "Gabbro",
      c: "Dunite",
      d: "Basalt"
    },
    ans: "c",
    optionNotes: {
      a: "Felsic plutonic rock.",
      b: "Mafic plutonic rock.",
      c: "Ultramafic plutonic rock containing $>90\\%$ olivine.",
      d: "Mafic volcanic rock."
    },
    summary: "Dunite is a coarse-grained ultramafic rock composed of more than 90% olivine.",
    tags: ["Igneous Petrology", "Igneous Rocks", "Classification"]
  },
  {
    year: 2024,
    no: 15,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Gold is being produced from which one of the following mines in India?",
    options: {
      a: "Baula",
      b: "Hutti",
      c: "Dariba",
      d: "Jaduguda"
    },
    ans: "b",
    optionNotes: {
      a: "Known for chromite and PGE mineralization (Odisha).",
      b: "Active major gold mine in the Hutti–Maski greenstone belt (Karnataka).",
      c: "Rajpura–Dariba is a Pb–Zn mine (Rajasthan).",
      d: "Uranium mine (Jharkhand)."
    },
    summary: "Hutti Gold Mines (Karnataka) is India's premier producing gold mine, hosted in the Dharwar Craton.",
    tags: ["Resource Geology", "Indian Resources", "Metallic Minerals"]
  },
  {
    year: 2024,
    no: 16,
    section: "Part A",
    marks: 1,
    type: "msq",
    q: "Which of the following hydrocarbon fields is/are located in the western offshore of India?",
    options: {
      a: "Tapti",
      b: "Lakwa",
      c: "Ravva",
      d: "Panna"
    },
    ans: ["a", "d"],
    optionNotes: {
      a: "Gas field in the Mumbai Offshore Basin (western offshore).",
      b: "Onshore oil field in Upper Assam Basin (northeastern India).",
      c: "Offshore oil/gas field in the Krishna–Godavari Basin (eastern offshore).",
      d: "Oil and gas field in the Mumbai Offshore Basin (western offshore)."
    },
    summary: "Tapti and Panna (along with Mukta) lie in India's western offshore (Mumbai Offshore Basin). Lakwa is onshore Assam, and Ravva is eastern offshore (KG Basin).",
    tags: ["Resource Geology", "Indian Resources", "Fuel Deposits"]
  },
  {
    year: 2024,
    no: 17,
    section: "Part A",
    marks: 1,
    type: "nat",
    q: "A cylindrical sample of granite (diameter $= 54.7$ mm; length $= 137$ mm) shows a linear relationship between axial stress and axial strain under uniaxial compression up to the peak stress level at which the specimen fails. If the uniaxial compressive strength of this sample is 200 MPa and the axial strain corresponding to this peak stress is 0.005, the Young’s modulus of the sample in GPa is _______ (in integer).",
    answerRanges: [[40, 40]],
    unit: "GPa",
    displayAns: "40",
    summary: "Formula: $E = \\frac{\\sigma}{\\varepsilon}$. Substituting $\\sigma = 200$ MPa and $\\varepsilon = 0.005$: $E = \\frac{200}{0.005} = 40{,}000$ MPa $= 40$ GPa.",
    tags: ["Engineering Geology & Hazards", "Rock & Soil Mechanics", "Engineering Properties"]
  },
  {
    year: 2024,
    no: 18,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "The given figure shows the ray path of a P–wave propagating through the Earth. Choose the CORRECT P–phase corresponding to the ray path.",
    media: {
      src: "assets/gate/2024/q18.webp",
      alt: "Cross-section of Earth showing a P-wave traveling from an earthquake focus through the mantle, refracting through the outer core, and emerging back through the mantle"
    },
    options: {
      a: "PcP",
      b: "PKP",
      c: "PPP",
      d: "PmP"
    },
    ans: "b",
    optionNotes: {
      a: "Reflected off the core–mantle boundary without entering the outer core.",
      b: "P in mantle → K (P-wave) refracted through the liquid outer core → P back through the mantle.",
      c: "P-wave reflected twice at the Earth's surface inside the mantle.",
      d: "P-wave reflected off the Moho discontinuity."
    },
    summary: "In seismic phase nomenclature, 'P' denotes a P-wave in the mantle and 'K' denotes a P-wave traversing the liquid outer core; thus the shown path is **PKP**.",
    tags: ["Earth & Planetary System", "Earth Interior", "Seismic Waves"]
  },
  {
    year: 2024,
    no: 19,
    section: "Part A",
    marks: 2,
    type: "match",
    q: "Match the geophysical methods in Group–I with their associated physical properties in Group–II.",
    list1Title: "Group–I",
    list1: {
      P: "Magnetic",
      Q: "Gravity",
      R: "Magnetotelluric",
      S: "Induced Polarization"
    },
    list2Title: "Group–II",
    list2: {
      1: "Chargeability",
      2: "Electrical conductivity",
      3: "Susceptibility",
      4: "Density"
    },
    options: {
      a: "P-3, Q-4, R-2, S-1",
      b: "P-3, Q-4, R-1, S-2",
      c: "P-4, Q-3, R-2, S-1",
      d: "P-2, Q-1, R-4, S-3"
    },
    ans: "a",
    optionNotes: {
      a: "Magnetic → Susceptibility (3); Gravity → Density (4); MT → Electrical conductivity (2); IP → Chargeability (1).",
      b: "Swaps MT and IP.",
      c: "Swaps Magnetic and Gravity.",
      d: "Mismatches all four."
    },
    summary: "Magnetic surveys sense susceptibility, gravity senses density, magnetotellurics senses electrical conductivity, and induced polarization senses chargeability.",
    tags: ["Geophysical Prospecting", "Methods", "Magnetic"]
  },
  {
    year: 2024,
    no: 20,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "The number of planes of symmetry in a tetrahedron is",
    options: {
      a: "9",
      b: "6",
      c: "4",
      d: "3"
    },
    ans: "b",
    optionNotes: {
      a: "9 is for a cube/octahedron (hexoctahedral class $4/m\\,\\bar{3}\\,2/m$).",
      b: "A regular tetrahedron (hextetrahedral class $\\bar{4}3m$) has 6 diagonal mirror planes, one containing each of its 6 edges.",
      c: "4 is the number of 3-fold rotation axes in a tetrahedron.",
      d: "3 is the number of $\\bar{4}$ axes."
    },
    summary: "A regular tetrahedron (point group $\\bar{4}3m$) possesses 6 mirror planes, each passing through one edge and the midpoint of the opposite edge.",
    tags: ["Crystallography & Mineralogy", "Crystallography", "Symmetry & Point Groups"]
  },
  {
    year: 2024,
    no: 21,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Which of the following Epochs belong(s) to the Quaternary Period?",
    options: {
      a: "Holocene",
      b: "Pleistocene",
      c: "Pliocene",
      d: "Miocene"
    },
    ans: ["a", "b"],
    optionNotes: {
      a: "Upper epoch of the Quaternary (0.0117 Ma–present).",
      b: "Lower epoch of the Quaternary (2.58–0.0117 Ma).",
      c: "Belongs to the Neogene Period.",
      d: "Belongs to the Neogene Period."
    },
    summary: "The Quaternary Period consists of two epochs: the Pleistocene and the Holocene. Miocene and Pliocene belong to the Neogene Period.",
    tags: ["Stratigraphy", "Stratigraphic Principles", "Time Scale & Dating"]
  },
  {
    year: 2024,
    no: 22,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Which one or more of the following minerals shows O:Si ratio of 4:1 in its silicate structure?",
    options: {
      a: "Olivine",
      b: "Quartz",
      c: "Diopside",
      d: "Albite"
    },
    ans: ["a"],
    optionNotes: {
      a: "Nesosilicate (isolated $[\\text{SiO}_4]^{4-}$ tetrahedra) has $\\text{O:Si} = 4:1$.",
      b: "Tectosilicate ($\\text{SiO}_2$) has $\\text{O:Si} = 2:1$.",
      c: "Inosilicate single-chain ($[\\text{SiO}_3]^{2-}$) has $\\text{O:Si} = 3:1$.",
      d: "Tectosilicate ($\\text{NaAlSi}_3\\text{O}_8$) has $\\text{O:Si} = 8:3$ (or $\\text{O:(Si+Al)} = 2:1$)."
    },
    summary: "Only olivine (nesosilicate with isolated $\\text{SiO}_4$ tetrahedra) has an O:Si ratio of 4:1.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Silicate Structure"]
  },
  {
    year: 2024,
    no: 23,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Which of the following rock structures is/are fold(s)?",
    options: {
      a: "Antiform",
      b: "Horst",
      c: "Syncline",
      d: "Synform"
    },
    ans: ["a", "c", "d"],
    optionNotes: {
      a: "Upward-closing fold (age unknown).",
      b: "Upthrown fault-bounded block, not a fold.",
      c: "Fold with younger strata in the core.",
      d: "Downward-closing fold (age unknown)."
    },
    summary: "Antiforms, synclines, and synforms are all fold structures; a horst is an extensional fault-bounded block.",
    tags: ["Structural Geology", "Structures", "Folds"]
  },
  {
    year: 2024,
    no: 24,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "Assume heat producing elements are uniformly distributed within a 16 km thick layer in the crust in a heat flow province. Given that the surface heat flow and reduced heat flow are 54 mW/m<sup>2</sup> and 22 mW/m<sup>2</sup>, respectively, the radiogenic heat production in the given crustal layer in $\\mu$W/m<sup>3</sup> is ___________ (in integer).",
    answerRanges: [[2, 2]],
    unit: "μW/m<sup>3</sup>",
    displayAns: "2",
    summary: "Formula: $q_s = q_0 + A \\cdot D \\implies A = \\frac{q_s - q_0}{D}$. Substituting $q_s = 54\\text{ mW/m}^2$, $q_0 = 22\\text{ mW/m}^2$, $D = 16\\text{ km} = 16{,}000\\text{ m}$: $A = \\frac{32 \\times 10^{-3}}{16 \\times 10^3} = 2 \\times 10^{-6}\\text{ W/m}^3 = 2\\,\\mu\\text{W/m}^3$.",
    tags: ["Earth & Planetary System", "Earth Interior", "Heat Flow"]
  },
  {
    year: 2024,
    no: 25,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "A confined aquifer with a uniform saturated thickness of 10 m has hydraulic conductivity of $10^{-2}$ cm/s. Considering a steady flow, the transmissivity of the aquifer in m<sup>2</sup>/day is _________________ (rounded off to one decimal place).",
    answerRanges: [[86.3, 86.5]],
    unit: "m<sup>2</sup>/day",
    displayAns: "86.4 (accepted: 86.3 to 86.5)",
    summary: "Convert $K = 10^{-2}\\text{ cm/s} = 10^{-4}\\text{ m/s} = 10^{-4} \\times 86{,}400 = 8.64\\text{ m/day}$. Transmissivity $T = K \\cdot b = 8.64 \\times 10 = 86.4\\text{ m}^2/\\text{day}$.",
    tags: ["Hydrogeology", "Aquifers", "Aquifer Properties"]
  },
  {
    year: 2024,
    no: 26,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "A current of 2 A passes through a cylindrical rod with uniform cross-sectional area of 4 m<sup>2</sup> and resistivity of 100 $\\Omega$-m. The magnitude of the electric field (E) measured along the length of the rod in V/m is _______________ (in integer).",
    answerRanges: [[50, 50]],
    unit: "V/m",
    displayAns: "50",
    summary: "Ohm's law in differential form: $E = \\rho J = \\rho \\frac{I}{A}$. Substituting $\\rho = 100\\,\\Omega\\text{-m}$, $I = 2\\text{ A}$, $A = 4\\text{ m}^2$: $E = 100 \\times \\frac{2}{4} = 50\\text{ V/m}$.",
    tags: ["Geophysical Prospecting", "Methods", "Electrical"]
  },
  {
    year: 2024,
    no: 27,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following lineations can be observed on a foliation with an attitude $210^\\circ, 40^\\circ\\text{ NW}$?",
    options: {
      a: "$40^\\circ \\rightarrow 300^\\circ$",
      b: "$40^\\circ \\rightarrow 040^\\circ$",
      c: "$40^\\circ \\rightarrow 220^\\circ$",
      d: "$40^\\circ \\rightarrow 350^\\circ$"
    },
    ans: "a",
    optionNotes: {
      a: "The dip direction perpendicular to strike $210^\\circ$ toward NW is $210^\\circ + 90^\\circ = 300^\\circ$; a down-dip lineation on the plane plunges $40^\\circ \\rightarrow 300^\\circ$.",
      b: "Opposite side (SE) of the strike line.",
      c: "Plunge cannot equal the true dip unless the trend equals the dip direction.",
      d: "Trend $350^\\circ$ cannot have a plunge equal to the plane's maximum true dip ($40^\\circ$)."
    },
    summary: "A lineation lying on a plane can have plunge equal to the true dip ($40^\\circ$) ONLY if it points directly down the true dip direction ($210^\\circ + 90^\\circ = 300^\\circ$).",
    tags: ["Structural Geology", "Structures", "Foliation & Lineation"]
  },
  {
    year: 2024,
    no: 28,
    section: "Part B1",
    marks: 1,
    type: "match",
    q: "Match the minerals in Group–I with the corresponding cleavage types in Group–II.",
    list1Title: "Group–I",
    list1: {
      P: "Diopside",
      Q: "Galena",
      R: "Calcite",
      S: "Fluorite"
    },
    list2Title: "Group–II",
    list2: {
      1: "Cubic",
      2: "Octahedral",
      3: "Prismatic",
      4: "Rhombohedral"
    },
    options: {
      a: "P-3, Q-2, R-4, S-1",
      b: "P-4, Q-3, R-1, S-2",
      c: "P-3, Q-1, R-4, S-2",
      d: "P-4, Q-1, R-2, S-3"
    },
    ans: "c",
    optionNotes: {
      a: "Swaps Galena (cubic) and Fluorite (octahedral).",
      b: "Mismatches all four.",
      c: "Diopside → Prismatic (3); Galena → Cubic (1); Calcite → Rhombohedral (4); Fluorite → Octahedral (2).",
      d: "Mismatches Diopside, Calcite, and Fluorite."
    },
    summary: "Classic cleavage types: diopside (prismatic, ~87°/93°), galena (cubic, 3 sets at 90°), calcite (rhombohedral, 3 sets not at 90°), and fluorite (octahedral, 4 sets).",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Physical Properties"]
  },
  {
    year: 2024,
    no: 29,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "The composition of which one of the following reservoirs closely matches with that of iron meteorites?",
    options: {
      a: "Primitive Mantle",
      b: "Earth’s Core",
      c: "Depleted Mantle",
      d: "Bulk Silicate Earth"
    },
    ans: "b",
    optionNotes: {
      a: "Silicate composition similar to chondrites minus core.",
      b: "Both iron meteorites and Earth's core are dominated by Fe–Ni metallic alloy.",
      c: "Silicate mantle depleted in incompatible elements.",
      d: "Equivalent to Primitive Mantle (silicate Earth without the core)."
    },
    summary: "Iron meteorites represent fragments of differentiated planetary cores composed primarily of Fe–Ni alloy, closely matching Earth's core.",
    tags: ["Geochemistry", "Cosmochemistry", "Meteorites"]
  },
  {
    year: 2024,
    no: 30,
    section: "Part B1",
    marks: 1,
    type: "match",
    q: "Match the microstructures in Group–I with their characteristics in Group–II.",
    list1Title: "Group–I",
    list1: {
      P: "Core–mantle",
      Q: "Decussate",
      R: "Spherulite",
      S: "Millipede"
    },
    list2Title: "Group–II",
    list2: {
      1: "Radiating fibrous aggregate of K-feldspar with or without quartz",
      2: "Large strained mineral grains surrounded by fine-grained, recrystallized grains",
      3: "Inclusion trails in a porphyroblast curves into the matrix foliation by developing concave outward pattern",
      4: "Randomly oriented mineral grains dominated by crystal faces, such as in sheet silicates"
    },
    options: {
      a: "P-2, Q-3, R-4, S-1",
      b: "P-3, Q-4, R-1, S-2",
      c: "P-2, Q-4, R-1, S-3",
      d: "P-4, Q-2, R-3, S-1"
    },
    ans: "c",
    optionNotes: {
      a: "Mismatches Q, R, and S.",
      b: "Swaps P and S.",
      c: "Core–mantle → (2); Decussate → (4); Spherulite → (1); Millipede → (3).",
      d: "Mismatches all four."
    },
    summary: "Core–mantle forms by dynamic recrystallization (2), decussate is randomly oriented euhedral/subhedral micas (4), spherulite is radiating fibrous feldspar/quartz (1), and millipede shows concave-outward inclusion trails (3).",
    tags: ["Metamorphic Petrology", "Metamorphic Rocks", "Textures & Structures"]
  },
  {
    year: 2024,
    no: 31,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one among the following is the least abundant sedimentary rock in the stratigraphic record?",
    options: {
      a: "Sandstone",
      b: "Limestone",
      c: "Conglomerate",
      d: "Shale"
    },
    ans: "c",
    optionNotes: {
      a: "Makes up roughly 15–25% of sedimentary rocks.",
      b: "Makes up roughly 10–20% of sedimentary rocks.",
      c: "Coarse-grained conglomerates account for only ~1% (least abundant) of the stratigraphic record.",
      d: "Most abundant sedimentary rock (~50–70%)."
    },
    summary: "In the global stratigraphic record, abundance decreases sharply as: shale/mudrock (~65%) > sandstone (~20%) > limestone/carbonate (~15%) >> conglomerate (~1%).",
    tags: ["Sedimentology", "Rocks & Basins", "Sedimentary Petrology"]
  },
  {
    year: 2024,
    no: 32,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following sequences of index minerals correctly represents the order of increasing metamorphic grade during regional metamorphism of siliceous dolomitic limestones?",
    options: {
      a: "Tremolite → Diopside → Talc",
      b: "Diopside → Tremolite → Forsterite",
      c: "Talc → Tremolite → Diopside",
      d: "Talc → Forsterite → Tremolite"
    },
    ans: "c",
    optionNotes: {
      a: "Wrongly places talc at the highest grade.",
      b: "Wrongly places diopside below tremolite.",
      c: "Classic progressive sequence in siliceous dolomites: Talc → Tremolite → Diopside (→ Forsterite → Periclase).",
      d: "Wrongly places forsterite below tremolite."
    },
    summary: "During progressive metamorphism of siliceous dolomitic limestones, index minerals appear in the order: Talc → Tremolite → Diopside → Forsterite → Periclase.",
    tags: ["Metamorphic Petrology", "Metamorphic Processes", "Impure Carbonate"]
  },
  {
    year: 2024,
    no: 33,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one among the following is the oldest horse genus?",
    options: {
      a: "Orohippus",
      b: "Mesohippus",
      c: "Merychippus",
      d: "Pliohippus"
    },
    ans: "a",
    optionNotes: {
      a: "Eocene (~50–45 Ma), the oldest among the four choices.",
      b: "Oligocene (~40–30 Ma).",
      c: "Miocene (~17–11 Ma).",
      d: "Miocene–Pliocene (~15–6 Ma)."
    },
    summary: "From oldest to youngest, these horse genera evolved as: *Orohippus* (Eocene) → *Mesohippus* (Oligocene) → *Merychippus* (Miocene) → *Pliohippus* (Miocene–Pliocene).",
    tags: ["Paleontology", "Fossil Groups", "Vertebrates"]
  },
  {
    year: 2024,
    no: 34,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "The measured plate velocity is maximum (in International Terrestrial Reference Frame) at which one of the following locations on the Indian Plate?",
    options: {
      a: "Leh",
      b: "Delhi",
      c: "Bengaluru",
      d: "Maldives"
    },
    ans: "d",
    optionNotes: {
      a: "Northernmost and closest to the Indian Plate's Euler pole; slowest velocity.",
      b: "Intermediate north–south position.",
      c: "Faster than Delhi and Leh, slower than Maldives.",
      d: "Southernmost location, farthest from the Indian Plate's Euler rotation pole (which lies to the NW), giving maximum linear speed ($v = \\omega R \\sin\\theta$)."
    },
    summary: "Linear velocity on a rigid tectonic plate increases with angular distance from its Euler pole ($v = \\omega R \\sin\\theta$). Because the Indian Plate's Euler pole lies to the northwest, the southernmost site (Maldives) moves fastest.",
    tags: ["Tectonics", "Plate Motion", "Plate Motion Numericals"]
  },
  {
    year: 2024,
    no: 35,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following textures is called the chalcopyrite disease?",
    options: {
      a: "Chalcopyrite blebs in sphalerite",
      b: "Sphalerite stars in chalcopyrite",
      c: "Chalcopyrite lamellae in bornite",
      d: "Bornite lamellae in chalcopyrite"
    },
    ans: "a",
    optionNotes: {
      a: "Tiny dispersed blebs/emulsions of chalcopyrite inside sphalerite define classic 'chalcopyrite disease' (typically formed by replacement).",
      b: "Exsolution texture known as 'sphalerite stars'.",
      c: "Exsolution lamellae texture, not chalcopyrite disease.",
      d: "Exsolution lamellae texture."
    },
    summary: "'Chalcopyrite disease' refers specifically to minute dispersed blebs/dustings of chalcopyrite hosted within sphalerite, formed mainly by replacement of Fe-bearing sphalerite by Cu-bearing hydrothermal fluids.",
    tags: ["Resource Geology", "Ore Basics", "Ore Mineralogy"]
  },
  {
    year: 2024,
    no: 36,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following is the correct arrangement of volcanics from the oldest to the youngest?",
    options: {
      a: "Bijli → Rajmahal → Malani → Deccan",
      b: "Malani → Bijli → Deccan → Rajmahal",
      c: "Bijli → Malani → Rajmahal → Deccan",
      d: "Malani → Rajmahal → Bijli → Deccan"
    },
    ans: "c",
    optionNotes: {
      a: "Wrongly places Malani (~750 Ma) after Rajmahal (~117 Ma).",
      b: "Wrongly places Bijli (~2.5 Ga) after Malani and Deccan after Rajmahal.",
      c: "Correct: Bijli Rhyolite (~2.5 Ga, Paleoproterozoic) → Malani Igneous Suite (~750 Ma, Neoproterozoic) → Rajmahal Traps (~117 Ma, Early Cretaceous) → Deccan Traps (~66 Ma, Late Cretaceous).",
      d: "Wrongly places Bijli after Rajmahal."
    },
    summary: "Ages from oldest to youngest: Bijli (~2.5 Ga) → Malani (~750 Ma) → Rajmahal (~117 Ma) → Deccan (~66 Ma).",
    tags: ["Stratigraphy", "Indian Stratigraphy", "Peninsular"]
  },
  {
    year: 2024,
    no: 37,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following types of deposits is/are formed by fractional crystallization of magma?",
    options: {
      a: "Komatiite hosted Ni–Cu",
      b: "Peridotite hosted Cr",
      c: "Leucogranite hosted U",
      d: "Anorthosite hosted Ti–Fe"
    },
    ans: ["b", "d"],
    optionNotes: {
      a: "Formed primarily by liquid immiscibility of sulfide melts from ultramafic komatiitic magma.",
      b: "Chromite cumulates form directly by early fractional crystallization and settling.",
      c: "U concentrates in late residual/hydrothermal melts rather than cumulate fractional crystallization.",
      d: "Ilmenite–magnetite (Ti–Fe) ores form as late magmatic cumulates/residual oxide liquids in massif-type anorthosites."
    },
    summary: "Peridotite-hosted chromite and anorthosite-hosted Ti–Fe oxide deposits form via fractional crystallization and cumulate accumulation; komatiite Ni–Cu forms via sulfide liquid immiscibility.",
    tags: ["Resource Geology", "Ore Genesis", "Magmatic"]
  },
  {
    year: 2024,
    no: 38,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following sedimentary basins is/are producing hydrocarbon commercially?",
    options: {
      a: "Ganga",
      b: "Krishna–Godavari",
      c: "Kerala–Konkan",
      d: "Cauvery"
    },
    ans: ["b", "d"],
    optionNotes: {
      a: "Category III/IV frontier basin; no commercial hydrocarbon production.",
      b: "Major producing basin on India's eastern coast/offshore (Category I).",
      c: "Frontier/prospective basin without established commercial production.",
      d: "Commercially producing Category I basin in Tamil Nadu and adjacent offshore."
    },
    summary: "Among India's Category I commercially producing basins listed here, Krishna–Godavari and Cauvery produce oil and gas commercially.",
    tags: ["Resource Geology", "Indian Resources", "Fuel Deposits"]
  },
  {
    year: 2024,
    no: 39,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following bivalves is/are swimmers?",
    options: {
      a: "Aspergillum",
      b: "Lima",
      c: "Tellina",
      d: "Pecten"
    },
    ans: ["b", "d"],
    optionNotes: {
      a: "Tubiculous, burrowing/cemented 'watering-pot' bivalve.",
      b: "Capable of active swimming by clapping valves and waving tentacles.",
      c: "Deep/shallow infaunal deposit-feeding burrower.",
      d: "Classic active swimmer (scallop) propelling itself by jetting water through rapid valve clapping."
    },
    summary: "*Lima* and *Pecten* (scallops) are free-swimming bivalves that propel themselves by clapping their valves together.",
    tags: ["Paleontology", "Principles", "Paleoecology"]
  },
  {
    year: 2024,
    no: 40,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following structures is/are associated with duplexes in fold–thrust belts?",
    options: {
      a: "Roof thrust",
      b: "Floor thrust",
      c: "Imbricate fan",
      d: "Horses"
    },
    ans: ["a", "b", "d"],
    optionNotes: {
      a: "Upper bounding fault of a duplex system.",
      b: "Lower basal detachment fault of a duplex system.",
      c: "Imbricate fans splay upward without rejoining a roof thrust, distinguishing them from duplexes.",
      d: "Fault-bounded lozenge-shaped rock slices stacked between the floor and roof thrusts."
    },
    summary: "A thrust duplex consists of stacked fault-bounded **horses** enclosed between a lower **floor thrust** and an upper **roof thrust**.",
    tags: ["Structural Geology", "Structures", "Shear Zones & Thrusts"]
  },
  {
    year: 2024,
    no: 41,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following statements is/are CORRECT ?",
    options: {
      a: "Karst topography is formed in limestone terrains",
      b: "Fjords are formed by aeolian activities",
      c: "Oxbow lakes are formed in fluvial environments",
      d: "Ventifacts are formed by glaciers"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Dissolution of soluble carbonate rocks (limestone/dolomite) creates karst landforms.",
      b: "Incorrect; fjords are drowned glacial U-shaped valleys.",
      c: "Abandoned meander loops cut off in mature fluvial floodplains form oxbow lakes.",
      d: "Incorrect; ventifacts are wind-abraded (aeolian) pebbles/rocks."
    },
    summary: "Karst topography develops by limestone dissolution and oxbow lakes form on meandering river floodplains. Fjords are glacial and ventifacts are aeolian.",
    tags: ["Geomorphology", "Geomorphic Processes", "Fluvial"]
  },
  {
    year: 2024,
    no: 42,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "Consider the solubility product of barite ($\\text{BaSO}_4$) at $25\\,^\\circ\\text{C}$ and 1 bar to be $10^{-10}$. If the activities of $\\text{Ba}^{2+}$ and $\\text{SO}_4^{2-}$ ions are $0.5 \\times 10^{-5}$ and $10^{-X}$, respectively, then the absolute value of ‘$X$’ is ________ (rounded off to one decimal place).",
    answerRanges: [[4.6, 4.8]],
    displayAns: "4.7 (accepted: 4.6 to 4.8)",
    summary: "$K_{sp} = a_{\\text{Ba}^{2+}} \\cdot a_{\\text{SO}_4^{2-}} \\implies 10^{-10} = (0.5 \\times 10^{-5})(10^{-X}) \\implies 10^{-X} = 2 \\times 10^{-5} \\implies X = -\\log_{10}(2 \\times 10^{-5}) = 4.699 \\approx 4.7$.",
    tags: ["Geochemistry", "Aqueous Geochemistry", "Water Chemistry"]
  },
  {
    year: 2024,
    no: 43,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "The support pressure of 20 kPa is required to stabilize the loose blocks of the Excavation Disturbed Zone (EDZ) at the crown of a circular tunnel with horizontal axis. The EDZ is to be stabilized by inserting rock bolts vertically into the roof. If the working capacity of a bolt is 160 kN, the area of the roof supported by a single bolt in m<sup>2</sup> is ____________ (in integer).",
    answerRanges: [[8, 8]],
    unit: "m<sup>2</sup>",
    displayAns: "8",
    summary: "Formula: $A = \\frac{F}{P}$. Substituting bolt capacity $F = 160$ kN and required support pressure $P = 20\\text{ kPa} = 20\\text{ kN/m}^2$: $A = \\frac{160}{20} = 8\\text{ m}^2$.",
    tags: ["Engineering Geology & Hazards", "Engineering Structures", "Tunnels"]
  },
  {
    year: 2024,
    no: 44,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "The areas of drainage basins A and B are 25 km<sup>2</sup> and 50 km<sup>2</sup>, respectively. The total length of drainages of all orders in basin A is 20 km. If both the basins have the same drainage density, the total length of drainages of all orders in basin B in km is _____________ (in integer).",
    answerRanges: [[40, 40]],
    unit: "km",
    displayAns: "40",
    summary: "Drainage density $D_d = \\frac{L_A}{A_A} = \\frac{20}{25} = 0.8\\text{ km/km}^2$. Since $D_d$ is identical, $L_B = D_d \\cdot A_B = 0.8 \\times 50 = 40$ km.",
    tags: ["Geomorphology", "Geomorphic Processes", "Fluvial"]
  },
  {
    year: 2024,
    no: 45,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the stratigraphic units in Group–I with the sedimentary basins in Group–II.",
    list1Title: "Group–I",
    list1: {
      P: "Ramgundam Sandstone",
      Q: "Raipur Formation",
      R: "Bagalkot Group",
      S: "Sonia Sandstone"
    },
    list2Title: "Group–II",
    list2: {
      1: "Chhattisgarh",
      2: "Kaladgi",
      3: "Marwar",
      4: "Godavari"
    },
    options: {
      a: "P-2, Q-1, R-4, S-3",
      b: "P-4, Q-1, R-2, S-3",
      c: "P-4, Q-3, R-2, S-1",
      d: "P-1, Q-4, R-3, S-2"
    },
    ans: "b",
    optionNotes: {
      a: "Swaps Ramgundam and Bagalkot.",
      b: "Ramgundam Sandstone → Godavari (4); Raipur Fm → Chhattisgarh (1); Bagalkot Group → Kaladgi (2); Sonia Sandstone → Marwar (3).",
      c: "Swaps Raipur and Sonia.",
      d: "Mismatches all four."
    },
    summary: "Proterozoic Purana/Neoproterozoic Indian basins: Ramgundam (Godavari), Raipur (Chhattisgarh), Bagalkot (Kaladgi), and Sonia Sandstone (Marwar Supergroup).",
    tags: ["Stratigraphy", "Indian Stratigraphy", "Peninsular"]
  },
  {
    year: 2024,
    no: 46,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following openings is a type of decline in underground mines?",
    options: {
      a: "Crosscut",
      b: "Winze",
      c: "Spiral tunnel",
      d: "Drift"
    },
    ans: "c",
    optionNotes: {
      a: "Horizontal opening driven perpendicular to the orebody strike.",
      b: "Vertical/steeply inclined opening driven downward between two levels.",
      c: "A helical/spiral ramp driven downward from surface or level to level is a standard mine decline.",
      d: "Horizontal opening driven parallel to the orebody strike."
    },
    summary: "A spiral tunnel (helical ramp) is an inclined vehicular decline used for access and haulage in underground mines.",
    tags: ["Resource Geology", "Exploration & Mining", "Mining Methods"]
  },
  {
    year: 2024,
    no: 47,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following optic signs is CORRECT for a mineral with the given centered optic axis figure?",
    media: {
      src: "assets/gate/2024/q47.webp",
      alt: "Centered biaxial optic axis interference figure showing a single curved isogyre, gypsum plate slow direction arrow, Add (blue) on the convex side, and Subtract (yellow) on the concave side"
    },
    options: {
      a: "Uniaxial positive",
      b: "Biaxial positive",
      c: "Uniaxial negative",
      d: "Biaxial negative"
    },
    ans: "b",
    optionNotes: {
      a: "A uniaxial figure shows a cross (two intersecting isogyres), not a single curved isogyre.",
      b: "A single curved isogyre identifies a biaxial optic axis figure; blue (addition) on the convex side and yellow (subtraction) on the concave side relative to the slow direction indicate optically positive.",
      c: "Incorrect; the figure is biaxial.",
      d: "Opposite color arrangement (would show yellow on convex side and blue on concave side)."
    },
    summary: "The single curved isogyre confirms a **biaxial** optic axis figure. With addition (blue) on the convex side and subtraction (yellow) on the concave side of the isogyre, the mineral is **biaxial positive**.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Optical Properties"]
  },
  {
    year: 2024,
    no: 48,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the following invertebrates in Group–I with their morphological features in Group–II.",
    list1Title: "Group–I",
    list1: {
      P: "Trilobite",
      Q: "Brachiopod",
      R: "Bivalve",
      S: "Echinoid"
    },
    list2Title: "Group–II",
    list2: {
      1: "Periproct",
      2: "Hypostome",
      3: "Deltidial plate",
      4: "Lunule"
    },
    options: {
      a: "P-2, Q-4, R-1, S-3",
      b: "P-2, Q-3, R-4, S-1",
      c: "P-4, Q-3, R-1, S-2",
      d: "P-3, Q-2, R-4, S-1"
    },
    ans: "b",
    optionNotes: {
      a: "Mismatches Q, R, and S.",
      b: "Trilobite → Hypostome (2); Brachiopod → Deltidial plate (3); Bivalve → Lunule (4); Echinoid → Periproct (1).",
      c: "Swaps P and R, and R and S.",
      d: "Swaps P and Q."
    },
    summary: "Diagnostic features: hypostome (trilobite ventral mouthplate), deltidial plate (brachiopod), lunule (bivalve anterior depression), and periproct (echinoid anal area).",
    tags: ["Paleontology", "Fossil Groups", "Invertebrates"]
  },
  {
    year: 2024,
    no: 49,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "During high-temperature metamorphism of pelites, which one of the following mineral reactions represents the second sillimanite isograd?",
    options: {
      a: "$\\text{Muscovite} + \\text{Quartz} = \\text{Sillimanite} + \\text{K-feldspar} + \\text{H}_2\\text{O}$",
      b: "$\\text{Staurolite} + \\text{Quartz} = \\text{Garnet} + \\text{Sillimanite} + \\text{H}_2\\text{O}$",
      c: "$\\text{Staurolite} + \\text{Muscovite} + \\text{Quartz} = \\text{Garnet} + \\text{Biotite} + \\text{Sillimanite} + \\text{H}_2\\text{O}$",
      d: "$\\text{Kyanite} = \\text{Sillimanite}$"
    },
    ans: "a",
    optionNotes: {
      a: "Breakdown of muscovite + quartz to sillimanite + K-feldspar + H₂O defines the classic second sillimanite (K-feldspar–sillimanite) isograd.",
      b: "High-temperature staurolite breakdown reaction.",
      c: "Staurolite-out reaction near the first sillimanite zone.",
      d: "Polymorphic transition marking the first sillimanite isograd."
    },
    summary: "The **second sillimanite isograd** (K-feldspar–sillimanite zone) is marked by the dehydration breakdown of muscovite in the presence of quartz: $\\text{Ms} + \\text{Qtz} = \\text{Sil} + \\text{Kfs} + \\text{H}_2\\text{O}$.",
    tags: ["Metamorphic Petrology", "Metamorphic Processes", "Pelitic"]
  },
  {
    year: 2024,
    no: 50,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following represents deviatoric stress in a 2D stress Mohr Circle?",
    options: {
      a: "Radius",
      b: "Center",
      c: "Pole",
      d: "Diameter"
    },
    ans: "a",
    optionNotes: {
      a: "In 2D, mean stress is $\\sigma_m = (\\sigma_1+\\sigma_3)/2$ (center), and the principal deviatoric stresses are $\\pm(\\sigma_1-\\sigma_3)/2$, which equals the radius of the Mohr circle.",
      b: "Center represents mean (hydrostatic/isotropic) stress.",
      c: "Pole is used to determine plane orientations.",
      d: "Diameter represents differential stress ($\\sigma_1 - \\sigma_3$)."
    },
    summary: "On a 2D stress Mohr circle, the **center** gives the mean stress $(\\sigma_1+\\sigma_3)/2$, the **diameter** gives the differential stress $(\\sigma_1-\\sigma_3)$, and the **radius** equals the magnitude of the deviatoric stress $(\\sigma_1-\\sigma_3)/2$ (as well as $\\tau_{\\max}$).",
    tags: ["Structural Geology", "Rock Mechanics", "Mohr Circle"]
  },
  {
    year: 2024,
    no: 51,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "In the fold profile section shown in the figure, 1 and 3 are the oldest and the youngest stratigraphic units, respectively. Which one of the following fold descriptions CORRECTLY matches the asymmetric fold shown in the given figure?",
    media: {
      src: "assets/gate/2024/q51.webp",
      alt: "Asymmetric upward-closing fold profile (W to E) with oldest layer 1 on the outside, youngest layer 3 in the core, and axial trace dipping steeply westward"
    },
    options: {
      a: "Antiform facing east",
      b: "Synform facing east",
      c: "Antiform facing west",
      d: "Synform facing west"
    },
    ans: "c",
    optionNotes: {
      a: "Gets the fold form right (antiform), but reverses the younging/facing direction.",
      b: "Downward-closing would be a synform; this fold closes upward.",
      c: "Closes upward (**antiform**) and the younging direction along the axial trace (from oldest 1 to youngest 3) points downward and **west**.",
      d: "Incorrectly calls an upward-closing fold a synform."
    },
    summary: "A fold closing upward is an **antiform**; its **facing** is the younging direction along the axial plane in the hinge (from 1 to 3), which points downward and westward → **antiform facing west**.",
    tags: ["Structural Geology", "Structures", "Folds"]
  },
  {
    year: 2024,
    no: 52,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "If ‘X’ represents the initial composition of a melt, which one of the trends indicated by arrows in the schematic diagram corresponds to the evolution of the residual melt composition during crystallization of diopside?",
    media: {
      src: "assets/gate/2024/q52.webp",
      alt: "Variation plot of CaO/Al2O3 (y-axis) vs MgO (x-axis) with initial melt X and four arrow trends I (up-left), II (left), III (down-left), IV (down)"
    },
    options: {
      a: "I",
      b: "II",
      c: "III",
      d: "IV"
    },
    ans: "c",
    optionNotes: {
      a: "Increasing CaO/Al₂O₃ would contradict Ca removal into diopside.",
      b: "Constant CaO/Al₂O₃ describes olivine crystallization (MgO only, no CaO).",
      c: "Diopside ($\\text{CaMgSi}_2\\text{O}_6$) removes both MgO and CaO (not $\\text{Al}_2\\text{O}_3$), driving both MgO and $\\text{CaO}/\\text{Al}_2\\text{O}_3$ downward (arrow III).",
      d: "Constant MgO contradicts Mg removal into diopside."
    },
    summary: "Crystallizing diopside ($\\text{CaMgSi}_2\\text{O}_6$) depletes the residual melt in both MgO and CaO while leaving $\\text{Al}_2\\text{O}_3$ untouched, lowering both axes along trend **III**.",
    tags: ["Igneous Petrology", "Magmatism", "Magmatic Differentiation"]
  },
  {
    year: 2024,
    no: 53,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the following copper deposits in Group–I with their host rocks in Group–II.",
    list1Title: "Group–I",
    list1: {
      P: "Khetri",
      Q: "Mosabani",
      R: "Malanjkhand",
      S: "Kalyadi"
    },
    list2Title: "Group–II",
    list2: {
      1: "Chlorite–biotite schist and soda–granite",
      2: "Garnetiferous chlorite schist",
      3: "Metachert",
      4: "Tonalite–granodiorite–granite"
    },
    options: {
      a: "P-2, Q-3, R-4, S-1",
      b: "P-4, Q-1, R-2, S-3",
      c: "P-2, Q-1, R-4, S-3",
      d: "P-3, Q-4, R-1, S-2"
    },
    ans: "c",
    optionNotes: {
      a: "Swaps Mosabani and Kalyadi.",
      b: "Swaps Khetri and Malanjkhand.",
      c: "Khetri → Garnetiferous chlorite schist (2); Mosabani → Chlorite–biotite schist and soda–granite (1); Malanjkhand → Tonalite–granodiorite–granite (4); Kalyadi → Metachert (3).",
      d: "Mismatches all four."
    },
    summary: "Major Indian Cu deposits and hosts: Khetri (garnetiferous chlorite schist), Mosabani/Singhbhum (chlorite–biotite schist + soda granite), Malanjkhand (porphyry tonalite–granodiorite–granite), and Kalyadi (metachert).",
    tags: ["Resource Geology", "Indian Resources", "Metallic Minerals"]
  },
  {
    year: 2024,
    no: 54,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following events represents the termination of the Wilson Cycle in Plate Tectonics?",
    options: {
      a: "Ocean–continent subduction",
      b: "Continent–continent collision",
      c: "Continental rifting",
      d: "Seafloor spreading"
    },
    ans: "b",
    optionNotes: {
      a: "Declining stage while an ocean basin is still closing.",
      b: "Terminal suturing/closure of the ocean basin via continent–continent collision completes the Wilson Cycle.",
      c: "Opening (embryonic) stage of the cycle.",
      d: "Mature opening stage of the cycle."
    },
    summary: "The Wilson Cycle progresses from continental rifting through seafloor spreading and subduction, terminating in **continent–continent collision** (suture zone formation).",
    tags: ["Tectonics", "Tectonic Processes", "Supercontinent Cycles"]
  },
  {
    year: 2024,
    no: 55,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "The fraction of the incident electromagnetic energy reflected from a material is known as",
    options: {
      a: "acuity",
      b: "albedo",
      c: "spectral hue",
      d: "artifact"
    },
    ans: "b",
    optionNotes: {
      a: "Sharpness of visual/spatial detail.",
      b: "Ratio of reflected to incident electromagnetic radiation (dimensionless reflectance/albedo).",
      c: "Color wavelength perception term.",
      d: "Unwanted distortion or error in an image."
    },
    summary: "Albedo is the dimensionless ratio (fraction) of incident electromagnetic radiation reflected by a surface.",
    tags: ["Remote Sensing & GIS", "Remote Sensing", "EM Principles"]
  },
  {
    year: 2024,
    no: 56,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following statements regarding ore deposits is/are CORRECT ?",
    options: {
      a: "Both replacement and exhalative ores are possible in SEDEX type deposits",
      b: "Rampura–Agucha Pb–Zn deposit is a Mississippi Valley Type deposit",
      c: "Orogenic gold deposit is an epigenetic type deposit",
      d: "Fluid boiling in the early stage of magmatic crystallization is responsible for Cu–(Mo) deposits"
    },
    ans: ["a", "c", "d"],
    optionNotes: {
      a: "Correct; SEDEX deposits commonly feature both seafloor exhalative laminae and subseafloor replacement zones.",
      b: "Incorrect; Rampura–Agucha is a classic metamorphosed SEDEX Pb–Zn deposit, not MVT.",
      c: "Correct; orogenic gold lodes form epigenetically from metamorphic fluids after host-rock formation.",
      d: "Accepted in the official GATE 2024 final answer key (note: fluid exsolution/boiling in porphyry Cu–Mo systems is normally late-magmatic rather than early; flagged in QA Audit)."
    },
    summary: "Official key accepts (A), (C), and (D). Rampura–Agucha is a metamorphosed SEDEX deposit (not MVT).",
    tags: ["Resource Geology", "Ore Genesis", "Hydrothermal"]
  },
  {
    year: 2024,
    no: 57,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following sedimentary structures is/are found in intertidal deposits?",
    options: {
      a: "Ladder-back ripple",
      b: "Rain print",
      c: "Double mud drape",
      d: "Mud-crack"
    },
    ans: ["a", "b", "d"],
    optionNotes: {
      a: "Classic intertidal feature formed by late-stage ebb drainage across earlier wave/current ripples.",
      b: "Forms during subaerial exposure at low tide on fine-grained tidal flats.",
      c: "Double mud drapes are diagnostic of **subtidal** (always submerged) bipolar tidal bundles, not intertidal flats.",
      d: "Desiccation cracks form during low-tide subaerial exposure on intertidal mudflats."
    },
    summary: "Ladder-back ripples, rain prints, and mud-cracks all record intermittent subaerial exposure in **intertidal** zones; double mud drapes are characteristic of **subtidal** settings.",
    tags: ["Sedimentology", "Sedimentary Processes", "Sedimentary Structures"]
  },
  {
    year: 2024,
    no: 58,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following materials is/are used for estimation of hydrocarbon source rock maturation based on color?",
    options: {
      a: "Conodont",
      b: "Illite",
      c: "Spore",
      d: "Zircon"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Conodont Alteration Index (CAI) uses progressive thermal darkening of conodonts.",
      b: "Illite crystallinity uses XRD peak width (Kübler index), not color.",
      c: "Thermal Alteration Index (TAI) uses progressive darkening of spores/pollen.",
      d: "Used for radiometric dating and fission-track/He thermochronology, not color-based maturation."
    },
    summary: "Color-based thermal maturation indices use **conodonts** (CAI) and **spores/pollen** (TAI).",
    tags: ["Resource Geology", "Fuels & Marine", "Petroleum"]
  },
  {
    year: 2024,
    no: 59,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following schist belts occur(s) to the east of the Closepet Granite in southern India?",
    options: {
      a: "Shimoga",
      b: "Kolar",
      c: "Bababudan",
      d: "Hutti"
    },
    ans: ["b", "d"],
    optionNotes: {
      a: "Lies in the Western Dharwar Craton (west of Closepet Granite).",
      b: "Lies in the Eastern Dharwar Craton (east of Closepet Granite).",
      c: "Lies in the Western Dharwar Craton (west of Closepet Granite).",
      d: "Lies in the Eastern Dharwar Craton (east of Closepet Granite)."
    },
    summary: "The Closepet Granite separates the Western Dharwar Craton (Shimoga, Bababudan) from the Eastern Dharwar Craton (Kolar, Hutti).",
    tags: ["Stratigraphy", "Indian Stratigraphy", "Peninsular"]
  },
  {
    year: 2024,
    no: 60,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "The diagram given below shows phase relations between components P and Q at 1 bar pressure. If ‘X’ represents the initial liquid composition, which of the following statements is/are CORRECT during equilibrium crystallization?",
    media: {
      src: "assets/gate/2024/q60.webp",
      alt: "Binary P–Q phase diagram with solid solution and solvus; initial liquid X at 60 wt% Q, liquidus hit at Y, tie-line at Y to 90 wt% Q solid, and solvus at 750 °C spanning 20 to 80 wt% Q"
    },
    options: {
      a: "Initial liquid composition is 60 wt.% of P and 40 wt.% of Q",
      b: "The composition of the solid in equilibrium with the liquid at ‘Y’ is 10 wt.% of P and 90 wt.% of Q",
      c: "The bulk composition of the final solid product is 40 wt.% of P and 60 wt.% of Q",
      d: "The proportion (on the basis of wt.%) of two phases, $\\text{M}_{\\text{SS}} : \\text{N}_{\\text{SS}}$ is 1 : 2 at $750\\,^\\circ\\text{C}$"
    },
    ans: ["b", "c", "d"],
    optionNotes: {
      a: "Reverses P and Q; X plots at 60 wt.% Q and 40 wt.% P.",
      b: "Horizontal isotherm through Y meets the solidus at 90 wt.% Q (10 wt.% P).",
      c: "Closed-system equilibrium crystallization preserves bulk composition: 40 wt.% P, 60 wt.% Q.",
      d: "Lever rule at 750 °C (solvus limbs at 20 and 80 wt.% Q): $\\text{M}_{\\text{SS}} : \\text{N}_{\\text{SS}} = (80-60):(60-20) = 20:40 = 1:2$."
    },
    summary: "At X (60 wt.% Q, 40 wt.% P): the first solid at Y has 90 wt.% Q, the final bulk solid stays 60 wt.% Q, and at 750 °C the lever rule yields $\\text{M}_{\\text{SS}} : \\text{N}_{\\text{SS}} = (80-60):(60-20) = 1:2$.",
    tags: ["Thermodynamics", "Equilibria", "Phase Diagrams"]
  },
  {
    year: 2024,
    no: 61,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following statements is/are CORRECT for the M-plane of any fault?",
    options: {
      a: "M-plane pole of a fault is located on the fault plane",
      b: "M-plane pole of a fault is perpendicular to the slickenline on the fault plane",
      c: "M-plane pole of a fault is parallel to the slickenline on the fault plane",
      d: "M-plane pole of a fault is perpendicular to the pole to the fault plane"
    },
    ans: ["a", "b", "d"],
    optionNotes: {
      a: "Correct; the M-plane contains the fault pole and slickenline, so its pole lies on the fault plane.",
      b: "Correct; by definition, the M-plane pole is normal to every line inside the M-plane, including the slickenline.",
      c: "Incorrect; it is perpendicular, not parallel, to the slickenline.",
      d: "Correct; since the fault pole lies in the M-plane, the M-plane pole is perpendicular to it."
    },
    summary: "The movement (M) plane of a fault contains both the slickenline (slip vector) and the pole to the fault plane; therefore, the pole to the M-plane lies ON the fault plane and is perpendicular to both the slickenline and the fault pole.",
    tags: ["Structural Geology", "Structures", "Faults"]
  },
  {
    year: 2024,
    no: 62,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following microfossils is/are foraminifera?",
    options: {
      a: "Miliammina",
      b: "Triceratium",
      c: "Cibicides",
      d: "Guembelitria"
    },
    ans: ["a", "c", "d"],
    optionNotes: {
      a: "Agglutinated benthic foraminifera.",
      b: "Marine centric **diatom**, not a foraminifer.",
      c: "Calcareous benthic foraminifera.",
      d: "Planktonic foraminifera (notable K–Pg survivor)."
    },
    summary: "*Miliammina*, *Cibicides*, and *Guembelitria* are foraminifera; *Triceratium* is a triangular centric diatom.",
    tags: ["Paleontology", "Fossil Groups", "Microfossils"]
  },
  {
    year: 2024,
    no: 63,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "The *in situ* stress at a point in a dry sandstone terrain is as follows: $\\sigma_1 = 12$ MPa and $\\sigma_3 = 4$ MPa. The pore water pressure ($p_w$) increases by the construction of a reservoir. The failure criterion of the sandstone is given by $\\sigma_1' = 3.48\\text{ MPa} + 3\\sigma_3'$, where $\\sigma_1'$ and $\\sigma_3'$ are the effective maximum and minimum principal stresses, respectively. Assuming that the failure occurs at peak stress, the minimum value of $p_w$ (in MPa) that will cause the sandstone to fail *in situ* is __________ (rounded off to two decimal places).",
    answerRanges: [[1.74, 1.74]],
    unit: "MPa",
    displayAns: "1.74",
    summary: "Substitute $\\sigma_1' = \\sigma_1 - p_w$ and $\\sigma_3' = \\sigma_3 - p_w$: $12 - p_w = 3.48 + 3(4 - p_w) \\implies 12 - p_w = 15.48 - 3p_w \\implies 2p_w = 3.48 \\implies p_w = 1.74$ MPa.",
    tags: ["Engineering Geology & Hazards", "Rock & Soil Mechanics", "Failure Criteria"]
  },
  {
    year: 2024,
    no: 64,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "If the Rb-Sr isochron formed by a suite of gabbro samples has a slope of 0.0265, then the calculated age of the gabbro in million years is _________ (in integer).\n\n[Use $\\lambda(^{87}\\text{Rb}) = 1.42 \\times 10^{-11}\\text{ year}^{-1}$]",
    answerRanges: [[1840, 1870]],
    unit: "Ma",
    displayAns: "1842 (accepted: 1840 to 1870)",
    summary: "Isochron slope $m = e^{\\lambda t} - 1 = 0.0265 \\implies t = \\frac{\\ln(1 + 0.0265)}{1.42 \\times 10^{-11}} = \\frac{0.026155}{1.42 \\times 10^{-11}} = 1.8419 \\times 10^9\\text{ yr} \\approx 1842\\text{ Ma}$.",
    tags: ["Geochemistry", "Isotope Geochemistry", "Radiogenic Isotopes & Geochronology"]
  },
  {
    year: 2024,
    no: 65,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "A soil mass comprises two horizontal layers (of equal thickness and equal width) stacked one above the other. The hydraulic conductivities of the two layers are $5 \\times 10^{-2}$ cm/s and $3 \\times 10^{-2}$ cm/s. Considering Darcian flow of water and same hydraulic gradient for both the layers, the effective hydraulic conductivity of the soil mass in cm/s is ___________ (rounded off to two decimal places).",
    answerRanges: [[0.04, 0.04]],
    unit: "cm/s",
    displayAns: "0.04",
    summary: "Same hydraulic gradient implies flow **parallel** to the horizontal layers: $K_{\\text{eff}} = \\frac{K_1 b_1 + K_2 b_2}{b_1 + b_2} = \\frac{5 \\times 10^{-2} + 3 \\times 10^{-2}}{2} = 4 \\times 10^{-2} = 0.04$ cm/s.",
    tags: ["Hydrogeology", "Aquifers", "Darcy's Law"]
  }
]);