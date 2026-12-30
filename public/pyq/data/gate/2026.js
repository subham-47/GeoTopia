/**
 * GeoPYQ Studio v5 — GATE Geology & Geophysics (GG1) 2026
 * Source: GG26.pdf (Organizing Institute: IIT Guwahati) + Official Answer Key (GG1)
 * Scope: GA (Q1–Q10) + Part A Common (Q11–Q26) + Part B1 Geology (Q27–Q65)
 * File: public/pyq/data/gate/2026.js
 */
window.PYQ_DB.register("GATE", "2026", [
  {
    year: 2026,
    no: 1,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "Suresh said, “I did it yesterday.”\n\nWhich one of the following options is the correct form of this sentence in indirect speech?",
    options: {
      a: "Suresh said that I did it yesterday.",
      b: "Suresh says I did it yesterday.",
      c: "Suresh says that he did it the day before.",
      d: "Suresh said that he had done it the day before."
    },
    ans: "d",
    optionNotes: {
      a: "Fails to change pronoun ('I'), tense ('did'), and time adverb ('yesterday').",
      b: "Wrongly changes reporting verb to present tense ('says') and leaves direct quote unshifted.",
      c: "Wrongly changes reporting verb 'said' to 'says' and omits past perfect shift.",
      d: "Correctly shifts pronoun ('I' → 'he'), simple past to past perfect ('did' → 'had done'), and 'yesterday' → 'the day before'."
    },
    summary: "With a past reporting verb ('said'), indirect speech shifts simple past to past perfect, first-person pronoun to third-person, and 'yesterday' to 'the day before'.",
    tags: ["General Aptitude", "Verbal", "Grammar"],
    keywords: ["indirect speech", "reported speech", "tense shift"]
  },
  {
    year: 2026,
    no: 2,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "To continue the sequence of tiles shown, the tile indicated by the question mark should be",
    media: {
      src: "assets/gate/2026/q02.webp",
      alt: "Sequence of six square tiles with dot counts 0, 1, 1, 2, 3, 5 followed by a dashed question-mark tile"
    },
    options: {
      a: { img: "assets/gate/2026/q02_a.webp", alt: "Square tile with 4 dots" },
      b: { img: "assets/gate/2026/q02_b.webp", alt: "Square tile with 6 dots" },
      c: { img: "assets/gate/2026/q02_c.webp", alt: "Square tile with 8 dots arranged around the border" },
      d: { img: "assets/gate/2026/q02_d.webp", alt: "Square tile with 9 dots in a 3x3 grid" }
    },
    ans: "c",
    optionNotes: {
      a: "4 dots does not follow the Fibonacci progression.",
      b: "6 dots does not follow the Fibonacci progression.",
      c: "8 dots matches the next Fibonacci term (3 + 5 = 8).",
      d: "9 dots does not follow the Fibonacci progression."
    },
    summary: "The number of dots follows the Fibonacci sequence: 0, 1, 1, 2, 3, 5, so the next tile has 3 + 5 = 8 dots.",
    tags: ["General Aptitude", "Spatial", "2D & 3D Patterns"],
    keywords: ["Fibonacci sequence", "dot pattern", "tile series"]
  },
  {
    year: 2026,
    no: 3,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "Consider an art gallery whose walkways are shown as lines in the diagram. A black dot represents a junction of two walkways. A guard may be placed at a junction to watch over the walkways that join at that junction. The minimum number of guards needed to watch all the walkways is ________.",
    media: {
      src: "assets/gate/2026/q03.webp",
      alt: "Pentagonal (house-shaped) walkway graph with 5 vertices (black dots) and 5 edges"
    },
    options: {
      a: "2",
      b: "3",
      c: "4",
      d: "5"
    },
    ans: "b",
    optionNotes: {
      a: "2 guards can cover at most 4 edges in a 5-cycle.",
      b: "Minimum vertex cover of a 5-cycle ($C_5$) is $\\lceil 5/2 \\rceil = 3$.",
      c: "4 guards cover all walkways but is not the minimum.",
      d: "5 guards cover all walkways but is not the minimum."
    },
    summary: "The graph is a 5-cycle ($C_5$). Each guard covers 2 adjacent edges, so covering 5 edges requires at least $\\lceil 5/2 \\rceil = 3$ guards.",
    tags: ["General Aptitude", "Analytical", "Logic"],
    keywords: ["vertex cover", "cycle graph", "minimum guards"]
  },
  {
    year: 2026,
    no: 4,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "The 2<sup>nd</sup> of June is a Thursday in a certain year. Which day of the week is the 3<sup>rd</sup> of July in that year?",
    options: {
      a: "Thursday",
      b: "Friday",
      c: "Saturday",
      d: "Sunday"
    },
    ans: "d",
    optionNotes: {
      a: "Would require a difference divisible by 7.",
      b: "Corresponds to +1 odd day (2nd July).",
      c: "Corresponds to +2 odd days.",
      d: "31 days later gives $31 \\equiv 3 \\pmod 7$; Thursday + 3 days = Sunday."
    },
    summary: "June has 30 days. From 2 June to 3 July is $(30 - 2) + 3 = 31$ days, which is $4$ weeks and $3$ days. Adding 3 days to Thursday gives Sunday.",
    tags: ["General Aptitude", "Quantitative", "Arithmetic"],
    keywords: ["calendar", "odd days", "modular arithmetic"]
  },
  {
    year: 2026,
    no: 5,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "A coin with heads facing up is shown as H and a coin with tails facing up is shown as T.\n\nSix coins are placed in the Starting Arrangement, as shown in the figure below. A “step” is defined as interchanging a pair of adjacent coins without flipping them. The minimum number of steps needed to go from the Starting Arrangement to the Final Arrangement, as shown in the figure, is ________.",
    media: {
      src: "assets/gate/2026/q05.webp",
      alt: "Six coins showing Starting Arrangement H H H T T T and Final Arrangement T T T H H H"
    },
    options: {
      a: "3",
      b: "6",
      c: "9",
      d: "12"
    },
    ans: "c",
    optionNotes: {
      a: "Too few; only swaps one H across T's.",
      b: "Insufficient; moving three T's past three H's requires $3 \\times 3$ inversions.",
      c: "Correct; each of the 3 T coins must pass each of the 3 H coins, requiring $3 \\times 3 = 9$ adjacent swaps.",
      d: "Exceeds the minimum number of required adjacent swaps."
    },
    summary: "Transforming HHH TTT into TTT HHH by adjacent swaps requires removing $3 \\times 3 = 9$ inversions, so the minimum number of steps is 9.",
    tags: ["General Aptitude", "Analytical", "Logic"],
    keywords: ["adjacent swaps", "inversions", "coin arrangement"]
  },
  {
    year: 2026,
    no: 6,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Exacerbate : Mitigate :: ___________\n\nChoose the option with the correct pair of words to fill the blank.",
    options: {
      a: "Aggravate : Alleviate",
      b: "Alleviate : Precipitate",
      c: "Aggravate : Precipitate",
      d: "Emancipate : Exonerate"
    },
    ans: "a",
    optionNotes: {
      a: "Antonyms matching 'worsen : lessen', identical to Exacerbate : Mitigate.",
      b: "Not antonyms ('lessen : trigger/hasten').",
      c: "Not antonyms ('worsen : trigger/hasten').",
      d: "Near-synonyms ('free : absolve'), not antonyms."
    },
    summary: "'Exacerbate' (make worse) and 'mitigate' (make less severe) are direct antonyms; 'aggravate' and 'alleviate' carry the exact same antonymous relationship.",
    tags: ["General Aptitude", "Analytical", "Analogy"],
    keywords: ["antonyms", "verbal analogy", "vocabulary"]
  },
  {
    year: 2026,
    no: 7,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "A paper shown in Panel I is folded along the dashed lines (- - -) to construct a cube. The shaded regions shown in Panel I appear on the outer surface of the cube. Referring to cubes shown in Panel II, which one of the options is correct?",
    media: {
      src: "assets/gate/2026/q07.webp",
      alt: "Panel I shows an unfolded cube net with shaded L-shaped/square corner regions and bottom half-face shading; Panel II shows two candidate folded cubes labeled (i) and (ii)"
    },
    options: {
      a: "Only (i) can correspond to the unfolded cube in Panel I.",
      b: "Only (ii) can correspond to the unfolded cube in Panel I.",
      c: "Both (i) and (ii) can correspond to the unfolded cube in Panel I.",
      d: "Neither (i) nor (ii) can correspond to the unfolded cube in Panel I."
    },
    ans: "b",
    optionNotes: {
      a: "Incorrect; cube (i) violates the shading orientation of the folded faces in Panel I.",
      b: "Correct; only cube (ii) preserves the exact face adjacency and shaded pattern orientation from Panel I.",
      c: "Incorrect because cube (i) cannot be formed from Panel I.",
      d: "Incorrect because cube (ii) is a valid folding."
    },
    summary: "Tracking face adjacency and the relative orientation of the shaded strips/triangles along the dashed fold edges shows that only cube (ii) matches the net in Panel I.",
    tags: ["General Aptitude", "Spatial", "Paper Folding"],
    keywords: ["cube net", "spatial folding", "face orientation"]
  },
  {
    year: 2026,
    no: 8,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "In a population, patients who have high cholesterol also have high blood-pressure (BP). Some patients with high BP also have diabetes. There are no patients who have both high cholesterol and diabetes. Furthermore,\n\n1. the total number of patients with at least one of these conditions is 75,\n2. the number of patients with high cholesterol is 10,\n3. the number of patients with high BP is 45, and\n4. the number of patients with only high BP and no other conditions is 20.\n\nThen the number of patients who have both diabetes and high BP is _______",
    options: {
      a: "0",
      b: "15",
      c: "20",
      d: "10"
    },
    ans: "b",
    optionNotes: {
      a: "Ignores the remaining high BP patients not accounted for by cholesterol or BP-only.",
      b: "$n(\\text{BP}) - n(\\text{Chol}) - n(\\text{BP only}) = 45 - 10 - 20 = 15$.",
      c: "That is the count of patients with only high BP.",
      d: "That is the count of patients with high cholesterol (and high BP)."
    },
    summary: "Since all 10 high-cholesterol patients also have high BP and none have diabetes, the high BP circle partitions cleanly: $45 = 10 + 20 + x \\implies x = 15$ patients have both diabetes and high BP.",
    tags: ["General Aptitude", "Quantitative", "Arithmetic"],
    keywords: ["Venn diagram", "set theory", "inclusion-exclusion"]
  },
  {
    year: 2026,
    no: 9,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Four people P, Q, R, and S, of different ages, make the following observations.\n\nP – I am younger than S.\nQ – I am neither the youngest nor the oldest.\nR – P is older than me.\n\nBased on these observations, the youngest person is ______.",
    options: {
      a: "P",
      b: "Q",
      c: "R",
      d: "S"
    },
    ans: "c",
    optionNotes: {
      a: "P is older than R, so P cannot be the youngest.",
      b: "Q explicitly states Q is neither the youngest nor the oldest.",
      c: "The chain gives $S > P > R$, and Q cannot be youngest, so R is youngest.",
      d: "S is older than P, so S cannot be the youngest."
    },
    summary: "From P and R we get $S > P > R$. Since Q is neither youngest nor oldest, S is the oldest and R is unambiguously the youngest.",
    tags: ["General Aptitude", "Analytical", "Logic"],
    keywords: ["ordering", "age puzzle", "deductive reasoning"]
  },
  {
    year: 2026,
    no: 10,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Circles $C_1$, $C_2$, and $C_3$, with centers $O_1$, $O_2$, and $O_3$, and radii $r_1$, $r_2$, and $r_3$, respectively, touch each other as shown in the following figure. Given $r_1 = 2$ cm, $r_2 = 1$ cm and the angle $\\angle O_1O_3O_2$ is $90^\\circ$, $r_3 = $ _____ cm.",
    media: {
      src: "assets/gate/2026/q10.webp",
      alt: "Three mutually externally tangent circles C1, C2, C3 with right angle at center O3 between O1O3 and O2O3"
    },
    options: {
      a: "$\\frac{1}{2}(-3 + \\sqrt{17})$",
      b: "$\\frac{1}{2}(3 + \\sqrt{17})$",
      c: "$\\frac{1}{2}(-2 + \\sqrt{17})$",
      d: "$\\frac{1}{2}(-3 + 2\\sqrt{17})$"
    },
    ans: "a",
    optionNotes: {
      a: "Correct positive root of $r_3^2 + 3r_3 - 2 = 0$.",
      b: "Sign error in the quadratic formula ($+3$ instead of $-3$).",
      c: "Algebraic error in the linear coefficient.",
      d: "Incorrect discriminant coefficient."
    },
    summary: "By the Pythagorean theorem in $\\triangle O_1O_3O_2$: $(2+r_3)^2 + (1+r_3)^2 = (2+1)^2 = 9 \\implies 2r_3^2 + 6r_3 + 5 = 9 \\implies r_3^2 + 3r_3 - 2 = 0 \\implies r_3 = \\frac{-3 + \\sqrt{17}}{2}$ cm.",
    tags: ["General Aptitude", "Quantitative", "Geometry"],
    keywords: ["tangent circles", "Pythagorean theorem", "quadratic equation"]
  },
  {
    year: 2026,
    no: 11,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Which one of the following increases over time when the soil is fully saturated?",
    options: {
      a: "Infiltration",
      b: "Runoff",
      c: "Porosity",
      d: "Permeability"
    },
    ans: "b",
    optionNotes: {
      a: "Infiltration rate decreases toward the steady-state saturated hydraulic conductivity once soil is saturated.",
      b: "Once soil pore space is full, excess precipitation cannot infiltrate and surface runoff increases.",
      c: "Porosity is an intrinsic soil property and does not increase simply from saturation.",
      d: "Intrinsic permeability is a fixed soil property independent of time during saturation."
    },
    summary: "When soil becomes fully saturated, its infiltration capacity drops to a minimum steady rate, causing excess rainfall to accumulate as increasing surface runoff.",
    tags: ["Hydrogeology", "Aquifers", "Porosity & Permeability"],
    keywords: ["infiltration", "surface runoff", "saturated soil"]
  },
  {
    year: 2026,
    no: 12,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "In which one of the following layers inside the Earth, the velocity of the P-wave exceeds 13 km/s?",
    options: {
      a: "Upper mantle",
      b: "Outer core",
      c: "Lower mantle",
      d: "Inner core"
    },
    ans: "c",
    optionNotes: {
      a: "Upper mantle P-wave velocity ranges from ~7.8 to ~11.0 km/s.",
      b: "P-wave velocity drops sharply across the CMB to ~8.1 km/s and reaches ~10.4 km/s at the ICB.",
      c: "In the deep lower mantle (D'' zone above the CMB), $V_P$ reaches ~13.7 km/s.",
      d: "Inner core $V_P$ ranges from ~11.0 to ~11.3 km/s."
    },
    summary: "According to PREM, P-wave velocity rises continuously through the lower mantle and peaks at about 13.7 km/s just above the core-mantle boundary (2891 km depth).",
    tags: ["Earth & Planetary System", "Earth Interior", "Seismic Waves"],
    keywords: ["PREM", "P-wave velocity", "lower mantle", "CMB"]
  },
  {
    year: 2026,
    no: 13,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Which one of the following is NOT a volcanic igneous rock?",
    options: {
      a: "Dacite",
      b: "Syenite",
      c: "Trachyte",
      d: "Komatiite"
    },
    ans: "b",
    optionNotes: {
      a: "Volcanic equivalent of granodiorite/tonalite.",
      b: "Coarse-grained plutonic (intrusive) rock; its volcanic equivalent is trachyte.",
      c: "Volcanic equivalent of syenite.",
      d: "Ultramafic volcanic (extrusive) rock typical of the Archean."
    },
    summary: "Syenite is a coarse-grained plutonic igneous rock rich in alkali feldspar; dacite, trachyte, and komatiite are all volcanic (extrusive) rocks.",
    tags: ["Igneous Petrology", "Igneous Rocks", "Classification"],
    keywords: ["syenite", "trachyte", "dacite", "komatiite"]
  },
  {
    year: 2026,
    no: 14,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "If $r_1$ and $r_2$, respectively, denote the equatorial and polar radii of a reference ellipsoid, then the radius, $R$, of its equivalent sphere is given by",
    options: {
      a: "$(r_1 r_2^2)^{2/3}$",
      b: "$r_1 r_2^2$",
      c: "$(r_1^2 r_2)^{1/3}$",
      d: "$r_1^2 r_2$"
    },
    ans: "c",
    optionNotes: {
      a: "Swaps equatorial/polar axes and has wrong exponent ($2/3$ gives dimensions of $L^2$).",
      b: "Dimensionally $L^3$, missing cube root and swaps axes.",
      c: "Equating volumes: $\\frac{4}{3}\\pi R^3 = \\frac{4}{3}\\pi r_1^2 r_2 \\implies R = (r_1^2 r_2)^{1/3}$.",
      d: "Dimensionally $L^3$; missing the $1/3$ exponent."
    },
    summary: "An equivalent-volume sphere has volume $\\frac{4}{3}\\pi R^3$ equal to the oblate ellipsoid volume $\\frac{4}{3}\\pi r_1^2 r_2$, yielding $R = (r_1^2 r_2)^{1/3}$.",
    tags: ["Earth & Planetary System", "Earth Interior", "Size & Shape"],
    keywords: ["reference ellipsoid", "equivalent sphere", "equatorial radius"]
  },
  {
    year: 2026,
    no: 15,
    section: "Part A",
    marks: 1,
    type: "msq",
    q: "Which of the following sources is/are used in land seismic surveys?",
    options: {
      a: "Vibrosis",
      b: "Dynamite",
      c: "Airgun",
      d: "Thumper"
    },
    ans: ["a", "b", "d"],
    optionNotes: {
      a: "Vibroseis (spelled 'Vibrosis' in PDF) is a standard controlled-source truck vibrator used on land.",
      b: "Dynamite placed in shallow shot holes is a classic impulsive land seismic source.",
      c: "Airguns are primarily marine seismic sources requiring water coupling.",
      d: "Weight-drop ('thumper') trucks are mechanical impulsive sources used on land."
    },
    summary: "Vibroseis, dynamite, and weight-drop thumpers are land seismic energy sources, whereas airguns are designed for marine surveys.",
    tags: ["Geophysical Prospecting", "Methods", "Seismic"],
    keywords: ["vibroseis", "dynamite", "thumper", "airgun"]
  },
  {
    year: 2026,
    no: 16,
    section: "Part A",
    marks: 1,
    type: "nat",
    q: "A pebble has an average diameter of 8 mm. Its $\\phi$-value on the Udden-Wentworth scale is ___________ (answer in integer).",
    answerRanges: [[-3, -3]],
    displayAns: "-3",
    summary: "Formula: $\\phi = -\\log_2(d)$, where $d$ is grain diameter in mm. Substituting $d = 8$ mm gives $\\phi = -\\log_2(8) = -\\log_2(2^3) = -3$.",
    tags: ["Sedimentology", "Sedimentary Processes", "Texture"],
    keywords: ["Udden-Wentworth scale", "phi scale", "grain size"]
  },
  {
    year: 2026,
    no: 17,
    section: "Part A",
    marks: 1,
    type: "nat",
    q: "A quartz vein in a granitic outcrop has an initial length of 20 cm. If it undergoes uniform stretching resulting in a longitudinal strain of 0.45, the length of the vein post deformation is _________cm (answer in integer).",
    answerRanges: [[29, 29]],
    unit: "cm",
    displayAns: "29",
    summary: "Formula: $e = \\frac{L_f - L_0}{L_0} \\implies L_f = L_0(1 + e)$. Substituting $L_0 = 20$ cm and $e = 0.45$: $L_f = 20 \\times (1 + 0.45) = 29$ cm.",
    tags: ["Structural Geology", "Rock Mechanics", "Strain"],
    keywords: ["longitudinal strain", "elongation", "quartz vein"]
  },
  {
    year: 2026,
    no: 18,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "Which one of the following is the CORRECT pair of radioactive parent isotope and the corresponding radiogenic daughter isotope?",
    options: {
      a: "$^{87}\\text{Rb} \\rightarrow {}^{86}\\text{Sr}$",
      b: "$^{147}\\text{Sm} \\rightarrow {}^{143}\\text{Nd}$",
      c: "$^{235}\\text{U} \\rightarrow {}^{206}\\text{Pb}$",
      d: "$^{238}\\text{U} \\rightarrow {}^{207}\\text{Pb}$"
    },
    ans: "b",
    optionNotes: {
      a: "Incorrect; $^{87}\\text{Rb}$ beta-decays to $^{87}\\text{Sr}$ ($^{86}\\text{Sr}$ is the stable reference isotope).",
      b: "Correct; $^{147}\\text{Sm}$ alpha-decays to $^{143}\\text{Nd}$.",
      c: "Incorrect; $^{235}\\text{U}$ decays to $^{207}\\text{Pb}$, not $^{206}\\text{Pb}$.",
      d: "Incorrect; $^{238}\\text{U}$ decays to $^{206}\\text{Pb}$, not $^{207}\\text{Pb}$."
    },
    summary: "Alpha decay reduces mass number by 4, so $^{147}\\text{Sm} \\rightarrow {}^{143}\\text{Nd}$ is correct. The other three pairs either confuse the reference isotope ($^{86}\\text{Sr}$) or swap the $^{235}\\text{U}$/$^{238}\\text{U}$ decay chains.",
    tags: ["Geochemistry", "Isotope Geochemistry", "Radiogenic Isotopes & Geochronology"],
    keywords: ["Sm-Nd", "Rb-Sr", "U-Pb", "alpha decay"]
  },
  {
    year: 2026,
    no: 19,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "Which one of the following pairs of geophysical signatures most commonly indicates volcanogenic massive sulphide deposits?",
    options: {
      a: "High gravity and low resistivity",
      b: "Low gravity and high resistivity",
      c: "Low gravity and low resistivity",
      d: "High gravity and high resistivity"
    },
    ans: "a",
    optionNotes: {
      a: "Massive sulphide minerals (pyrite, chalcopyrite, galena, sphalerite) are very dense and electrically conductive.",
      b: "Opposite of both VMS density and conductivity signatures.",
      c: "Low gravity is incompatible with high-density massive sulphides.",
      d: "High resistivity is incompatible with conductive interconnected sulphides."
    },
    summary: "VMS deposits consist of dense, electronically conductive sulphide minerals, producing a classic positive (high) gravity anomaly paired with low electrical resistivity (high conductivity).",
    tags: ["Geophysical Prospecting", "Methods", "Gravity"],
    alsoTags: [["Geophysical Prospecting", "Methods", "Electrical"]],
    keywords: ["VMS deposit", "gravity anomaly", "resistivity"]
  },
  {
    year: 2026,
    no: 20,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "Which one of the following is a physical weathering process?",
    options: {
      a: "Oxidation",
      b: "Hydrolysis",
      c: "Exfoliation",
      d: "Carbonation"
    },
    ans: "c",
    optionNotes: {
      a: "Chemical weathering via electron loss to oxygen.",
      b: "Chemical weathering via reaction with $\\text{H}^+$/$\\text{OH}^-$ ions in water.",
      c: "Mechanical/physical unloading that causes rock sheets to peel off along pressure-release fractures.",
      d: "Chemical weathering via reaction with carbonic acid ($\\text{H}_2\\text{CO}_3$)."
    },
    summary: "Exfoliation (sheeting/unloading) fractures rock mechanically without changing its chemical composition, whereas oxidation, hydrolysis, and carbonation are chemical weathering processes.",
    tags: ["Geomorphology", "Geomorphic Processes", "Weathering & Soil"],
    keywords: ["exfoliation", "physical weathering", "hydrolysis"]
  },
  {
    year: 2026,
    no: 21,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Which of the following statements is/are CORRECT according to the laws of electromagnetic induction in the Earth?",
    options: {
      a: "Current density in a region of finite conductivity is solenoidal",
      b: "Magnetic vector potential is irrotational",
      c: "Magnetic field is solenoidal",
      d: "Curl of electric field is negative time rate of change of curl of magnetic vector potential"
    },
    ans: ["a", "c", "d"],
    optionNotes: {
      a: "In the quasi-static (diffusive) EM regime inside the Earth, displacement current is neglected so $\\nabla \\cdot \\mathbf{J} = \\nabla \\cdot (\\nabla \\times \\mathbf{H}) = 0$.",
      b: "Incorrect; $\\mathbf{B} = \\nabla \\times \\mathbf{A} \\neq 0$, so $\\mathbf{A}$ is not irrotational.",
      c: "Gauss's law for magnetism: $\\nabla \\cdot \\mathbf{B} = 0$, meaning $\\mathbf{B}$ is solenoidal.",
      d: "Combining Faraday's law $\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}$ with $\\mathbf{B} = \\nabla \\times \\mathbf{A}$ yields $\\nabla \\times \\mathbf{E} = -\\frac{\\partial}{\\partial t}(\\nabla \\times \\mathbf{A})$."
    },
    summary: "In the Earth's quasi-static EM induction regime, $\\nabla \\cdot \\mathbf{J} = 0$, $\\nabla \\cdot \\mathbf{B} = 0$, and $\\nabla \\times \\mathbf{E} = -\\frac{\\partial}{\\partial t}(\\nabla \\times \\mathbf{A})$. Because $\\mathbf{B} = \\nabla \\times \\mathbf{A} \\neq 0$, $\\mathbf{A}$ cannot be irrotational.",
    tags: ["Geophysical Prospecting", "Methods", "Electromagnetic"],
    keywords: ["Maxwell equations", "solenoidal", "magnetic vector potential"]
  },
  {
    year: 2026,
    no: 22,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Which of the following is/are REE-bearing mineral(s)?",
    options: {
      a: "Monazite",
      b: "Natrolite",
      c: "Spodumene",
      d: "Gibbsite"
    },
    ans: ["a"],
    optionNotes: {
      a: "Monazite, $(\\text{Ce,La,Nd,Th})\\text{PO}_4$, is a major light-REE phosphate mineral.",
      b: "Natrolite is a Na-Al zeolite ($\\text{Na}_2\\text{Al}_2\\text{Si}_3\\text{O}_{10}\\cdot 2\\text{H}_2\\text{O}$).",
      c: "Spodumene is a Li-Al pyroxene ($\\text{LiAlSi}_2\\text{O}_6$), an ore of lithium.",
      d: "Gibbsite is an aluminium hydroxide ($\\text{Al(OH)}_3$), a principal bauxite mineral."
    },
    summary: "Only monazite is a rare earth element (REE)-bearing mineral; natrolite is a zeolite, spodumene is a lithium ore, and gibbsite is an aluminium hydroxide.",
    tags: ["Resource Geology", "Ore Basics", "Ore Mineralogy"],
    keywords: ["monazite", "REE", "spodumene", "gibbsite"]
  },
  {
    year: 2026,
    no: 23,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Which of the following pair(s) of well logs does/do NOT exhibit crossover for gas-bearing zones in hydrocarbon reservoirs?",
    options: {
      a: "Neutron and density",
      b: "Caliper and resistivity",
      c: "Neutron and self-potential",
      d: "Caliper and gamma-ray"
    },
    ans: ["b", "c", "d"],
    optionNotes: {
      a: "Classic gas effect: neutron porosity drops sharply while density porosity increases, causing distinct crossover.",
      b: "Does not exhibit a gas crossover diagnostic.",
      c: "Does not exhibit a gas crossover diagnostic.",
      d: "Does not exhibit a gas crossover diagnostic."
    },
    summary: "Only the neutron–density log pair produces the diagnostic 'gas crossover' (low apparent neutron porosity crossing high apparent density porosity) in gas-bearing zones.",
    tags: ["Geophysical Prospecting", "Methods", "Well Logging"],
    keywords: ["gas crossover", "neutron-density log", "hydrocarbon reservoir"]
  },
  {
    year: 2026,
    no: 24,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "If the diameter of a scaled-down model of the Earth is 45 cm, then the equivalent length on the surface of the Earth for 1 cm on the model is _____________ km (rounded off to two decimal places).\n\n[Use: Radius of the Earth = 6371 km]",
    answerRanges: [[283.00, 283.25]],
    unit: "km",
    displayAns: "283.16 (accepted: 283.00 to 283.25)",
    summary: "Model radius $R_m = 45/2 = 22.5$ cm. Circumference ratio equals radius ratio, so $1$ cm on the model equals $\\frac{R_E}{R_m} = \\frac{6371}{22.5} = 283.1556 \\approx 283.16$ km on Earth's surface.",
    tags: ["Earth & Planetary System", "Earth Interior", "Size & Shape"],
    keywords: ["Earth radius", "scale model", "arc length"]
  },
  {
    year: 2026,
    no: 25,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "The wavelength of a certain portion of the electromagnetic spectrum ranges from 2000 nm to 3000 nm. The highest frequency associated with the above portion of the spectrum is____________$\\times 10^8$ MHz (rounded off to one decimal place).",
    answerRanges: [[1.5, 1.5]],
    unit: "× 10<sup>8</sup> MHz",
    displayAns: "1.5",
    summary: "Highest frequency corresponds to the shortest wavelength ($\\lambda_{\\min} = 2000\\text{ nm} = 2 \\times 10^{-6}\\text{ m}$). $f_{\\max} = \\frac{c}{\\lambda_{\\min}} = \\frac{3 \\times 10^8}{2 \\times 10^{-6}} = 1.5 \\times 10^{14}\\text{ Hz} = 1.5 \\times 10^8\\text{ MHz}$.",
    tags: ["Remote Sensing & GIS", "Remote Sensing", "EM Principles"],
    keywords: ["electromagnetic spectrum", "frequency", "wavelength"]
  },
  {
    year: 2026,
    no: 26,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "Consider that the upper continental crust is 10 km thick and made up of granitic rock having density of 2800 kg/m<sup>3</sup>. The surface heat flow due to radiogenic heat from the granitic rock having heat production value of $10^{-9}$ W/kg is______________ mW/m<sup>2</sup> (answer in integer).",
    answerRanges: [[28, 28]],
    unit: "mW/m<sup>2</sup>",
    displayAns: "28",
    summary: "Formula: $q = \\rho \\cdot H \\cdot z$. Substituting $\\rho = 2800\\text{ kg/m}^3$, $H = 10^{-9}\\text{ W/kg}$, and $z = 10\\text{ km} = 10^4\\text{ m}$: $q = 2800 \\times 10^{-9} \\times 10^4 = 0.028\\text{ W/m}^2 = 28\\text{ mW/m}^2$.",
    tags: ["Earth & Planetary System", "Earth Interior", "Heat Flow"],
    keywords: ["radiogenic heat", "surface heat flow", "granitic crust"]
  },
  {
    year: 2026,
    no: 27,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following stereographic projections represents a reclined fold?",
    options: {
      a: { img: "assets/gate/2026/q27_a.webp", alt: "Stereonet showing dipping axial plane NE-SW with horizontal fold axis at NE and SW ends of the primitive" },
      b: { img: "assets/gate/2026/q27_b.webp", alt: "Stereonet showing dipping axial plane NE-SW (dipping NW) with horizontal fold axis at NE and SW ends" },
      c: { img: "assets/gate/2026/q27_c.webp", alt: "Stereonet showing dipping axial plane NW-SE (dipping NE) with horizontal fold axis at NW and SE ends" },
      d: { img: "assets/gate/2026/q27_d.webp", alt: "Stereonet showing inclined axial plane with fold axis plunging directly down-dip (pitch ~90°) inside the great circle" }
    },
    ans: "d",
    optionNotes: {
      a: "Horizontal fold axis lying at the ends of the strike line represents a horizontal inclined fold, not reclined.",
      b: "Horizontal fold axis (pitch $0^\\circ$) represents a horizontal inclined fold.",
      c: "Horizontal fold axis (pitch $0^\\circ$) represents a horizontal inclined fold.",
      d: "A reclined fold has an inclined axial plane and a fold axis plunging directly down-dip (pitch $\\approx 90^\\circ$)."
    },
    summary: "In a reclined fold, the axial plane dips moderately ($10^\\circ$–$80^\\circ$) and the fold axis lies down-dip on the axial-plane great circle (pitch $\\approx 90^\\circ$), as shown in (D).",
    tags: ["Structural Geology", "Structural Methods", "Stereographic Projection"],
    alsoTags: [["Structural Geology", "Structures", "Folds"]],
    keywords: ["reclined fold", "stereonet", "pitch", "axial plane"]
  },
  {
    year: 2026,
    no: 28,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "A mineral has X = c, Y = b, Z = a, where X, Y, Z denote optical directions and a, b, c denote crystallographic axes. If X is the fast vibration direction and the mineral is optically positive, a {001} section will show which one of the following interference figures?",
    options: {
      a: "Obtuse bisectrix",
      b: "Acute bisectrix",
      c: "Centered uniaxial",
      d: "Off-centered uniaxial"
    },
    ans: "a",
    optionNotes: {
      a: "In a biaxial positive mineral, Z is the acute bisectrix (Bxa) and X is the obtuse bisectrix (Bxo); since X = c, a {001} section is normal to X and shows the Bxo figure.",
      b: "Bxa (Z) lies along a, so a {100} section would show the acute bisectrix figure.",
      c: "The mineral has three distinct optical axes (X, Y, Z), so it is biaxial, not uniaxial.",
      d: "Incorrect because the mineral is biaxial."
    },
    summary: "For a biaxial positive mineral, $Z$ is the acute bisectrix and $X$ is the obtuse bisectrix. With $X = c$, the {001} basal section is perpendicular to $X$, producing an obtuse bisectrix interference figure.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Optical Properties"],
    keywords: ["obtuse bisectrix", "biaxial positive", "interference figure"]
  },
  {
    year: 2026,
    no: 29,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following minerals is NOT formed by chemical weathering?",
    options: {
      a: "Limonite",
      b: "Kaolinite",
      c: "Graphite",
      d: "Gibbsite"
    },
    ans: "c",
    optionNotes: {
      a: "Formed by oxidation and hydration of iron-bearing minerals during chemical weathering.",
      b: "Clay mineral formed by chemical hydrolysis of feldspars.",
      c: "Native carbon formed primarily by metamorphism of organic matter or hydrothermal precipitation.",
      d: "Aluminium hydroxide formed by intense chemical leaching (lateritization/bauxitization)."
    },
    summary: "Graphite is a metamorphic/hydrothermal carbon polymorph, whereas limonite, kaolinite, and gibbsite are classic secondary products of chemical weathering.",
    tags: ["Geomorphology", "Geomorphic Processes", "Weathering & Soil"],
    keywords: ["graphite", "kaolinite", "gibbsite", "limonite"]
  },
  {
    year: 2026,
    no: 30,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following is NOT a diagnostic parameter in identifying a crystalline phase using powder X-ray diffraction data?",
    options: {
      a: "Peak width at half-maximum",
      b: "Relative intensity",
      c: "Fluorescence",
      d: "Peak position"
    },
    ans: "c",
    optionNotes: {
      a: "Peak width (FWHM) reflects crystallite size and microstrain and is routinely measured in XRD analysis.",
      b: "Relative peak intensities ($I/I_0$) are diagnostic of atomic positions within the unit cell.",
      c: "X-ray fluorescence is an unwanted background noise source in XRD, not a diagnostic diffraction parameter.",
      d: "Peak position ($2\\theta$ or $d$-spacing) directly encodes unit-cell geometry and is primary for phase ID."
    },
    summary: "Powder XRD identifies crystalline phases using peak position ($2\\theta$/$d$-spacing), relative intensity, and peak profile/FWHM. X-ray fluorescence causes elevated background interference rather than diagnostic phase information.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Physical Properties"],
    keywords: ["powder XRD", "FWHM", "fluorescence", "d-spacing"]
  },
  {
    year: 2026,
    no: 31,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "If a dextral strike-slip fault system has a right step-over, which one of the following features will develop?",
    options: {
      a: "Zone of reverse fault",
      b: "Releasing bend",
      c: "Restraining bend",
      d: "Contractional duplex"
    },
    ans: "b",
    optionNotes: {
      a: "Forms in a restraining (contractional) step-over, which is a left step-over for a dextral fault.",
      b: "Right step-over on a right-lateral (dextral) fault creates local extension (transtension), forming a releasing bend / pull-apart basin.",
      c: "Requires a left step-over on a dextral fault.",
      d: "Contractional duplexes form at restraining bends."
    },
    summary: "Same-sense step-overs produce extension: a dextral (right-lateral) fault with a right step-over creates a releasing bend (transtension / pull-apart basin).",
    tags: ["Structural Geology", "Structures", "Faults"],
    keywords: ["dextral fault", "right step-over", "releasing bend"]
  },
  {
    year: 2026,
    no: 32,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following biostratigraphic zones is/are depicted in the figure below?",
    media: {
      src: "assets/gate/2026/q32.webp",
      alt: "Litholog of limestone from 0 to 55 m depth showing overlapping stratigraphic ranges of bivalve species A (LO ~20 m, FO ~55 m) and B (LO ~10 m, FO ~45 m)"
    },
    options: {
      a: "Concurrent range zone",
      b: "Interval zone",
      c: "Assemblage zone",
      d: "Acme zone"
    },
    ans: ["a", "b"],
    optionNotes: {
      a: "Species A and B overlap between ~45 m (FO of B) and ~20 m (LO of A), defining a concurrent range zone.",
      b: "The biohorizons FO(A)–FO(B) (~55–45 m) and LO(A)–LO(B) (~20–10 m) define interval zones.",
      c: "An assemblage zone requires a characteristic association of three or more taxa.",
      d: "No abundance data is plotted to define an acme (abundance) zone."
    },
    summary: "The overlapping interval between FO(B) and LO(A) is a concurrent range zone, while the non-overlapping strata bounded by successive FO/LO biohorizons represent interval zones.",
    tags: ["Stratigraphy", "Stratigraphic Principles", "Biostratigraphy"],
    keywords: ["concurrent range zone", "interval zone", "biohorizon"]
  },
  {
    year: 2026,
    no: 33,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following fossils was/were completely extinct by the end of Permian?",
    options: {
      a: "Favosites",
      b: "Phacops",
      c: "Aulacopleura",
      d: "Lingula"
    },
    ans: ["a", "b", "c"],
    optionNotes: {
      a: "Tabulate coral; ranged from Ordovician to Permian (extinct at the end-Permian mass extinction).",
      b: "Trilobite; restricted to the Devonian (extinct before the end of Permian).",
      c: "Trilobite; ranged from Ordovician to Devonian (extinct before the end of Permian).",
      d: "Inarticulate brachiopod; classic 'living fossil' ranging from Cambrian to Recent."
    },
    summary: "Favosites (tabulate coral) and the trilobites Phacops and Aulacopleura were all extinct by the end of the Permian; Lingula survives to the present day.",
    tags: ["Paleontology", "Principles", "Evolution & Extinction"],
    keywords: ["Favosites", "Phacops", "Aulacopleura", "Lingula"]
  },
  {
    year: 2026,
    no: 34,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following microfossils has/have a geological range from Cambrian to Recent?",
    options: {
      a: "Foraminifera",
      b: "Diatoms",
      c: "Radiolaria",
      d: "Dinoflagellates"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Foraminifera range from Cambrian to Recent.",
      b: "Diatoms first appeared in the Jurassic (Jurassic–Recent).",
      c: "Radiolaria range from Cambrian to Recent.",
      d: "Dinoflagellates have a definite fossil record from the Triassic to Recent."
    },
    summary: "Both foraminifera and radiolaria range from the Cambrian to Recent, whereas diatoms (Jurassic–Recent) and dinoflagellates (Triassic–Recent) appeared in the Mesozoic.",
    tags: ["Paleontology", "Fossil Groups", "Microfossils"],
    keywords: ["foraminifera", "radiolaria", "diatoms", "dinoflagellates"]
  },
  {
    year: 2026,
    no: 35,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following statements is/are CORRECT in terms of dentition in bivalves?",
    options: {
      a: "Teeth are numerous, sub-parallel, or radially arranged in taxodont",
      b: "Small simple teeth near the edge of the valve characterize dysodont",
      c: "Teeth have many parallel grooves normal to axis of tooth in isodont",
      d: "Teeth are very reduced or absent in desmodont"
    },
    ans: ["a", "b", "d"],
    optionNotes: {
      a: "Correct definition of taxodont dentition (e.g., *Arca*, *Nucula*).",
      b: "Correct definition of dysodont dentition (e.g., *Mytilus*).",
      c: "Incorrect; parallel grooves normal to the tooth axis characterize schizodont dentition (e.g., *Trigonia*), whereas isodont has two symmetrical teeth flanking the resilifer.",
      d: "Correct definition of desmodont dentition (e.g., *Mya*, *Pholas*)."
    },
    summary: "Taxodont, dysodont, and desmodont dentition descriptions are all accurate; statement (C) confuses isodont with schizodont dentition.",
    tags: ["Paleontology", "Fossil Groups", "Invertebrates"],
    keywords: ["bivalve dentition", "taxodont", "dysodont", "desmodont"]
  },{
    year: 2026,
    no: 36,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following deposits is/are linked to magmatic-hydrothermal fluids derived from granitic plutons?",
    options: {
      a: "Mississippi Valley-type (MVT) Pb-Zn deposit",
      b: "Ophiolite-hosted chromite deposit",
      c: "Komatiite-hosted Ni-Cu sulfide deposit",
      d: "Greisen related Sn-W deposit"
    },
    ans: ["d"],
    optionNotes: {
      a: "Formed by low-temperature basinal brines in carbonate host rocks, unrelated to granitic magmatism.",
      b: "Orthomagmatic podiform chromite deposit formed directly from ultramafic mantle melts.",
      c: "Orthomagmatic immiscible sulfide liquid deposit hosted in ultramafic komatiitic lavas.",
      d: "Classic magmatic-hydrothermal deposit formed by volatile-rich fluids exsolved from evolved granitic plutons."
    },
    summary: "Greisen-related Sn-W deposits form from late-stage magmatic-hydrothermal fluids expelled by evolved (S-type/fractionated) granitic plutons. MVT is basinal-brine hydrothermal, while chromite and komatiite Ni-Cu are orthomagmatic.",
    tags: ["Resource Geology", "Ore Genesis", "Hydrothermal"],
    keywords: ["greisen", "Sn-W deposit", "granitic pluton", "MVT"]
  },
  {
    year: 2026,
    no: 37,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following statements related to crystal defects is/are CORRECT?",
    options: {
      a: "Screw dislocation is a type of planar defect",
      b: "Edge dislocation is a type of line defect",
      c: "Stacking fault is a type of line defect",
      d: "Cation vacancy is a type of point defect"
    },
    ans: ["b", "d"],
    optionNotes: {
      a: "Incorrect; a screw dislocation is a 1D line defect, not a planar defect.",
      b: "Correct; an edge dislocation is a 1D line defect caused by an extra half-plane of atoms.",
      c: "Incorrect; a stacking fault is a 2D planar defect.",
      d: "Correct; a missing cation (e.g., in Schottky/Frenkel defects) is a 0D point defect."
    },
    summary: "Point defects (0D) include vacancies and interstitials; line defects (1D) include edge and screw dislocations; planar defects (2D) include stacking faults, twin boundaries, and grain boundaries.",
    tags: ["Crystallography & Mineralogy", "Crystallography", "Symmetry & Point Groups"],
    alsoTags: [["Structural Geology", "Rock Mechanics", "Deformation Mechanisms"]],
    keywords: ["edge dislocation", "screw dislocation", "stacking fault", "cation vacancy"]
  },
  {
    year: 2026,
    no: 38,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Choose the CORRECT factor(s) from the following, which affect(s) the $^{18}\\text{O}/^{16}\\text{O}$ isotopic ratio in foraminifera growing in an ocean.",
    options: {
      a: "Temperature",
      b: "Oxygen isotopic composition of water",
      c: "Growth of continental ice sheets",
      d: "Continental detritus input"
    },
    ans: ["a", "b", "c"],
    optionNotes: {
      a: "Temperature controls the equilibrium oxygen-isotope fractionation factor between calcite and seawater.",
      b: "Foraminiferal $\\delta^{18}\\text{O}$ directly records the ambient $\\delta^{18}\\text{O}_{\\text{seawater}}$.",
      c: "Ice sheets preferentially sequester $^{16}\\text{O}$, enriching the global ocean (and foraminiferal calcite) in $^{18}\\text{O}$.",
      d: "Siliciclastic continental detritus does not directly control equilibrium oxygen-isotope incorporation into biogenic calcite."
    },
    summary: "The $^{18}\\text{O}/^{16}\\text{O}$ ratio ($\\delta^{18}\\text{O}$) of foraminiferal calcite depends on seawater temperature (fractionation), ambient seawater $\\delta^{18}\\text{O}$, and global ice volume (continental ice sheets locking up $^{16}\\text{O}$).",
    tags: ["Geochemistry", "Isotope Geochemistry", "Stable Isotopes"],
    keywords: ["oxygen isotopes", "foraminifera", "paleotemperature", "ice volume"]
  },
  {
    year: 2026,
    no: 39,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following sedimentological processes lead(s) to time averaging of fossil record?",
    options: {
      a: "Bioturbation",
      b: "Erosion and redeposition of sediments",
      c: "Compaction",
      d: "Formation of pellets"
    },
    ans: ["a", "b"],
    optionNotes: {
      a: "Burrowing organisms vertically mix fossils of different ages within the same bed.",
      b: "Reworking exhumes older fossils and redeposits them alongside younger remains.",
      c: "Compaction reduces bed thickness/porosity without mixing non-contemporaneous fossils.",
      d: "Fecal pellet formation packages fine sediment/organic matter without mixing fossil assemblages across time."
    },
    summary: "Time averaging mixes non-contemporaneous organisms into a single fossil assemblage, primarily driven by bioturbation (biological mixing) and erosion/redeposition (physical reworking).",
    tags: ["Paleontology", "Principles", "Taphonomy"],
    keywords: ["time averaging", "bioturbation", "reworking", "redeposition"]
  },
  {
    year: 2026,
    no: 40,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "A sandstone bed has an orientation of $360^\\circ/45\\text{W}$. If the true thickness of the bed is 50 m, the width of the outcrop exposed on a flat surface is _________ m (rounded off to one decimal place).",
    answerRanges: [[70.0, 72.0]],
    unit: "m",
    displayAns: "70.7 (accepted: 70.0 to 72.0)",
    summary: "Formula: $W = \\frac{t}{\\sin\\delta}$ on a flat horizontal surface. Substituting $t = 50$ m and true dip $\\delta = 45^\\circ$: $W = \\frac{50}{\\sin 45^\\circ} = 50\\sqrt{2} = 70.71 \\approx 70.7$ m.",
    tags: ["Structural Geology", "Structural Methods", "Geological Maps"],
    keywords: ["outcrop width", "true thickness", "dip"]
  },
  {
    year: 2026,
    no: 41,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "For a chemical system with 5 phases at the invariant point, the number of possible univariant reactions in pressure-temperature space is ____ (answer in integer).",
    answerRanges: [[5, 5]],
    displayAns: "5",
    summary: "By Schreinemakers rules, an invariant point involving $P = C + 2$ phases has exactly $P$ univariant curves radiating from it (each omitting one phase). For 5 phases, the number of univariant reactions is 5.",
    tags: ["Thermodynamics", "Equilibria", "Schreinemakers Rules"],
    keywords: ["invariant point", "univariant reaction", "Schreinemakers"]
  },
  {
    year: 2026,
    no: 42,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "Two tectonic plates, P and Q, move in opposite directions along a transform fault boundary. If the plate velocity of P is 8 cm/year and of Q is 6 cm/year with respect to a fixed reference frame, the relative velocity between P and Q is _______ cm/year (answer in integer).",
    answerRanges: [[14, 14]],
    unit: "cm/year",
    displayAns: "14",
    summary: "Because the two plates move in opposite directions along the transform boundary, their relative velocity adds: $v_{\\text{rel}} = v_P + v_Q = 8 + 6 = 14$ cm/year.",
    tags: ["Tectonics", "Plate Motion", "Plate Motion Numericals"],
    keywords: ["transform fault", "relative velocity", "plate motion"]
  },
  {
    year: 2026,
    no: 43,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "If the atomic mass units of $^{85}\\text{Rb}$ and $^{87}\\text{Rb}$ are 84.912 and 86.901, respectively, then the abundance of $^{87}\\text{Rb}$ is ___________ % (rounded off to nearest integer).\n\n[Use: Average atomic mass of Rb = 85.467 amu]",
    answerRanges: [[27, 29]],
    unit: "%",
    displayAns: "28 (accepted: 27 to 29)",
    summary: "Let $x$ be the fractional abundance of $^{87}\\text{Rb}$: $86.901x + 84.912(1 - x) = 85.467 \\implies 1.989x = 0.555 \\implies x = 0.2790 = 27.90\\% \\approx 28\\%$.",
    tags: ["Geochemistry", "Isotope Geochemistry", "Radiogenic Isotopes & Geochronology"],
    keywords: ["rubidium", "isotopic abundance", "atomic mass"]
  },
  {
    year: 2026,
    no: 44,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "A mineral under crossed nicols displays second order greenish-yellow ($\\Delta_M = 740$ nm) interference colour. On introduction of gypsum plate ($\\Delta_A = 550$ nm) along the length of the mineral orientation, first order grey interference colour is displayed. The net retardation is _________ nm (answer in integer).",
    answerRanges: [[190, 190]],
    unit: "nm",
    displayAns: "190",
    summary: "Since the interference color drops from second-order greenish-yellow to first-order grey, subtraction occurs: $\\Delta_{\\text{net}} = \\Delta_M - \\Delta_A = 740 - 550 = 190$ nm.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Optical Properties"],
    keywords: ["retardation", "gypsum plate", "interference colour", "subtraction"]
  },
  {
    year: 2026,
    no: 45,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following mineral reactions will result in the formation of a diagnostic granulite facies assemblage during regional metamorphism of a pelite?",
    options: {
      a: "$\\text{muscovite} + \\text{staurolite} + \\text{chlorite} = \\text{biotite} + \\text{kyanite} + \\text{quartz} + \\text{H}_2\\text{O}$",
      b: "$\\text{muscovite} + \\text{quartz} = \\text{K-feldspar} + \\text{sillimanite} + \\text{melt}$",
      c: "$\\text{biotite} + \\text{sillimanite} + \\text{quartz} = \\text{cordierite} + \\text{garnet} + \\text{K-feldspar} + \\text{melt}$",
      d: "$\\text{staurolite} + \\text{quartz} = \\text{garnet} + \\text{sillimanite} + \\text{H}_2\\text{O}$"
    },
    ans: "c",
    optionNotes: {
      a: "Typical of the amphibolite facies (kyanite zone).",
      b: "Muscovite dehydration melting marks the upper amphibolite facies.",
      c: "Biotite dehydration melting producing anhydrous cordierite + garnet + K-feldspar + melt is diagnostic of granulite facies pelites.",
      d: "Staurolite breakdown marks the middle–upper amphibolite facies transition."
    },
    summary: "In pelitic rocks, biotite dehydration melting ($\\text{Bt} + \\text{Sil} + \\text{Qtz} = \\text{Crd} + \\text{Grt} + \\text{Kfs} + \\text{melt}$) produces the classic anhydrous granulite facies assemblage.",
    tags: ["Metamorphic Petrology", "Metamorphic Processes", "Pelitic"],
    alsoTags: [["Metamorphic Petrology", "Metamorphic Rocks", "Facies & Grade"]],
    keywords: ["granulite facies", "pelite", "biotite dehydration melting"]
  },
  {
    year: 2026,
    no: 46,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "The given table shows modal volume percentage of quartz, alkali feldspar and plagioclase in coarse-grained rocks, X and Y. Which of the following rock names of X and Y are CORRECT according to the IUGS classification?",
    table: {
      headers: ["Mineral", "X (volume %)", "Y (volume %)"],
      rows: [
        ["Quartz", "15", "25"],
        ["Plagioclase", "20", "60"],
        ["Alkali feldspar", "65", "15"]
      ]
    },
    options: {
      a: "X – Alkali feldspar granite; Y – Tonalite",
      b: "X – Granodiorite; Y – Granite",
      c: "X – Alkali feldspar granite; Y – Quartz monzonite",
      d: "X – Quartz syenite; Y – Granodiorite"
    },
    ans: "d",
    optionNotes: {
      a: "X has only 15% Q (< 20%, so not granite); Y has P/(A+P) = 80% (< 90%, so not tonalite).",
      b: "Reverses feldspar proportions completely.",
      c: "Both rock names are outside the plotted QAP fields.",
      d: "X: Q = 15% (5–20%), P/(A+P) = 20/85 = 23.5% (10–35%) → Quartz syenite. Y: Q = 25% (20–60%), P/(A+P) = 60/75 = 80% (65–90%) → Granodiorite."
    },
    summary: "On the IUGS QAP diagram, Rock X (Q = 15%, P/(A+P) = 23.5%) plots as quartz syenite, and Rock Y (Q = 25%, P/(A+P) = 80%) plots as granodiorite.",
    tags: ["Igneous Petrology", "Igneous Rocks", "Classification"],
    keywords: ["IUGS", "QAP diagram", "quartz syenite", "granodiorite"]
  },
  {
    year: 2026,
    no: 47,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "The ternary diagram given below shows phase relations for the Anorthite-Diopside-Forsterite system at 1 bar pressure. Broken lines represent isotherms with temperature in $^\\circ$C. If ‘P’ is the initial melt composition, which one of the following is the CORRECT sequence of crystallization assuming equilibrium between crystal and melt?",
    media: {
      src: "assets/gate/2026/q47.webp",
      alt: "Anorthite-Diopside-Forsterite ternary phase diagram at 1 bar with isotherms, primary phase fields (An+M, Di+M, Fo+M, Sp+M), and starting melt composition P in the Fo+M field"
    },
    options: {
      a: "[Fo] $\\rightarrow$ [Fo + Di] $\\rightarrow$ [Fo + Di + An]",
      b: "[Fo] $\\rightarrow$ [Fo + An] $\\rightarrow$ [Fo + An + Di]",
      c: "[Fo] $\\rightarrow$ [Fo + Sp] $\\rightarrow$ [Fo + Sp + An]",
      d: "[Fo] $\\rightarrow$ [Fo + An] $\\rightarrow$ [Fo + An + Sp]"
    },
    ans: "b",
    optionNotes: {
      a: "The melt path leaving Fo+M hits the Fo–An cotectic first, not the Fo–Di cotectic.",
      b: "Cooling P in Fo+M crystallizes Fo first, driving melt away from the Fo apex to hit the Fo+An cotectic, then down-temperature to the Fo+An+Di ternary eutectic.",
      c: "The melt path moves away from Fo and misses the small Sp+M field.",
      d: "Spinel does not crystallize at the final eutectic for composition P."
    },
    summary: "Composition P lies inside the Fo+M field on the An-rich side of the Fo–eutectic join. Drawing a straight line from the Fo apex through P intersects the Fo–An cotectic first, yielding $[\\text{Fo}] \\rightarrow [\\text{Fo} + \\text{An}] \\rightarrow [\\text{Fo} + \\text{An} + \\text{Di}]$.",
    tags: ["Igneous Petrology", "Magmatism", "Magmatic Differentiation"],
    alsoTags: [["Thermodynamics", "Equilibria", "Phase Diagrams"]],
    keywords: ["An-Di-Fo ternary", "equilibrium crystallization", "cotectic"]
  },
  {
    year: 2026,
    no: 48,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Accumulation of which one of the following minerals can explain positive Eu and positive Sr anomalies in the primitive mantle-normalized multielement pattern of an igneous rock?",
    options: {
      a: "Orthoclase",
      b: "Apatite",
      c: "Orthopyroxene",
      d: "Olivine"
    },
    ans: "b",
    optionNotes: {
      a: "Orthoclase (K-feldspar) typically shows positive Eu and Sr anomalies in felsic magmas; however, the official GATE 2026 key lists (B) Apatite (flagged in QA Audit).",
      b: "Official GATE 2026 answer key (note: scientifically questioned—see QA Audit, as apatite typically produces negative Eu anomalies).",
      c: "Orthopyroxene strongly excludes both Eu and Sr.",
      d: "Olivine strongly excludes both Eu and Sr."
    },
    summary: "Official GATE 2026 key marks (B) Apatite. Note: scientifically, K-feldspar (orthoclase) and plagioclase—not apatite—produce positive Eu and Sr anomalies; flagged in QA Audit.",
    tags: ["Igneous Petrology", "Magmatism", "Trace & REE Modelling"],
    keywords: ["Eu anomaly", "Sr anomaly", "spider diagram", "apatite"]
  },
  {
    year: 2026,
    no: 49,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the minerals in Group I with the corresponding elements in Group II.",
    list1Title: "Group-I",
    list1: {
      P: "Smithsonite",
      Q: "Azurite",
      R: "Crocite",
      S: "Marcasite"
    },
    list2Title: "Group-II",
    list2: {
      1: "Lead",
      2: "Iron",
      3: "Zinc",
      4: "Copper"
    },
    options: {
      a: "P-4; Q-1; R-2; S-3",
      b: "P-2; Q-4; R-1; S-3",
      c: "P-3; Q-1; R-4; S-2",
      d: "P-3; Q-4; R-1; S-2"
    },
    ans: "d",
    optionNotes: {
      a: "Mismatches all four minerals.",
      b: "Swaps Smithsonite (Zn) and Marcasite (Fe).",
      c: "Swaps Azurite (Cu) and Crocoite (Pb).",
      d: "Smithsonite ($\\text{ZnCO}_3$) → Zn (3); Azurite ($\\text{Cu}_3(\\text{CO}_3)_2(\\text{OH})_2$) → Cu (4); Crocoite ($\\text{PbCrO}_4$) → Pb (1); Marcasite ($\\text{FeS}_2$) → Fe (2)."
    },
    summary: "Smithsonite is zinc carbonate (3), azurite is copper carbonate hydroxide (4), crocoite (printed 'Crocite') is lead chromate (1), and marcasite is iron disulfide (2).",
    tags: ["Resource Geology", "Ore Basics", "Ore Mineralogy"],
    keywords: ["smithsonite", "azurite", "crocoite", "marcasite"]
  },
  {
    year: 2026,
    no: 50,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the stratigraphic Formations in Group I with the corresponding Geologic Periods in Group II.",
    list1Title: "Group-I",
    list1: {
      P: "Kopili Shale",
      Q: "Raniganj Formation",
      R: "Quilon Formation",
      S: "Dalmiapuram Formation"
    },
    list2Title: "Group-II",
    list2: {
      1: "Permian",
      2: "Eocene",
      3: "Cretaceous",
      4: "Miocene"
    },
    options: {
      a: "P-3; Q-1; R-2; S-4",
      b: "P-2; Q-1; R-4; S-3",
      c: "P-4; Q-1; R-3; S-2",
      d: "P-1; Q-3; R-2; S-4"
    },
    ans: "b",
    optionNotes: {
      a: "Wrongly assigns Kopili, Quilon, and Dalmiapuram.",
      b: "Kopili Shale (Assam–Meghalaya) → Eocene (2); Raniganj Fm (Gondwana) → Permian (1); Quilon Fm (Kerala Basin) → Miocene (4); Dalmiapuram Fm (Cauvery Basin) → Cretaceous (3).",
      c: "Wrongly assigns Kopili, Quilon, and Dalmiapuram.",
      d: "Mismatches all four formations."
    },
    summary: "Kopili Shale is Late Eocene (2), Raniganj Formation is Late Permian (1), Quilon Formation is Early–Middle Miocene (4), and Dalmiapuram Formation is Early Cretaceous (3).",
    tags: ["Stratigraphy", "Indian Stratigraphy", "Peninsular"],
    keywords: ["Kopili Shale", "Raniganj", "Quilon", "Dalmiapuram"]
  },
  {
    year: 2026,
    no: 51,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following chrons of Neogene and Quaternary geomagnetic polarity time scale is arranged in the order from oldest to youngest?",
    options: {
      a: "Brunhes $\\rightarrow$ Matuyama $\\rightarrow$ Gauss $\\rightarrow$ Gilbert",
      b: "Matuyama $\\rightarrow$ Brunhes $\\rightarrow$ Gauss $\\rightarrow$ Gilbert",
      c: "Brunhes $\\rightarrow$ Gauss $\\rightarrow$ Gilbert $\\rightarrow$ Matuyama",
      d: "Gilbert $\\rightarrow$ Gauss $\\rightarrow$ Matuyama $\\rightarrow$ Brunhes"
    },
    ans: "d",
    optionNotes: {
      a: "Youngest to oldest, the reverse of what is asked.",
      b: "Out of chronological order.",
      c: "Out of chronological order.",
      d: "Correct oldest-to-youngest sequence: Gilbert (~5.89–3.58 Ma) → Gauss (~3.58–2.58 Ma) → Matuyama (~2.58–0.78 Ma) → Brunhes (0.78 Ma–present)."
    },
    summary: "From oldest to youngest, the four major Neogene–Quaternary polarity chrons are Gilbert (R) → Gauss (N) → Matuyama (R) → Brunhes (N).",
    tags: ["Stratigraphy", "Stratigraphic Principles", "Chronostratigraphy"],
    alsoTags: [["Earth & Planetary System", "Earth Interior", "Geomagnetism"]],
    keywords: ["GPTS", "Brunhes", "Matuyama", "Gauss", "Gilbert"]
  },
  {
    year: 2026,
    no: 52,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the mineral names in Group I with corresponding space groups in Group II.",
    list1Title: "Group-I",
    list1: {
      P: "Diamond",
      Q: "Coesite",
      R: "Graphite",
      S: "Calcite"
    },
    list2Title: "Group-II",
    list2: {
      1: "P6<sub>3</sub>/mmc",
      2: "R$\\bar{3}$c",
      3: "Fd$\\bar{3}$m",
      4: "C2/c"
    },
    options: {
      a: "P-4; Q-2; R-3; S-1",
      b: "P-1; Q-3; R-2; S-4",
      c: "P-3; Q-4; R-1; S-2",
      d: "P-2; Q-1; R-4; S-3"
    },
    ans: "c",
    optionNotes: {
      a: "Wrongly assigns diamond to monoclinic C2/c.",
      b: "Wrongly assigns diamond to hexagonal P6₃/mmc.",
      c: "Diamond (cubic) → Fd$\\bar{3}$m (3); Coesite (monoclinic) → C2/c (4); Graphite (hexagonal) → P6₃/mmc (1); Calcite (trigonal) → R$\\bar{3}$c (2).",
      d: "Wrongly assigns diamond to trigonal R$\\bar{3}$c."
    },
    summary: "Diamond is cubic ($Fd\\bar{3}m$), coesite is monoclinic ($C2/c$), graphite is hexagonal ($P6_3/mmc$), and calcite is trigonal/rhombohedral ($R\\bar{3}c$).",
    tags: ["Crystallography & Mineralogy", "Crystallography", "Symmetry & Point Groups"],
    keywords: ["space group", "diamond", "coesite", "graphite", "calcite"]
  },
  {
    year: 2026,
    no: 53,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Choose the marked climate zones P, Q, R and S in the figure CORRECTLY from the following options.",
    media: {
      src: "assets/gate/2026/q53.webp",
      alt: "Mean Annual Temperature (°C) vs Mean Annual Precipitation (cm) diagram showing labeled climate zones P, Q, R, and S"
    },
    options: {
      a: "P - Glacial; Q - Arid; R- Tropical; S - Semiarid",
      b: "P - Arid; Q - Semiarid; R- Tropical; S - Glacial",
      c: "P - Glacial; Q - Arid; R- Semiarid; S - Tropical",
      d: "P - Tropical; Q - Arid; R- Semiarid; S - Glacial"
    },
    ans: "c",
    optionNotes: {
      a: "Swaps R (Semiarid) and S (Tropical).",
      b: "Confuses temperature and precipitation axes.",
      c: "P (low T < 0 °C, low–moderate P) → Glacial; Q (very low P < 25 cm, high T) → Arid; R (moderate P ~25–150 cm) → Semiarid; S (high T > 20 °C, high P > 150 cm) → Tropical.",
      d: "Swaps P (Glacial) and S (Tropical)."
    },
    summary: "On the temperature–precipitation diagram: P is cold/below freezing (Glacial), Q is very dry (Arid), R is intermediate precipitation (Semiarid), and S is hot and wet (Tropical).",
    tags: ["Geomorphology", "Landscape Evolution", "Climate & Base Level"],
    keywords: ["climate zones", "temperature-precipitation", "glacial", "arid"]
  },
  {
    year: 2026,
    no: 54,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following statements CORRECTLY describe(s) a parallel fold?",
    options: {
      a: "Inner and outer arcs of the folded layer have same curvature",
      b: "Dip isogons are parallel to the axial plane",
      c: "Orthogonal thickness of the folded layer is constant",
      d: "Dip isogons converge towards core of the fold"
    },
    ans: ["c", "d"],
    optionNotes: {
      a: "Incorrect; in a parallel (concentric) fold, the inner arc is tighter (higher curvature) than the outer arc.",
      b: "Incorrect; parallel dip isogons define a Class 2 (similar) fold.",
      c: "Correct; constant orthogonal thickness ($t_\\alpha = t_0$) defines a Ramsay Class 1B parallel fold.",
      d: "Correct; Class 1B folds have dip isogons perpendicular to bedding that strongly converge toward the fold core."
    },
    summary: "A parallel (Ramsay Class 1B) fold maintains constant orthogonal layer thickness and has dip isogons converging toward the core (and perpendicular to folded layer boundaries).",
    tags: ["Structural Geology", "Structures", "Folds"],
    keywords: ["parallel fold", "Class 1B", "dip isogons", "orthogonal thickness"]
  },
  {
    year: 2026,
    no: 55,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "A hydrothermal solution contains dissolved ions of $\\text{Ca}^{2+}$ and $\\text{SO}_4^{2-}$. If the Saturation Index (SI) of the solution is negative, which of the following statements is/are CORRECT if gypsum is added to the solution?",
    options: {
      a: "Gypsum will precipitate from the solution",
      b: "Gypsum will dissolve in the solution",
      c: "The concentration of $\\text{Ca}^{2+}$ will increase and $\\text{SO}_4^{2-}$ will decrease in the solution",
      d: "The concentrations of both $\\text{Ca}^{2+}$ and $\\text{SO}_4^{2-}$ will increase in the solution"
    },
    ans: ["b", "d"],
    optionNotes: {
      a: "Precipitation requires $\\text{SI} > 0$ (supersaturation).",
      b: "$\\text{SI} = \\log(IAP/K_{sp}) < 0$ means the solution is undersaturated, so added gypsum dissolves.",
      c: "Dissolution of $\\text{CaSO}_4 \\cdot 2\\text{H}_2\\text{O}$ releases both ions stoichiometrically in a 1:1 ratio.",
      d: "Dissolution increases both $[\\text{Ca}^{2+}]$ and $[\\text{SO}_4^{2-}]$ in solution."
    },
    summary: "A negative Saturation Index ($\\text{SI} < 0$) indicates undersaturation ($IAP < K_{sp}$), so added gypsum dissolves and raises both $\\text{Ca}^{2+}$ and $\\text{SO}_4^{2-}$ concentrations.",
    tags: ["Geochemistry", "Aqueous Geochemistry", "Water-Rock Interaction"],
    keywords: ["saturation index", "gypsum", "dissolution", "solubility"]
  },
  {
    year: 2026,
    no: 56,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "The given schematic diagram shows different stages of development of $\\text{S}_2$ foliation after the formation of $\\text{S}_1$ foliation. Which of the following statements CORRECTLY interpret(s) the relationships of porphyroblasts W, X, Y and Z with the matrix?",
    media: {
      src: "assets/gate/2026/q56.webp",
      alt: "Schematic thin-section diagram showing S1 internal foliation and S2 external foliation around porphyroblasts W (straight S1), Y (crenulated S1), X and Z (overgrowing S2)"
    },
    options: {
      a: "‘W’ formed at an early stage of $\\text{S}_2$ foliation",
      b: "‘W’ formed after the growth of porphyroblast ‘Y’",
      c: "‘X’ and ‘Z’ are post-tectonic to $\\text{S}_2$ foliation",
      d: "The sequence of porphyroblast growth is W $\\rightarrow$ Y $\\rightarrow$ X and Z"
    },
    ans: ["a", "c", "d"],
    optionNotes: {
      a: "W traps straight/weakly curved $S_1$ and is wrapped by $S_2$, indicating growth before/at the earliest stage of $S_2$ crenulation.",
      b: "Incorrect; Y encloses crenulated $S_1$ (developing $S_2$), so Y grew *after* W.",
      c: "X and Z overgrow the fully formed $S_2$ foliation without wrapping, making them post-tectonic to $S_2$.",
      d: "Chronological progression from straight $S_1$ (W) → crenulated $S_1$ (Y) → straight $S_2$ (X, Z) is W → Y → X and Z."
    },
    summary: "Internal inclusion trail geometry ($S_i$) relative to external foliation ($S_e$) tracks timing: W (early $S_2$, straight $S_1$ inclusions) → Y (syn-$S_2$, crenulated $S_1$ inclusions) → X and Z (post-$S_2$, overgrowing $S_2$).",
    tags: ["Metamorphic Petrology", "Metamorphic Rocks", "Textures & Structures"],
    keywords: ["porphyroblast", "inclusion trails", "foliation", "post-tectonic"]
  },
  {
    year: 2026,
    no: 57,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "In remote sensing, the parameter(s) that can be estimated in the Thermal Infrared region (3 - 14 $\\mu$m) is/are",
    options: {
      a: "Forest fire",
      b: "Rainfall pattern",
      c: "Ground surface temperature",
      d: "Emissivity"
    },
    ans: ["a", "c", "d"],
    optionNotes: {
      a: "Active fires strongly emit in the mid-wave TIR (3–5 $\\mu$m).",
      b: "Rainfall patterns are primarily retrieved using passive/active microwave and visible/IR cloud-top methods, not direct TIR ground retrieval.",
      c: "Land surface temperature (LST) is the classic retrieval in the 8–14 $\\mu$m TIR window.",
      d: "Surface spectral emissivity is co-estimated from multispectral TIR bands."
    },
    summary: "Thermal infrared remote sensing (3–14 $\\mu$m) directly measures emitted thermal radiation to estimate active forest fires (3–5 $\\mu$m), ground surface temperature, and emissivity (8–14 $\\mu$m).",
    tags: ["Remote Sensing & GIS", "Remote Sensing", "Spectral Regions"],
    keywords: ["thermal infrared", "emissivity", "surface temperature", "forest fire"]
  },
  {
    year: 2026,
    no: 58,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following is/are diagnostic morphological feature(s) of brachiopods?",
    options: {
      a: "Skeleton has pentameral symmetry",
      b: "Dorsal valve",
      c: "Thoracic segments",
      d: "Deltidial plate"
    },
    ans: ["b", "d"],
    optionNotes: {
      a: "Pentameral symmetry is diagnostic of echinoderms.",
      b: "Brachiopods possess a dorsal (brachial) valve and a ventral (pedicle) valve.",
      c: "Thoracic segments are diagnostic of trilobites (arthropods).",
      d: "Deltidial plates cover or restrict the delthyrium in the ventral valve of articulate brachiopods."
    },
    summary: "Brachiopods are characterized by dorsal and ventral valves and deltidial plates around the delthyrium; pentameral symmetry belongs to echinoderms and thoracic segments to trilobites.",
    tags: ["Paleontology", "Fossil Groups", "Invertebrates"],
    keywords: ["brachiopod", "dorsal valve", "deltidial plate"]
  },
  {
    year: 2026,
    no: 59,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following is/are diagenetic process(es)?",
    options: {
      a: "Dolomitization",
      b: "Flocculation",
      c: "Neomorphism",
      d: "Cementation"
    },
    ans: ["a", "c", "d"],
    optionNotes: {
      a: "Post-depositional chemical replacement of calcite/aragonite by dolomite during diagenesis.",
      b: "Depositional process in which suspended clay particles clump and settle upon meeting saline water.",
      c: "Diagenetic recrystallization and inversion (e.g., aragonite to calcite) of carbonate grains.",
      d: "Classic diagenetic precipitation of pore-filling mineral cements that lithify sediment."
    },
    summary: "Dolomitization, neomorphism, and cementation are all post-depositional diagenetic processes, whereas flocculation is a pre-burial depositional process.",
    tags: ["Sedimentology", "Rocks & Basins", "Sedimentary Petrology"],
    keywords: ["diagenesis", "dolomitization", "neomorphism", "cementation"]
  },
  {
    year: 2026,
    no: 60,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "The figure below shows an infinite-slope model. If $\\tau$ and SS denote the driving shear stress and the resisting shear strength, respectively, then $\\tau$ along the failure plane is ____________ $\\times 10^3$ kg/ms<sup>2</sup> (round off to two decimal places).\n\n[Use: d = 2 m; $\\rho_{\\text{soil}}$ = 2.0 g/cm<sup>3</sup>; g = 9.8 m/s<sup>2</sup>]",
    media: {
      src: "assets/gate/2026/q60.webp",
      alt: "Infinite slope model showing slope angle 30°, apparent (vertical) slab thickness d, true thickness t, effective normal stress sigma, driving shear stress tau, and resisting shear strength SS"
    },
    answerRanges: [[16.80, 17.10]],
    unit: "× 10<sup>3</sup> kg/ms<sup>2</sup>",
    displayAns: "16.97 (accepted: 16.80 to 17.10)",
    summary: "Formula: $\\tau = \\rho_{\\text{soil}} \\cdot g \\cdot d \\cdot \\sin\\theta \\cos\\theta$. With $\\rho_{\\text{soil}} = 2000\\text{ kg/m}^3$, $g = 9.8\\text{ m/s}^2$, $d = 2\\text{ m}$, $\\theta = 30^\\circ$: $\\tau = 2000 \\times 9.8 \\times 2 \\times 0.5 \\times 0.8660 = 16974.1\\text{ Pa} = 16.97 \\times 10^3\\text{ kg/ms}^2$.",
    tags: ["Engineering Geology & Hazards", "Engineering Structures", "Slope Stability"],
    keywords: ["infinite slope", "shear stress", "factor of safety"]
  },
  {
    year: 2026,
    no: 61,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "An oblique-slip normal fault dipping $60^\\circ\\text{E}$ shows a net slip of 100 m. If the net slip vector has a pitch of $30^\\circ$, then the heave of the fault is ________ m (answer in integer).",
    answerRanges: [[25, 25]],
    unit: "m",
    displayAns: "25",
    summary: "Dip slip $= S_{\\text{net}} \\sin(\\text{pitch}) = 100 \\sin 30^\\circ = 50$ m. Heave $= \\text{dip slip} \\times \\cos(\\text{dip}) = 50 \\cos 60^\\circ = 25$ m.",
    tags: ["Structural Geology", "Structures", "Faults"],
    keywords: ["oblique-slip fault", "net slip", "pitch", "heave"]
  },
  {
    year: 2026,
    no: 62,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "A mafic magma with ‘Sr’ concentration of 400 ppm has undergone 60% fractional crystallization. If ‘Sr’ is incompatible in the mineral assemblage that crystallizes from the magma with a bulk distribution coefficient of 0.2, the concentration of ‘Sr’ in the residual liquid is _____________ ppm (rounded off to nearest integer).",
    answerRanges: [[831, 834]],
    unit: "ppm",
    displayAns: "833 (accepted: 831 to 834)",
    summary: "Rayleigh fractionation: $C_L = C_0 \\cdot F^{(D - 1)}$. With $C_0 = 400$ ppm, melt fraction $F = 1 - 0.60 = 0.40$, and $D = 0.2$: $C_L = 400 \\times (0.40)^{-0.8} = 832.55 \\approx 833$ ppm.",
    tags: ["Igneous Petrology", "Magmatism", "Trace & REE Modelling"],
    keywords: ["Rayleigh fractionation", "bulk distribution coefficient", "strontium"]
  },
  {
    year: 2026,
    no: 63,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "The Fe-Mg exchange reaction between olivine and spinel is the following:\n\n$$\\underset{\\text{(Forsterite)}}{\\text{Mg}_2\\text{SiO}_4} + \\underset{\\text{(Fe-spinel)}}{2\\text{FeAl}_2\\text{O}_4} \\leftrightarrow \\underset{\\text{(Fayalite)}}{\\text{Fe}_2\\text{SiO}_4} + \\underset{\\text{(Mg-spinel)}}{2\\text{MgAl}_2\\text{O}_4}$$
\n\nAssuming ideal solid solutions, the temperature of equilibration between olivine and spinel using the following data is __________ $^\\circ$C (round off to nearest integer).\n\n[Assume that $\\Delta H_r^0$ and $\\Delta S_r^0$ are independent of P and T, and $K_d$ is independent of P]",
    table: {
      headers: ["$\\Delta H_r^0$ (kJ/mol)", "$\\Delta S_r^0$ (J/mol·K)", "$K_d = \\left[\\frac{(X_{\\text{Fe}}^{\\text{Ol}})(X_{\\text{Mg}}^{\\text{Sp}})}{(X_{\\text{Mg}}^{\\text{Ol}})(X_{\\text{Fe}}^{\\text{Sp}})}\\right]^2$", "$R$ (J/mol·K)"],
      rows: [
        ["-10.91", "-3.90", "3.024", "8.314"]
      ]
    },
    answerRanges: [[555, 565]],
    unit: "°C",
    displayAns: "560 (accepted: 555 to 565)",
    summary: "At equilibrium, $\\Delta G = \\Delta H_r^0 - T\\Delta S_r^0 + RT\\ln K_d = 0 \\implies T = \\frac{-\\Delta H_r^0}{R\\ln K_d - \\Delta S_r^0} = \\frac{10910}{8.314\\ln(3.024) + 3.90} = 832.82\\text{ K} = 559.67\\,^\\circ\\text{C} \\approx 560\\,^\\circ\\text{C}$.",
    tags: ["Metamorphic Petrology", "Metamorphic Processes", "Thermobarometry"],
    alsoTags: [["Thermodynamics", "Energy Relations", "Free Energy"]],
    keywords: ["olivine-spinel thermometer", "geothermometry", "Kd"]
  },
  {
    year: 2026,
    no: 64,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "The bore hole distribution of a massive sulphide deposit represented in the form of equilateral triangular pattern is given below. If the average thickness of the ore body is 30 m, the tonnage in the shaded area is ________ million tons (rounded off to two decimal places).\n\n[Use: Bulk density of ore body = 4400 kg/m<sup>3</sup>]",
    media: {
      src: "assets/gate/2026/q64.webp",
      alt: "Equilateral triangular grid of boreholes BH-1 to BH-7 with side length 300 m; the shaded triangle is BH-1, BH-2, BH-5"
    },
    answerRanges: [[5.00, 5.25]],
    unit: "million tons",
    displayAns: "5.14 (accepted: 5.00 to 5.25)",
    summary: "Area of equilateral triangle ($a = 300$ m): $A = \\frac{\\sqrt{3}}{4}(300)^2 = 38{,}971.14\\text{ m}^2$. Volume $= A \\times 30 = 1{,}169{,}134.3\\text{ m}^3$. Tonnage $= V \\times 4.4\\text{ t/m}^3 = 5{,}144{,}191\\text{ t} \\approx 5.14$ million tons.",
    tags: ["Resource Geology", "Exploration & Mining", "Reserve Estimation"],
    keywords: ["equilateral triangle", "ore tonnage", "borehole grid"]
  },
  {
    year: 2026,
    no: 65,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "An aquifer has a surface area of 100 km<sup>2</sup>. With no recharge, assume that pumping out $2 \\times 10^7$ m<sup>3</sup> of ground water resulted in a drop of the water table by 6 m. If the aquifer has a specific retention of 15 %, then the porosity of the aquifer is _____ % (rounded off to one decimal place).",
    answerRanges: [[18.0, 18.5]],
    unit: "%",
    displayAns: "18.3 (accepted: 18.0 to 18.5)",
    summary: "Specific yield $S_y = \\frac{V}{A \\cdot \\Delta h} = \\frac{2 \\times 10^7}{10^8 \\times 6} = 0.0333 = 3.33\\%$. Porosity $n = S_y + S_r = 3.33\\% + 15\\% = 18.33\\% \\approx 18.3\\%$.",
    tags: ["Hydrogeology", "Aquifers", "Aquifer Properties"],
    keywords: ["porosity", "specific yield", "specific retention"]
  }
]);