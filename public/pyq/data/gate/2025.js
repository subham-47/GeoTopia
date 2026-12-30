/**
 * GeoPYQ Studio v5 — GATE Geology & Geophysics (GG1) 2025
 * Source: GG25.pdf (Organizing Institute: IIT Roorkee)
 * Answer Key: GG25_Keys.pdf (valid for Q1–Q26 GA + Part A only; Q27–Q65 independently solved)
 * Scope: GA (Q1–Q10) + Part A Common (Q11–Q26) + Part B1 Geology (Q27–Q65)
 * File: public/pyq/data/gate/2025.js
 */
window.PYQ_DB.register("GATE", "2025", [
  {
    year: 2025,
    no: 1,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "Is there any good show _______ television tonight?\n\nSelect the most appropriate option to complete the above sentence.",
    options: {
      a: "in",
      b: "at",
      c: "within",
      d: "on"
    },
    ans: "d",
    optionNotes: {
      a: "Unidiomatic for broadcast media ('in television' is incorrect).",
      b: "Unidiomatic for programs aired on TV.",
      c: "Unidiomatic; denotes spatial enclosure.",
      d: "Correct idiomatic preposition for broadcast media ('on television')."
    },
    summary: "Standard English usage pairs broadcast media such as television and radio with the preposition 'on'.",
    tags: ["General Aptitude", "Verbal", "Grammar"]
  },
  {
    year: 2025,
    no: 2,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "As the police officer was found guilty of embezzlement, he was _______ dismissed from the service in accordance with the Service Rules.\n\nSelect the most appropriate option to complete the above sentence.",
    options: {
      a: "sumptuously",
      b: "brazenly",
      c: "unintentionally",
      d: "summarily"
    },
    ans: "d",
    optionNotes: {
      a: "Means luxuriously/extravagantly; nonsensical here.",
      b: "Means boldly/shamelessly; does not fit a formal dismissal under rules.",
      c: "Contradicts a deliberate rule-based dismissal.",
      d: "Means immediately and without delay or further formality — the standard legal/administrative term."
    },
    summary: "'Summarily dismissed' is the exact legal and administrative phrase for immediate dismissal without prolonged formalities following a finding of guilt.",
    tags: ["General Aptitude", "Verbal", "Vocabulary"]
  },
  {
    year: 2025,
    no: 3,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "The sum of the following infinite series is:\n\n$$\\frac{1}{1!} + \\frac{1}{2!} + \\frac{1}{3!} + \\frac{1}{4!} + \\frac{1}{5!} + \\cdots$$",
    options: {
      a: "$\\pi$",
      b: "$1 + e$",
      c: "$e - 1$",
      d: "$e$"
    },
    ans: "c",
    optionNotes: {
      a: "Unrelated irrational constant.",
      b: "Adds 1 instead of subtracting the missing $1/0!$ term.",
      c: "Since $e = \\frac{1}{0!} + \\frac{1}{1!} + \\frac{1}{2!} + \\cdots$, omitting $\\frac{1}{0!} = 1$ leaves $e - 1$.",
      d: "Would require the leading $\\frac{1}{0!} = 1$ term."
    },
    summary: "The Maclaurin series for $e^1$ is $1 + \\frac{1}{1!} + \\frac{1}{2!} + \\cdots = e$. Because the initial $1/0! = 1$ term is absent, the sum equals $e - 1$.",
    tags: ["General Aptitude", "Quantitative", "Algebra & Series"]
  },
  {
    year: 2025,
    no: 4,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "A thin wire is used to construct all the edges of a cube of 1 m side by bending, cutting and soldering the wire. If the wire is 12 m long, what is the minimum number of cuts required to construct the wire frame to form the cube?",
    options: {
      a: "3",
      b: "4",
      c: "6",
      d: "12"
    },
    ans: "a",
    optionNotes: {
      a: "A cube has 8 odd-degree vertices (degree 3), requiring $8/2 = 4$ continuous wire paths, which takes $4 - 1 = 3$ cuts.",
      b: "4 is the minimum number of wire *pieces*, not cuts.",
      c: "Not optimal; allows too many disjoint segments.",
      d: "Cuts every single edge individually instead of bending continuously."
    },
    summary: "Every vertex of a cube has odd degree (3). By Euler's trail theorem, 8 odd vertices require at least $8/2 = 4$ continuous wire pieces. Producing 4 pieces from 1 single 12 m wire requires a minimum of $4 - 1 = 3$ cuts.",
    tags: ["General Aptitude", "Analytical", "Logic"]
  },
  {
    year: 2025,
    no: 5,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "The figures I, II and III are parts of a sequence. Which one of the following options comes next in the sequence at IV?",
    media: {
      src: "assets/gate/2025/q05.webp",
      alt: "Sequence of three circles with shaded sectors progressing clockwise and increasing in angular span: I (90°), II (120°), III (180°), followed by ?"
    },
    options: {
      a: { img: "assets/gate/2025/q05_a.webp", alt: "Circle with top half shaded (180°)" },
      b: { img: "assets/gate/2025/q05_b.webp", alt: "Circle with ~240° sector shaded on the left and bottom" },
      c: { img: "assets/gate/2025/q05_c.webp", alt: "Circle with ~150° sector shaded on the left" },
      d: { img: "assets/gate/2025/q05_d.webp", alt: "Circle with ~210° sector shaded on the right and bottom" }
    },
    ans: "b",
    optionNotes: {
      a: "Remains at 180° instead of increasing the shaded sector angle.",
      b: "Correctly advances both the starting edge clockwise and expands the shaded sector to ~240°.",
      c: "Shaded area decreases instead of growing.",
      d: "Incorrect clockwise rotation of the sector boundaries."
    },
    summary: "From I to III, the shaded sector rotates clockwise while its central angle expands monotonically ($90^\\circ \\rightarrow 120^\\circ \\rightarrow 180^\\circ$), leading to (B).",
    tags: ["General Aptitude", "Spatial", "2D & 3D Patterns"]
  },
  {
    year: 2025,
    no: 6,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "“Why do they pull down and do away with crooked streets, I wonder, which are my delight, and hurt no man living? Every day the wealthier nations are pulling down one or another in their capitals and their great towns: they do not know why they do it; neither do I. It ought to be enough, surely, to drive the great broad ways which commerce needs and which are the life-channels of a modern city, without destroying all history and all the humanity in between: the islands of the past.”\n(From Hilaire Belloc’s “The Crooked Streets”)\n\nBased only on the information provided in the above passage, which one of the following statements is true?",
    options: {
      a: "The author of the passage takes delight in wondering.",
      b: "The wealthier nations are pulling down the crooked streets in their capitals.",
      c: "In the past, crooked streets were only built on islands.",
      d: "Great broad ways are needed to protect commerce and history."
    },
    ans: "b",
    optionNotes: {
      a: "Misreads the sentence; the author takes delight in the *crooked streets*, not in wondering.",
      b: "Directly supported by: 'Every day the wealthier nations are pulling down one or another in their capitals and their great towns.'",
      c: "Literal misreading of the metaphor 'the islands of the past.'",
      d: "The passage states broad ways serve commerce, not that they protect history."
    },
    summary: "Only option (B) restates a literal fact stated in the passage; the other options misread syntax, metaphor, or author intent.",
    tags: ["General Aptitude", "Verbal", "Comprehension"]
  },
  {
    year: 2025,
    no: 7,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Rohit goes to a restaurant for lunch at about 1 PM. When he enters the restaurant, he notices that the hour and minute hands on the wall clock are exactly coinciding. After about an hour, when he leaves the restaurant, he notices that the clock hands are again exactly coinciding. How much time (in minutes) did Rohit spend at the restaurant?",
    options: {
      a: "$64\\frac{6}{11}$",
      b: "$66\\frac{5}{13}$",
      c: "$65\\frac{5}{11}$",
      d: "$66\\frac{6}{13}$"
    },
    ans: "c",
    optionNotes: {
      a: "Underestimates the relative angular speed between the hands.",
      b: "Incorrect denominator (13 instead of 11).",
      c: "Relative speed is $5.5^\\circ/\\text{min}$, so $360^\\circ / 5.5^\\circ = \\frac{720}{11} = 65\\frac{5}{11}$ min.",
      d: "Incorrect denominator (13 instead of 11)."
    },
    summary: "The minute hand gains $6^\\circ - 0.5^\\circ = 5.5^\\circ = \\frac{11}{2}^\\circ$ per minute on the hour hand. Between consecutive coincidences ($360^\\circ$ apart), the elapsed time is $\\frac{360}{11/2} = \\frac{720}{11} = 65\\frac{5}{11}$ minutes.",
    tags: ["General Aptitude", "Quantitative", "Arithmetic"]
  },
  {
    year: 2025,
    no: 8,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "A color model is shown in the figure with color codes: Yellow (Y), Magenta (M), Cyan (Cy), Red (R), Blue (Bl), Green (G), and Black (K).\n\nWhich one of the following options displays the color codes that are consistent with the color model?",
    media: {
      src: "assets/gate/2025/q08.webp",
      alt: "Three-circle subtractive CMY Venn diagram showing Y+M=R, Y+Cy=G, M+Cy=Bl, and Y+M+Cy=K"
    },
    options: {
      a: { img: "assets/gate/2025/q08_a.webp", alt: "Diamond-and-circle overlap diagram with matching Y, M, Cy, R, G, Bl, K overlaps" },
      b: { img: "assets/gate/2025/q08_b.webp", alt: "Overlap diagram with inconsistent G/Bl labels" },
      c: { img: "assets/gate/2025/q08_c.webp", alt: "Overlap diagram with inconsistent Bl label in Y+Cy overlap" },
      d: { img: "assets/gate/2025/q08_d.webp", alt: "Overlap diagram with inconsistent R/Bl labels" }
    },
    ans: "a",
    optionNotes: {
      a: "Every two-shape overlap (Y+M=R, Y+Cy=G, M+Cy=Bl) and three-shape overlap (Y+M+Cy=K) is consistent.",
      b: "Violates the pairwise overlap rules from the reference model.",
      c: "Violates the pairwise overlap rules from the reference model.",
      d: "Violates the pairwise overlap rules from the reference model."
    },
    summary: "Checking every intersecting region against the subtractive rules ($Y+M=R$, $Y+Cy=G$, $M+Cy=Bl$, $Y+M+Cy=K$) confirms that only (A) is fully consistent.",
    tags: ["General Aptitude", "Spatial", "2D & 3D Patterns"]
  },
  {
    year: 2025,
    no: 9,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "A circle with center at $(x, y) = (0.5, 0)$ and radius $= 0.5$ intersects with another circle with center at $(x, y) = (1, 1)$ and radius $= 1$ at two points. One of the points of intersection $(x, y)$ is:",
    options: {
      a: "$(0, 0)$",
      b: "$(0.2, 0.4)$",
      c: "$(0.5, 0.5)$",
      d: "$(1, 2)$"
    },
    ans: "b",
    optionNotes: {
      a: "Distance from $(1,1)$ is $\\sqrt{2} \\neq 1$.",
      b: "$(0.2-0.5)^2 + 0.4^2 = 0.09 + 0.16 = 0.25 = 0.5^2$ and $(0.2-1)^2 + (0.4-1)^2 = 0.64 + 0.36 = 1.0 = 1^2$.",
      c: "Distance from $(1,1)$ is $\\sqrt{0.5} \\neq 1$.",
      d: "Does not lie on the first circle."
    },
    summary: "Substituting $(0.2, 0.4)$ satisfies both circle equations: $(x-0.5)^2 + y^2 = 0.25$ and $(x-1)^2 + (y-1)^2 = 1$.",
    tags: ["General Aptitude", "Quantitative", "Geometry"]
  },
  {
    year: 2025,
    no: 10,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "An object is said to have an $n$-fold rotational symmetry if the object, rotated by an angle of $\\frac{2\\pi}{n}$, is identical to the original.\n\nWhich one of the following objects exhibits 4-fold rotational symmetry about an axis perpendicular to the plane of the screen?\n\nNote: The figures shown are representative.",
    options: {
      a: { img: "assets/gate/2025/q10_a.webp", alt: "Cross-shaped arrangement of 5 squares with black dots not placed symmetrically under 90° rotation" },
      b: { img: "assets/gate/2025/q10_b.webp", alt: "Cross-shaped arrangement of 5 squares with one dot in each outer square rotating identically every 90°" },
      c: { img: "assets/gate/2025/q10_c.webp", alt: "Cross-shaped arrangement of 5 squares with asymmetric dot placement" },
      d: { img: "assets/gate/2025/q10_d.webp", alt: "Cross-shaped arrangement of 5 squares with asymmetric dot placement" }
    },
    ans: "b",
    optionNotes: {
      a: "Rotating by $90^\\circ$ moves the dots onto different corner positions.",
      b: "Each of the 4 outer arm dots maps precisely onto the next arm's dot upon a $90^\\circ$ ($2\\pi/4$) rotation.",
      c: "Does not remain invariant under $90^\\circ$ rotation.",
      d: "Does not remain invariant under $90^\\circ$ rotation."
    },
    summary: "A 4-fold rotation axis requires the entire pattern—including the dot inside each outer square—to map identically onto itself after a $90^\\circ$ rotation, which holds only for (B).",
    tags: ["General Aptitude", "Spatial", "Shape Transformation"]
  },
  {
    year: 2025,
    no: 11,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "The most volcanically active body in our Solar System is",
    options: {
      a: "Mars",
      b: "Io",
      c: "Moon",
      d: "Venus"
    },
    ans: "b",
    optionNotes: {
      a: "Hosts Olympus Mons but is largely volcanically dormant today.",
      b: "Jupiter's innermost Galilean moon Io is continuously heated by tidal flexing and hosts hundreds of active volcanoes.",
      c: "Geologically dead with ancient mare basalts.",
      d: "Volcanically active in patches, but far less active than Io."
    },
    summary: "Intense tidal heating caused by orbital resonance with Europa and Ganymede makes Jupiter's moon Io the most volcanically active body in the Solar System.",
    tags: ["Earth & Planetary System", "Solar System", "Planets & Moons"]
  },
  {
    year: 2025,
    no: 12,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "A type of fold which is relatively sharp and angular at its synformal and antiformal hinges is known as",
    options: {
      a: "Fan fold",
      b: "Drag fold",
      c: "Chevron fold",
      d: "Dome"
    },
    ans: "c",
    optionNotes: {
      a: "A fold whose limbs dip toward each other in the axial region (not defined by sharp angular hinges).",
      b: "Minor parasitic fold generated by slip between competent beds.",
      c: "Straight limbs meeting at sharp, angular, symmetrical hinges define a chevron fold.",
      d: "Doubly plunging antiformal structure."
    },
    summary: "Chevron folds are characterized by straight planar limbs of roughly equal length meeting at sharp, angular antiformal and synformal hinges.",
    tags: ["Structural Geology", "Structures", "Folds"]
  },
  {
    year: 2025,
    no: 13,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Which one of the following geophysical methods can provide information on deep Earth structures (of the order of 1000 km) with highest resolution?",
    options: {
      a: "Seismic methods",
      b: "Magnetic methods",
      c: "Electrical methods",
      d: "Gravity methods"
    },
    ans: "a",
    optionNotes: {
      a: "Short-wavelength body waves sample the entire mantle and core with the highest spatial resolution.",
      b: "Magnetic anomalies are limited to shallow crustal depths above the Curie isotherm.",
      c: "Electrical/EM sounding rapidly attenuates with depth (skin-depth limitation).",
      d: "Potential-field gravity data suffers from non-uniqueness and lower vertical resolution at deep mantle scales."
    },
    summary: "Seismic wave travel-time and tomographic methods resolve deep mantle and core structures (~1000+ km depth) far more sharply than potential-field or EM methods.",
    tags: ["Geophysical Prospecting", "Methods", "Seismic"]
  },
  {
    year: 2025,
    no: 14,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "The continuous series of Bowen’s reaction series is represented by",
    options: {
      a: "the orthoclase - albite feldspar system",
      b: "the anorthite - albite system",
      c: "the forsterite - fayalite system",
      d: "the diopside - anorthite system"
    },
    ans: "b",
    optionNotes: {
      a: "Alkali feldspar series; forms below the main continuous plagioclase branch.",
      b: "Plagioclase solid solution from Ca-rich anorthite to Na-rich albite constitutes Bowen's continuous reaction series.",
      c: "Olivine solid solution is part of the discontinuous branch.",
      d: "Classic binary eutectic system, not Bowen's continuous series."
    },
    summary: "Bowen's continuous reaction series tracks the gradual coupled substitution ($\\text{Ca}^{2+} + \\text{Al}^{3+} \\leftrightarrow \\text{Na}^+ + \\text{Si}^{4+}$) across the plagioclase solid-solution series from anorthite to albite.",
    tags: ["Igneous Petrology", "Magmatism", "Magmatic Differentiation"]
  },
  {
    year: 2025,
    no: 15,
    section: "Part A",
    marks: 1,
    type: "msq",
    q: "Which of the following time boundaries correspond(s) to major mass extinction events?",
    options: {
      a: "Cretaceous - Paleogene",
      b: "Paleogene - Neogene",
      c: "Permian - Triassic",
      d: "Precambrian - Cambrian"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "K–Pg (~66 Ma) is one of the Big Five mass extinctions (non-avian dinosaurs, ammonites).",
      b: "Not one of the Big Five major mass extinctions.",
      c: "P–T (~252 Ma) is the largest mass extinction in Earth's history ('Great Dying').",
      d: "Marks the Cambrian explosion/diversification of shelly metazoans rather than a Big Five mass extinction."
    },
    summary: "The Cretaceous–Paleogene (K–Pg) and Permian–Triassic (P–T) boundaries mark two of the 'Big Five' Phanerozoic mass extinction events.",
    tags: ["Paleontology", "Principles", "Evolution & Extinction"]
  },
  {
    year: 2025,
    no: 16,
    section: "Part A",
    marks: 1,
    type: "nat",
    q: "A watershed has an area of 74 km<sup>2</sup>. The stream network within this watershed consists of three different stream orders. The stream lengths in each order are as follows:\n\nI<sup>st</sup> order streams: 3 km, 2.5 km, 4 km, 3 km, 2 km, 5 km\nII<sup>nd</sup> order streams: 10 km, 15 km, 7 km\nIII<sup>rd</sup> order streams: 30 km\n\nThe drainage density of the watershed is __________ km/km<sup>2</sup>\n(Round off to two decimal places)",
    answerRanges: [[1.08, 1.13]],
    unit: "km/km<sup>2</sup>",
    displayAns: "1.10 (accepted: 1.08 to 1.13)",
    summary: "Formula: $D_d = \\frac{\\sum L}{A}$. Total length $\\sum L = (3+2.5+4+3+2+5) + (10+15+7) + 30 = 19.5 + 32 + 30 = 81.5$ km. Thus $D_d = \\frac{81.5}{74} = 1.1014 \\approx 1.10$ km/km$^2$.",
    tags: ["Geomorphology", "Geomorphic Processes", "Fluvial"]
  },
  {
    year: 2025,
    no: 17,
    section: "Part A",
    marks: 1,
    type: "nat",
    q: "A sample contains 7 wt% CaO and 5 wt% MgO. The molar ratio of CaO to MgO in the sample is ___________\n(Round off to two decimal places)",
    answerRanges: [[0.95, 1.05]],
    displayAns: "1.01 (accepted: 0.95 to 1.05)",
    summary: "Moles of CaO $= \\frac{7}{56.08} = 0.1248$ mol; moles of MgO $= \\frac{5}{40.30} = 0.1241$ mol. Molar ratio $= \\frac{0.1248}{0.1241} = 1.006 \\approx 1.01$.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Cation Recalculation"]
  },
  {
    year: 2025,
    no: 18,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "Select the option that lists oxide minerals only.",
    options: {
      a: "Spinel, Corundum, Rutile",
      b: "Olivine, Pyroxene, Magnetite",
      c: "Apatite, Galena, Monazite",
      d: "Fluorite, Halite, Calcite"
    },
    ans: "a",
    optionNotes: {
      a: "Spinel ($\\text{MgAl}_2\\text{O}_4$), corundum ($\\text{Al}_2\\text{O}_3$), and rutile ($\\text{TiO}_2$) are all oxides.",
      b: "Olivine and pyroxene are silicates; only magnetite is an oxide.",
      c: "Apatite and monazite are phosphates; galena is a sulfide.",
      d: "Fluorite and halite are halides; calcite is a carbonate."
    },
    summary: "Spinel, corundum, and rutile belong strictly to the oxide mineral class.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Mineral Classification"]
  },
  {
    year: 2025,
    no: 19,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "Consider two intersecting, north-easterly striking and south-easterly dipping dikes Y1 and Y2, which are exposed on an east-west trending vertical wall of a granite (X) quarry as shown below.\n\nThe angle that the dikes make with the horizontal on the quarry wall is",
    media: {
      src: "assets/gate/2025/q19.webp",
      alt: "Vertical east-west quarry wall showing granite X cut by two dipping dikes Y1 and Y2"
    },
    options: {
      a: "true dip",
      b: "apparent dip",
      c: "rake",
      d: "attitude of foliation"
    },
    ans: "b",
    optionNotes: {
      a: "True dip is only observed on a vertical face perpendicular to the strike (i.e., NW–SE for a NE–SW striking dike).",
      b: "An E–W vertical face is oblique to the NE–SW strike, so the angle measured from horizontal is an apparent dip.",
      c: "Rake (pitch) is measured within the plane of the dike from its strike line.",
      d: "Dikes are discordant tabular intrusions, not foliations."
    },
    summary: "Any vertical section oblique (not perpendicular) to the strike of a dipping planar feature displays its apparent dip, which is always less than the true dip.",
    tags: ["Structural Geology", "Structures", "Primary Structures"]
  },
  {
    year: 2025,
    no: 20,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "The ratio of P-wave to S-wave velocities, $V_p/V_s$, within the Earth depends on",
    options: {
      a: "bulk modulus",
      b: "shear modulus",
      c: "density",
      d: "coefficient of internal friction"
    },
    ans: ["a", "b"],
    optionNotes: {
      a: "$V_p/V_s = \\sqrt{\\frac{K}{\\mu} + \\frac{4}{3}}$, so it directly depends on bulk modulus $K$.",
      b: "Directly depends on shear modulus $\\mu$.",
      c: "Density $\\rho$ cancels out completely in the ratio $V_p/V_s$.",
      d: "Failure parameter, not an elastic wave-velocity modulus."
    },
    summary: "Since $V_p = \\sqrt{(K + \\frac{4}{3}\\mu)/\\rho}$ and $V_s = \\sqrt{\\mu/\\rho}$, density cancels and $\\frac{V_p}{V_s} = \\sqrt{\\frac{K}{\\mu} + \\frac{4}{3}}$ depends strictly on bulk modulus ($K$) and shear modulus ($\\mu$).",
    tags: ["Earth & Planetary System", "Earth Interior", "Seismic Waves"]
  },
  {
    year: 2025,
    no: 21,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Three pixels P, Q, and R in an image are characterized by the NDVI values of $+0.84$, $+0.01$, and $-0.89$, respectively. Which of the following options is/are correct?",
    options: {
      a: "P is from vegetation area and Q is from barren land",
      b: "Q is from water body and R is from barren land",
      c: "Q is from barren land and R is from water body",
      d: "P is from vegetation area and Q is from water body"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Healthy dense vegetation has high positive NDVI (+0.6 to +0.9); barren rock/soil is near 0 (+0.01).",
      b: "Reverses barren land and water body.",
      c: "Q (+0.01) represents barren land and R (−0.89) strongly negative represents a water body.",
      d: "Q (+0.01) is barren land, not water."
    },
    summary: "NDVI ranges from $-1$ to $+1$: dense vegetation gives high positive values (P: $+0.84$), barren soil/rock stays near zero (Q: $+0.01$), and water bodies give negative values (R: $-0.89$).",
    tags: ["Remote Sensing & GIS", "Remote Sensing", "Image Processing"]
  },
  {
    year: 2025,
    no: 22,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Which of the following can indicate the presence of significant sub-surface iron mineralization?",
    options: {
      a: "Free air gravity anomaly",
      b: "Bouguer gravity anomaly",
      c: "Magnetic anomaly",
      d: "Electrical resistivity measurements"
    },
    ans: ["b", "c"],
    optionNotes: {
      a: "Free-air anomaly does not remove topographic rock mass, making it unsuitable for subsurface density anomalies on land.",
      b: "Iron ores are very dense and produce strong positive Bouguer gravity anomalies.",
      c: "Iron-bearing minerals (especially magnetite) produce strong magnetic anomalies.",
      d: "Not as diagnostic on its own compared to gravity and magnetic anomalies for iron mineralization."
    },
    summary: "Subsurface iron mineralization is primarily detected by combined positive Bouguer gravity anomalies (high density) and strong magnetic anomalies (high susceptibility).",
    tags: ["Geophysical Prospecting", "Methods", "Magnetic"]
  },
  {
    year: 2025,
    no: 23,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Which of the following statements is/are correct regarding the magnetic field lines of the Earth, at the magnetic poles and the magnetic equator?",
    options: {
      a: "Horizontal at the equator",
      b: "Vertical at the poles",
      c: "Horizontal at the poles",
      d: "Vertical at the equator"
    },
    ans: ["a", "b"],
    optionNotes: {
      a: "Magnetic inclination (dip) is $0^\\circ$ at the magnetic equator (horizontal field lines).",
      b: "Magnetic inclination (dip) is $\\pm 90^\\circ$ at the magnetic poles (vertical field lines).",
      c: "Opposite of actual geomagnetic dipole geometry.",
      d: "Opposite of actual geomagnetic dipole geometry."
    },
    summary: "For Earth's geocentric axial dipole field ($\\tan I = 2\\tan\\lambda$), field lines are horizontal ($I = 0^\\circ$) at the magnetic equator and vertical ($I = \\pm 90^\\circ$) at the magnetic poles.",
    tags: ["Earth & Planetary System", "Earth Interior", "Geomagnetism"]
  },
  {
    year: 2025,
    no: 24,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "If the lowest Digital Number (DN) value in an image of 10-bit radiometric resolution is 0, then the maximum DN value of that image is _________\n(Answer in integer)",
    answerRanges: [[1023, 1023]],
    displayAns: "1023",
    summary: "A $b$-bit image has $2^b$ distinct DN levels ranging from $0$ to $2^b - 1$. For $b = 10$: $\\text{DN}_{\\max} = 2^{10} - 1 = 1024 - 1 = 1023$.",
    tags: ["Remote Sensing & GIS", "Remote Sensing", "Image Processing"]
  },
  {
    year: 2025,
    no: 25,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "If one liter of water at pH 7 is mixed with one liter of water at pH 6, the resulting pH of the mixture is ____________\n(Round off to two decimal places)",
    answerRanges: [[6.22, 6.30]],
    displayAns: "6.26 (accepted: 6.22 to 6.30)",
    summary: "Mixing equal volumes averages $[\\text{H}^+]$: $[\\text{H}^+]_{\\text{mix}} = \\frac{10^{-7} + 10^{-6}}{2} = 5.5 \\times 10^{-7}\\text{ M}$. Thus $\\text{pH} = -\\log_{10}(5.5 \\times 10^{-7}) = 6.2596 \\approx 6.26$.",
    tags: ["Geochemistry", "Aqueous Geochemistry", "Water Chemistry"]
  },
  {
    year: 2025,
    no: 26,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "A hillslope is shown below. If the area over the failure plane is 50 m<sup>2</sup> and the weight of the hillslope material (W) is 2000 tons, the Factor of Safety (FOS) for this hillslope in dry conditions is ______________\n\n(Cohesion along failure plane $= 196$ KPa, dip of failure plane $= 60^\\circ$, and internal friction angle $= 30^\\circ$).\n\n(Round off to two decimal places)",
    media: {
      src: "assets/gate/2025/q26.webp",
      alt: "Dry planar hillslope failure block dipping 60° showing weight W, normal stress, and shear stress along failure plane"
    },
    answerRanges: [[0.85, 0.95]],
    displayAns: "0.91 (accepted: 0.85 to 0.95)",
    summary: "Weight $W = 2000 \\times 9.8 = 19{,}600$ kN. Cohesion force $cA = 196 \\times 50 = 9800$ kN. $\\text{FOS} = \\frac{cA + W\\cos 60^\\circ\\tan 30^\\circ}{W\\sin 60^\\circ} = \\frac{9800 + 5658.0}{16974.1} = 0.9107 \\approx 0.91$.",
    tags: ["Engineering Geology & Hazards", "Engineering Structures", "Slope Stability"]
  },
  {
    year: 2025,
    no: 27,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following statements explains why elements Li, Be, and B have low cosmic abundance?",
    options: {
      a: "These elements have low masses and hence, they break apart easily",
      b: "These elements have low binding energies which makes them unstable at high temperatures at the core of stars",
      c: "The low abundance of these elements is a unique feature of big stars with masses greater than 10 times that of our Sun",
      d: "These elements are highly reactive and hence, unstable"
    },
    ans: "b",
    optionNotes: {
      a: "H and He have lower masses yet are the two most abundant elements in the universe.",
      b: "Low nuclear binding energy causes Li, Be, and B to be bypassed and rapidly destroyed by proton capture in stellar cores.",
      c: "Applies universally across stars, not only $>10\\,M_\\odot$ stars.",
      d: "Chemical reactivity does not govern nuclear cosmic abundances."
    },
    summary: "Li, Be, and B have low nuclear binding energies per nucleon, making them unstable at stellar core temperatures; they are primarily synthesized in trace amounts by cosmic-ray spallation.",
    tags: ["Geochemistry", "Cosmochemistry", "Cosmic Abundance"]
  },
  {
    year: 2025,
    no: 28,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "During a geochemical exploration survey in a hilly terrain, Cu concentration of stream sediments from a third order basin outlet was measured to be 3000 ppm. Considering a catchment area of 10 km<sup>2</sup> and a Cu background value of 200 ppm, which one of the following options is the productivity of this catchment for Cu?",
    options: {
      a: "$1.5 \\times 10^6\\text{ m}^2$",
      b: "$2.8 \\times 10^6\\text{ m}^2$",
      c: "$3.0 \\times 10^6\\text{ m}^2$",
      d: "$3.2 \\times 10^6\\text{ m}^2$"
    },
    ans: "b",
    optionNotes: {
      a: "Incorrect anomaly calculation.",
      b: "Hawkes productivity $P = A \\cdot (C - B)_{\\%} = 10^7\\text{ m}^2 \\times (0.30 - 0.02) = 2.8 \\times 10^6\\text{ m}^2$.",
      c: "Forgets to subtract background value (200 ppm).",
      d: "Adds background instead of subtracting it."
    },
    summary: "Formula: $P = A(C - B)$ where excess concentration is expressed in wt% ($3000 - 200 = 2800\\text{ ppm} = 0.28\\%$). With $A = 10\\text{ km}^2 = 10^7\\text{ m}^2$, $P = 0.28 \\times 10^7 = 2.8 \\times 10^6\\text{ m}^2$.",
    tags: ["Resource Geology", "Exploration & Mining", "Sampling"]
  },
  {
    year: 2025,
    no: 29,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "The combinations listed below represent major minerals observed in four igneous rocks:\n\n(i) Olivine and Anorthite, (ii) K-feldspar and Quartz, (iii) Mg-Ca-pyroxene and Ca-Na-plagioclase, (iv) Amphibole and Na-Ca-plagioclase\n\nArrange these mineral combinations based on decreasing temperature of magma crystallization.",
    options: {
      a: "(i) > (ii) > (iii) > (iv)",
      b: "(i) > (iii) > (iv) > (ii)",
      c: "(i) > (iv) > (iii) > (ii)",
      d: "(ii) > (i) > (iv) > (iii)"
    },
    ans: "b",
    optionNotes: {
      a: "Places K-feldspar + quartz ahead of pyroxene and amphibole.",
      b: "Follows Bowen's reaction series from highest T (Olivine + Anorthite) → Pyroxene + Ca-Na-plag → Amphibole + Na-Ca-plag → lowest T (K-feldspar + Quartz).",
      c: "Swaps amphibole and pyroxene.",
      d: "Places lowest-T felsic pair first."
    },
    summary: "Following Bowen's reaction series from highest to lowest crystallization temperature gives (i) > (iii) > (iv) > (ii).",
    tags: ["Igneous Petrology", "Magmatism", "Magmatic Differentiation"]
  },
  {
    year: 2025,
    no: 30,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Shown below is a schematic plot of $\\varepsilon_{\\text{Nd}}$ (deviation of $^{143}\\text{Nd}/^{144}\\text{Nd}$ in a sample relative to CHUR) versus time. The two solid lines represent the evolution curves for the depleted mantle reservoir and the continental crust. Which one of the four dashed lines, marked 1, 2, 3, and 4, represents the evolution of the CHUR?",
    media: {
      src: "assets/gate/2025/q30.webp",
      alt: "Plot of epsilon Nd vs Age (0 to 4.5 Ga) showing solid diverging lines for Depleted Mantle and Continental Crust and four dashed lines 1, 2, 3, 4"
    },
    options: {
      a: "Line 1",
      b: "Line 2",
      c: "Line 3",
      d: "Line 4"
    },
    ans: "b",
    optionNotes: {
      a: "Slopes downward toward the present (negative $\\varepsilon_{\\text{Nd}}$), unlike CHUR.",
      b: "CHUR defines the reference frame $\\varepsilon_{\\text{Nd}}(t) = 0$ at all times, which is the horizontal dashed Line 2.",
      c: "Slopes upward toward the present (positive $\\varepsilon_{\\text{Nd}}$).",
      d: "Slopes strongly upward toward the present."
    },
    summary: "By definition, $\\varepsilon_{\\text{Nd}}(t)$ measures deviation relative to CHUR, so CHUR always plots as the horizontal line $\\varepsilon_{\\text{Nd}} = 0$ (Line 2).",
    tags: ["Geochemistry", "Isotope Geochemistry", "Mantle Reservoirs"]
  },
  {
    year: 2025,
    no: 31,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following expressions represents porosity of a rock?",
    options: {
      a: "(Solid volume – Pore volume) / Solid volume",
      b: "(Bulk volume – Pore volume) / Bulk volume",
      c: "(Bulk volume – Solid volume) / Solid volume",
      d: "(Bulk volume – Solid volume) / Bulk volume"
    },
    ans: "d",
    optionNotes: {
      a: "Not a valid definition of porosity or void ratio.",
      b: "Gives the solid fraction ($1 - \\phi$).",
      c: "Gives void ratio $e = V_p/V_s$, not porosity.",
      d: "Porosity $\\phi = V_p/V_b = (V_b - V_s)/V_b$."
    },
    summary: "Porosity is the ratio of pore volume to bulk volume: $\\phi = \\frac{V_p}{V_b} = \\frac{V_b - V_s}{V_b}$.",
    tags: ["Hydrogeology", "Aquifers", "Porosity & Permeability"]
  },
  {
    year: 2025,
    no: 32,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Choose the correct option where both organisms do NOT secrete any $\\text{CaCO}_3$ (calcite or aragonite).",
    options: {
      a: "Foraminifera and Coccolithophore",
      b: "Diatom and Radiolaria",
      c: "Diatoms and Corals",
      d: "Foraminifera and Radiolaria"
    },
    ans: "b",
    optionNotes: {
      a: "Both secrete calcareous ($\\text{CaCO}_3$) tests/plates.",
      b: "Both diatoms and radiolaria secrete opaline silica ($\\text{SiO}_2$) skeletons.",
      c: "Corals secrete aragonite ($\\text{CaCO}_3$).",
      d: "Foraminifera secrete calcite ($\\text{CaCO}_3$)."
    },
    summary: "Diatoms and radiolaria are siliceous microfossils ($\\text{SiO}_2$); foraminifera, coccolithophores, and corals all secrete calcium carbonate.",
    tags: ["Paleontology", "Fossil Groups", "Microfossils"]
  },
  {
    year: 2025,
    no: 33,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "From the following optical properties of minerals, select an appropriate option to identify the direction of analyzer and polarizer if the available microscope is without a cross-hair.",
    options: {
      a: "Pleochroism of common hornblende",
      b: "Extinction of diopside",
      c: "Extinction of glaucophane",
      d: "Pleochroism of biotite"
    },
    ans: "d",
    optionNotes: {
      a: "Hornblende has inclined extinction (~12–34°), so maximum absorption is not aligned strictly with cleavage.",
      b: "Diopside has inclined extinction (~38–48°).",
      c: "Glaucophane has slight inclined extinction (~4–6°).",
      d: "Biotite shows parallel extinction and strongest absorption strictly when its `{001}` cleavage is parallel to the polarizer vibration direction."
    },
    summary: "Rotating a biotite flake in PPL until it reaches maximum absorption (darkest brown/green) aligns its `{001}` cleavage strictly parallel to the polarizer direction.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Optical Properties"]
  },
  {
    year: 2025,
    no: 34,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following minerals has crystallographic axes $a_1 = a_2 \\neq c$ and all interaxial angles equal to $90^\\circ$?",
    options: {
      a: "Beryl",
      b: "Barite",
      c: "Plagioclase",
      d: "Zircon"
    },
    ans: "d",
    optionNotes: {
      a: "Hexagonal ($a_1 = a_2 = a_3 \\neq c$, $\\gamma = 120^\\circ$).",
      b: "Orthorhombic ($a \\neq b \\neq c$, $\\alpha = \\beta = \\gamma = 90^\\circ$).",
      c: "Triclinic ($a \\neq b \\neq c$, $\\alpha \\neq \\beta \\neq \\gamma$).",
      d: "Tetragonal ($a_1 = a_2 \\neq c$, $\\alpha = \\beta = \\gamma = 90^\\circ$)."
    },
    summary: "The axial condition $a_1 = a_2 \\neq c$ with $\\alpha = \\beta = \\gamma = 90^\\circ$ defines the tetragonal crystal system, represented here by zircon.",
    tags: ["Crystallography & Mineralogy", "Crystallography", "Symmetry & Point Groups"]
  },
  {
    year: 2025,
    no: 35,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following statements correctly describes the features in the geological map?",
    media: {
      src: "assets/gate/2025/q35.webp",
      alt: "Geological map with topographic contours (300 m to 1050 m) showing Limestone on peaks, Sandstone at mid-elevations, Shale lower down, and Basalt in valleys, with contacts parallel to contours"
    },
    options: {
      a: "Horizontal sedimentary beds above a basalt basement",
      b: "Anticline consisting of sedimentary rocks and basalt",
      c: "Syncline consisting of sedimentary rocks and basalt",
      d: "Steep south-dipping sedimentary beds above a basalt basement"
    },
    ans: "a",
    optionNotes: {
      a: "Every lithological contact runs strictly parallel to the topographic contours, with Limestone capping the highest peaks and Basalt in the lowest valleys.",
      b: "No repetition or strike-dip pattern indicating an anticline.",
      c: "No repetition or strike-dip pattern indicating a syncline.",
      d: "Steeply dipping beds would cut steeply across contours rather than mirroring them."
    },
    summary: "Lithological boundaries parallel topographic contours across the entire map, indicating horizontal beds: Sandstone–Shale–Limestone resting above a Basalt basement in the valleys.",
    tags: ["Structural Geology", "Structural Methods", "Geological Maps"]
  },
  {
    year: 2025,
    no: 36,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "In which one of the following rivers does helical flow play an important role in controlling river dynamics and channel morphology?",
    options: {
      a: "Meandering rivers",
      b: "Straight rivers",
      c: "Braided rivers",
      d: "Bedrock rivers"
    },
    ans: "a",
    optionNotes: {
      a: "Centrifugal force around meander bends drives secondary helical (spiral) flow that erodes the outer cut bank and deposits sediment on the inner point bar.",
      b: "Straight channels lack strong bend-induced centrifugal helical circulation.",
      c: "Braided rivers are dominated by high sediment supply, multiple bars, and channel bifurcation.",
      d: "Bedrock rivers are controlled primarily by abrasion, plucking, and lithologic/structural resistance."
    },
    summary: "Secondary helical flow develops around bends in meandering rivers, transporting sediment laterally from the outer cut bank to the inner point bar and driving bend migration.",
    tags: ["Geomorphology", "Geomorphic Processes", "Fluvial"]
  },
  {
    year: 2025,
    no: 37,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following statements is/are NOT correct for stratigraphy of the Himalaya?",
    options: {
      a: "Tethyan Sedimentary Sequence rocks are of Precambrian age",
      b: "The Lesser Himalayan Sequence rocks are younger than the Higher Himalayan Crystallines",
      c: "The Sub-Himalayan Sequence rocks are younger than the Lesser Himalayan rocks",
      d: "Collisional Himalayan orogeny occurred in the Cenozoic Era"
    },
    ans: ["a"],
    optionNotes: {
      a: "Incorrect; the Tethyan Sedimentary Sequence is dominantly Phanerozoic (Cambrian to Eocene), not Precambrian.",
      b: "Partially debated in detail, though LHS includes younger Neoproterozoic–Paleozoic/Mesozoic cover relative to Paleoproterozoic HHC cores (flagged in QA Audit).",
      c: "Correct; Cenozoic Siwalik foreland sediments of the Sub-Himalaya are younger than Proterozoic–Paleozoic LHS rocks.",
      d: "Correct; India–Asia collision began in the Eocene (Cenozoic Era)."
    },
    summary: "The Tethyan Sedimentary Sequence spans mainly the Phanerozoic (Cambrian–Eocene), making statement (A) clearly incorrect. Sub-Himalayan rocks are younger than the LHS, and Himalayan collision occurred during the Cenozoic.",
    tags: ["Stratigraphy", "Indian Stratigraphy", "Extra-peninsular"]
  },
  {
    year: 2025,
    no: 38,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following factors will REDUCE the chances of landslide failure?",
    options: {
      a: "Increase in shear stress",
      b: "Increase in water content of pore spaces",
      c: "Increase in angle of internal friction",
      d: "Increase in cohesion of soil grains"
    },
    ans: ["c", "d"],
    optionNotes: {
      a: "Higher driving shear stress reduces the Factor of Safety and promotes failure.",
      b: "Higher pore-water pressure lowers effective normal stress, decreasing shear strength and promoting failure.",
      c: "By Mohr–Coulomb ($\\tau_f = c + \\sigma'\\tan\\phi$), increasing $\\phi$ raises resisting shear strength.",
      d: "Increasing cohesion $c$ directly raises resisting shear strength and stabilizes the slope."
    },
    summary: "By the Mohr–Coulomb criterion ($\\tau_f = c + (\\sigma - u)\\tan\\phi$), increasing cohesion ($c$) and internal friction angle ($\\phi$) both raise shear strength and reduce landslide risk.",
    tags: ["Engineering Geology & Hazards", "Hazards & Climate", "Landslides"]
  },
  {
    year: 2025,
    no: 39,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following rock and texture combinations is/are CORRECT?",
    options: {
      a: "Komatiite and Spinifex",
      b: "Gabbro and Ophitic",
      c: "Marble and Granoblastic",
      d: "Basalt and Porphyroblastic"
    },
    ans: ["a", "b", "c"],
    optionNotes: {
      a: "Skeletal/bladed olivine crystals forming spinifex texture are diagnostic of komatiite.",
      b: "Ophitic texture (plagioclase laths enclosed in clinopyroxene) occurs in mafic igneous rocks such as gabbro/dolerite.",
      c: "Recrystallized equidimensional calcite/dolomite grains in marble define granoblastic texture.",
      d: "Incorrect; *porphyritic* is igneous (basalt), whereas *porphyroblastic* is a metamorphic texture."
    },
    summary: "Komatiite–spinifex, gabbro–ophitic, and marble–granoblastic are valid rock–texture pairs. 'Porphyroblastic' is strictly metamorphic, not basaltic.",
    tags: ["Igneous Petrology", "Igneous Rocks", "Textures"]
  },
  {
    year: 2025,
    no: 40,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following statements regarding marine organisms is/are NOT true?",
    options: {
      a: "Foraminifera are multicellular marine organisms",
      b: "Sponges form their spicules with silica",
      c: "Coccolithophores are sea-surface dwelling organisms",
      d: "Species diversity of benthic foraminifera is less than that of planktonic foraminifera"
    },
    ans: ["a", "d"],
    optionNotes: {
      a: "False; foraminifera are single-celled (unicellular) protists.",
      b: "True; many sponges (hexactinellids, demosponges) secrete siliceous spicules.",
      c: "True; coccolithophores are photosynthetic phytoplankton living in the sunlit surface ocean.",
      d: "False; benthic foraminifera have vastly higher species diversity than planktonic foraminifera."
    },
    summary: "Foraminifera are unicellular protists (not multicellular), and benthic foraminifera far exceed planktonic foraminifera in species diversity.",
    tags: ["Paleontology", "Fossil Groups", "Microfossils"]
  },
  {
    year: 2025,
    no: 41,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following rocks is/are characteristic of fossil subduction zones?",
    options: {
      a: "Wollastonite and scapolite bearing skarn",
      b: "Andalusite and staurolite bearing hornfels",
      c: "Garnet and glaucophane bearing blueschist",
      d: "Garnet and omphacite bearing eclogite"
    },
    ans: ["c", "d"],
    optionNotes: {
      a: "Skarns form by metasomatic contact metamorphism around intrusions.",
      b: "Hornfels forms by low-pressure, high-temperature contact metamorphism.",
      c: "Blueschist (garnet + glaucophane) records high-pressure, low-temperature subduction metamorphism.",
      d: "Eclogite (garnet + omphacite) records high/ultra-high-pressure subduction metamorphism."
    },
    summary: "Garnet–glaucophane blueschists and garnet–omphacite eclogites are classic high-pressure, low-temperature index rocks preserved along fossil subduction zones.",
    tags: ["Metamorphic Petrology", "Metamorphic Rocks", "Facies & Grade"]
  },
  {
    year: 2025,
    no: 42,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Compared to Fe, Mg, and Ca, the content of K is extremely low in igneous clinopyroxene. Which of the following CANNOT explain its low abundance?",
    options: {
      a: "$\\text{K}^+$ has a larger ionic radius than $\\text{Fe}^{2+}$, $\\text{Mg}^{2+}$ and $\\text{Ca}^{2+}$",
      b: "K is incompatible and hence, enriched in the continental crust",
      c: "K is fluid mobile and hence, easily leached out of clinopyroxene",
      d: "K has multiple oxidation states"
    },
    ans: "d",
    optionNotes: {
      a: "True; large ionic radius prevents $\\text{K}^+$ from fitting cleanly into clinopyroxene M1/M2 sites.",
      b: "True; strong incompatibility drives K out of early mafic phases into melts/crust.",
      c: "Plausible secondary mobility statement; clearly far less false than (D).",
      d: "Completely false; potassium is an alkali metal exhibiting exclusively the $+1$ oxidation state in nature."
    },
    summary: "Potassium occurs exclusively as $\\text{K}^+$ in Earth materials and does NOT have multiple oxidation states; its low clinopyroxene abundance reflects its large ionic radius and incompatibility.",
    tags: ["Geochemistry", "Earth Geochemistry", "Element Distribution"]
  },
  {
    year: 2025,
    no: 43,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "The sediment yield at the outlet of a river having a catchment area of 8 km<sup>2</sup> is 6000 tons/year. If the sediment density is 1.5 g/cm<sup>3</sup>, the average erosion rate of the river basin is _________________ mm/yr.\n\n(Round off to two decimal places)",
    answerRanges: [[0.50, 0.50]],
    unit: "mm/yr",
    displayAns: "0.50",
    summary: "Density $\\rho = 1.5\\text{ g/cm}^3 = 1.5\\text{ t/m}^3$. Annual sediment volume $V = \\frac{6000}{1.5} = 4000\\text{ m}^3/\\text{yr}$. Erosion rate $= \\frac{V}{A} = \\frac{4000}{8 \\times 10^6} = 5 \\times 10^{-4}\\text{ m/yr} = 0.50\\text{ mm/yr}$.",
    tags: ["Geomorphology", "Geomorphic Processes", "Fluvial"]
  },
  {
    year: 2025,
    no: 44,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "In a hypothetical rock, the $K_d$ values of element E in minerals M1, M2, and M3 are 1.5, 1.0, and 0.5, respectively. The modal abundances of M1, M2, and M3 are 10%, 40%, and 50%, respectively. The bulk partition coefficient of element E in this rock is _____________\n\n(Round off to two decimal places)",
    answerRanges: [[0.80, 0.80]],
    displayAns: "0.80",
    summary: "Formula: $D = \\sum X_i K_{d,i}$. Substituting: $D = (0.10)(1.5) + (0.40)(1.0) + (0.50)(0.5) = 0.15 + 0.40 + 0.25 = 0.80$.",
    tags: ["Igneous Petrology", "Magmatism", "Trace & REE Modelling"]
  },
  {
    year: 2025,
    no: 45,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "A particular Index of Alteration (IA) is defined as the molar concentration ratio (expressed as weight percentage) of fluid immobile element(s) to fluid mobile element(s) and is expressed by $100 \\times ([\\text{Al}_2\\text{O}_3] / \\{[\\text{Al}_2\\text{O}_3] + [\\text{Na}_2\\text{O}] + [\\text{K}_2\\text{O}]\\})$. For chemical weathering of silicate rocks, which one of the following statements is correct?",
    options: {
      a: "High IA values (> 85) indicate intense chemical weathering",
      b: "Low IA values (< 15) indicate intense chemical weathering",
      c: "The IA values do not vary for silicate rocks",
      d: "The minimum IA value for an unweathered granite is 0"
    },
    ans: "a",
    optionNotes: {
      a: "As $\\text{Na}_2\\text{O}$ and $\\text{K}_2\\text{O}$ are leached during chemical weathering, immobile $\\text{Al}_2\\text{O}_3$ dominates and IA approaches 100.",
      b: "Opposite of actual weathering trend.",
      c: "IA increases systematically with weathering intensity from fresh rock to residual clays.",
      d: "Fresh granite contains substantial $\\text{Al}_2\\text{O}_3$, so its IA is typically ~50–60, never 0."
    },
    summary: "During intense chemical weathering, fluid-mobile alkalis ($\\text{Na}_2\\text{O}, \\text{K}_2\\text{O}$) are stripped while immobile $\\text{Al}_2\\text{O}_3$ remains in residual clays, driving IA values above 85 toward 100.",
    tags: ["Geomorphology", "Geomorphic Processes", "Weathering & Soil"]
  },
  {
    year: 2025,
    no: 46,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "What is the value of the maximum shear stress in a rock, for which the state of stress is given by the following Mohr circle?",
    media: {
      src: "assets/gate/2025/q46.webp",
      alt: "Mohr circle intersecting the normal stress axis at sigma_3 = 10 MPa and sigma_1 = 50 MPa"
    },
    options: {
      a: "20 MPa",
      b: "40 MPa",
      c: "50 MPa",
      d: "60 MPa"
    },
    ans: "a",
    optionNotes: {
      a: "Maximum shear stress equals the radius of the Mohr circle: $\\tau_{\\max} = (\\sigma_1 - \\sigma_3)/2 = (50 - 10)/2 = 20$ MPa.",
      b: "40 MPa is the differential stress (diameter), not the radius.",
      c: "50 MPa is $\\sigma_1$.",
      d: "60 MPa is $\\sigma_1 + \\sigma_3$."
    },
    summary: "The maximum shear stress equals the radius of the Mohr circle: $\\tau_{\\max} = \\frac{\\sigma_1 - \\sigma_3}{2} = \\frac{50 - 10}{2} = 20$ MPa.",
    tags: ["Structural Geology", "Rock Mechanics", "Mohr Circle"]
  },
  {
    year: 2025,
    no: 47,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "In a hypothetical scenario, the element Y has 4 stable isotopes $^{197}\\text{Y}$, $^{198}\\text{Y}$, $^{199}\\text{Y}$ and $^{200}\\text{Y}$. The isotope $^{199}\\text{Y}$ is radiogenic and is formed by $\\beta^-$ decay of the isotope $^{199}\\text{X}$ of the element X with a half-life of 3.51 billion years. An igneous rock, which has behaved as a closed system, has three different minerals P, Q, and R, which crystallized from the same magma 2 billion years ago, with initial X/Y ratios of 1.75, 2.05, and 0.75, respectively. Which one of the following statements is true for the ratio $^{199}\\text{Y}/^{200}\\text{Y}$ in this igneous rock in the present day?",
    options: {
      a: "P > Q > R",
      b: "R > P > Q",
      c: "Q > P > R",
      d: "Q > R > P"
    },
    ans: "c",
    optionNotes: {
      a: "Incorrectly places P (1.75) above Q (2.05).",
      b: "Completely reversed ordering.",
      c: "All three minerals share the same initial $^{199}\\text{Y}/^{200}\\text{Y}$ and age $t$, so present-day $^{199}\\text{Y}/^{200}\\text{Y}$ increases linearly with parent/daughter ratio $X/Y$: $Q (2.05) > P (1.75) > R (0.75)$.",
      d: "Incorrectly places R (0.75) above P (1.75)."
    },
    summary: "By the isochron equation $\\left(\\frac{^{199}\\text{Y}}{^{200}\\text{Y}}\\right)_p = \\left(\\frac{^{199}\\text{Y}}{^{200}\\text{Y}}\\right)_0 + \\left(\\frac{^{199}\\text{X}}{^{200}\\text{Y}}\\right)_p (e^{\\lambda t} - 1)$, minerals of equal age and initial ratio rank strictly by their $X/Y$ ratio: Q > P > R.",
    tags: ["Geochemistry", "Isotope Geochemistry", "Radiogenic Isotopes & Geochronology"]
  },
  {
    year: 2025,
    no: 48,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following factors governs the inclination of the slip face (leeward side) of ripples?",
    options: {
      a: "Velocity of the transporting medium",
      b: "Sediment supply",
      c: "Internal friction angle",
      d: "Drag force"
    },
    ans: "c",
    optionNotes: {
      a: "Controls ripple migration rate and bedform phase, not the limiting angle of repose of the slip face.",
      b: "Influences climb angle and aggradation rate, not slip-face slope.",
      c: "The leeward slip face rests at the angle of repose, which is directly governed by the grain's internal friction angle.",
      d: "Drives grain transport on the stoss side."
    },
    summary: "Avalanching sand grains build the leeward slip face of ripples at the angle of repose (~30°–35°), governed by the internal friction angle of the sediment.",
    tags: ["Sedimentology", "Sedimentary Processes", "Sedimentary Structures"]
  },
  {
    year: 2025,
    no: 49,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "High intensity rainfall in the Higher Himalayan region causes extensive damage, because of its large droplet size. Which one of the following relationships between the kinetic energy of raindrop (E) and droplet diameter (D) explains this process?",
    options: {
      a: "$E \\propto D^{1/2}$",
      b: "$E \\propto D^2$",
      c: "$E \\propto D^3$",
      d: "$E \\propto D^4$"
    },
    ans: "d",
    optionNotes: {
      a: "This is the scaling of terminal velocity ($v_t \\propto D^{1/2}$) alone, not kinetic energy.",
      b: "Cross-sectional area scaling, not kinetic energy.",
      c: "Volume/mass scaling ($m \\propto D^3$) alone, ignoring terminal velocity.",
      d: "Since $m \\propto D^3$ and for large drag-dominated drops $v_t \\propto D^{1/2}$, $E = \\frac{1}{2}mv_t^2 \\propto D^3 \\cdot (D^{1/2})^2 = D^4$."
    },
    summary: "For large raindrops at terminal velocity ($v_t^2 \\propto D$) with mass $m \\propto D^3$, kinetic energy scales as $E = \\frac{1}{2}mv_t^2 \\propto D^4$.",
    tags: ["Geomorphology", "Geomorphic Processes", "Hillslope"]
  },
  {
    year: 2025,
    no: 50,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "The units A to H marked on the figure represent different rock formations. Select the option that describes the chronological sequence from old to young.",
    media: {
      src: "assets/gate/2025/q50.webp",
      alt: "Geological cross-section showing folded layers F, E, D cut by inclined intrusion G, truncated by an unconformity beneath C, B, A, and all cut by vertical dike H"
    },
    options: {
      a: "F, E, D, G, C, B, A, H",
      b: "F, E, D, C, B, A, G, H",
      c: "F, E, D, G, C, H, B, A",
      d: "F, E, D, H, G, C, B, A"
    },
    ans: "a",
    optionNotes: {
      a: "Oldest folded beds F→E→D, cut by G, eroded/overlain unconformably by C→B→A, and finally cut by vertical dike H.",
      b: "Places G after A, contradicting the truncation of G beneath C.",
      c: "Places H before B and A, contradicting H cutting through B and into A.",
      d: "Places H before G, C, B, A."
    },
    summary: "By superposition and cross-cutting relationships: folded sequence F → E → D is intruded by G, truncated by an unconformity, overlain by C → B → A, and cross-cut last by vertical dike H.",
    tags: ["Stratigraphy", "Stratigraphic Principles", "Lithostratigraphy"]
  },
  {
    year: 2025,
    no: 51,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "In the IUGS classification diagram for mafic and ultramafic rocks shown below, choose the correct option for the rocks labelled X and Y.",
    media: {
      src: "assets/gate/2025/q51.webp",
      alt: "IUGS Olivine–Orthopyroxene–Clinopyroxene ternary diagram showing point X in the central >40% Ol field and point Y in the 5–40% Ol central field"
    },
    options: {
      a: "X: Harzburgite and Y: Olivine Websterite",
      b: "X: Lherzolite and Y: Olivine Websterite",
      c: "X: Dunite and Y: Clinopyroxenite",
      d: "X: Anorthosite and Y: Wehrlite"
    },
    ans: "b",
    optionNotes: {
      a: "Harzburgite lies along the Ol–Opx join (<5% Cpx), whereas X plots centrally with >5% of both Opx and Cpx.",
      b: "X lies in the central peridotite field (>40% Ol, >5% Opx, >5% Cpx) = Lherzolite; Y lies in the central olivine pyroxenite field (5–40% Ol, >5% Opx, >5% Cpx) = Olivine Websterite.",
      c: "Dunite requires >90% Ol; clinopyroxenite lies near the Cpx apex.",
      d: "Anorthosite is plagioclase-rich and not on the Ol–Opx–Cpx diagram."
    },
    summary: "In the Ol–Opx–Cpx ultramafic diagram, X (>40% Ol, both pyroxenes >5%) is lherzolite, and Y (5–40% Ol, both pyroxenes >5%) is olivine websterite.",
    tags: ["Igneous Petrology", "Igneous Rocks", "Classification"]
  },
  {
    year: 2025,
    no: 52,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Choose the correct combination of minerals (listed in Group A) with the corresponding locations of their deposits (listed in Group B).",
    list1Title: "Group-A",
    list1: {
      M: "Magnesite",
      N: "Uraninite",
      O: "Clay minerals",
      P: "Platinum group elements"
    },
    list2Title: "Group-B",
    list2: {
      1: "Bikaner",
      2: "Nausahi",
      3: "Salem",
      4: "Jaduguda"
    },
    options: {
      a: "M-1; N-2; O-3; P-4",
      b: "M-4; N-3; O-2; P-1",
      c: "M-3; N-4; O-1; P-2",
      d: "M-2; N-4; O-1; P-3"
    },
    ans: "c",
    optionNotes: {
      a: "Mismatches all four deposits.",
      b: "Mismatches all four deposits.",
      c: "Magnesite → Salem (Tamil Nadu); Uraninite → Jaduguda (Jharkhand); Clay minerals → Bikaner (Rajasthan); PGE → Nausahi (Odisha).",
      d: "Swaps Magnesite (Salem) and PGE (Nausahi)."
    },
    summary: "Salem is famous for magnesite (3), Jaduguda for uraninite (4), Bikaner for ball/china clay deposits (1), and Baula–Nausahi for PGE mineralization (2).",
    tags: ["Resource Geology", "Indian Resources", "Metallic Minerals"]
  },
  {
    year: 2025,
    no: 53,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Choose the explanation(s) for negative Eu anomalies in upper crustal rocks like granite and granodiorite.",
    options: {
      a: "These rocks are end-products of magmatic differentiation",
      b: "These rocks were formed by melting of the mantle, which was already depleted in Eu",
      c: "Most of the Eu was incorporated in other minerals",
      d: "The melt residues contain plagioclase which are enriched in Eu"
    },
    ans: ["a", "d"],
    optionNotes: {
      a: "Fractional crystallization removing plagioclase during differentiation leaves evolved felsic melts depleted in Eu.",
      b: "Granites/granodiorites do not form by melting an Eu-depleted mantle.",
      c: "Too vague/incorrect; Eu depletion specifically reflects plagioclase control.",
      d: "Residual plagioclase in the lower crustal source retains $\\text{Eu}^{2+}$, imparting a negative Eu anomaly to the extracted granitic melt."
    },
    summary: "Negative Eu anomalies in granites and granodiorites arise from plagioclase fractionation during magmatic differentiation and/or plagioclase remaining in the melt residue.",
    tags: ["Igneous Petrology", "Magmatism", "Trace & REE Modelling"]
  },
  {
    year: 2025,
    no: 54,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which characteristic feature(s) best explain(s) the HIMU mantle reservoir?",
    options: {
      a: "Magmas derived from this reservoir have high $^{208}\\text{Pb}/^{204}\\text{Pb}$ and $^{206}\\text{Pb}/^{204}\\text{Pb}$",
      b: "Magmas derived from this reservoir have high $^{207}\\text{Pb}/^{204}\\text{Pb}$ and $^{206}\\text{Pb}/^{204}\\text{Pb}$",
      c: "This reservoir has evolved with high Th/U",
      d: "This reservoir has evolved with high U/Pb"
    },
    ans: ["b", "d"],
    optionNotes: {
      a: "Elevated $^{208}\\text{Pb}/^{204}\\text{Pb}$ reflects high Th/U (enriched mantle reservoirs EM1/EM2), not HIMU.",
      b: "High time-integrated U/Pb generates strongly radiogenic $^{206}\\text{Pb}/^{204}\\text{Pb}$ and $^{207}\\text{Pb}/^{204}\\text{Pb}$.",
      c: "Incorrect; HIMU evolved with *low* Th/U (~2.5–3.0).",
      d: "HIMU literally stands for 'high $\\mu$' ($\\mu = {}^{238}\\text{U}/^{204}\\text{Pb}$)."
    },
    summary: "The HIMU ('high $\\mu$') mantle reservoir evolved with high U/Pb (and low Th/U), producing strongly radiogenic $^{206}\\text{Pb}/^{204}\\text{Pb}$ and $^{207}\\text{Pb}/^{204}\\text{Pb}$ ratios.",
    tags: ["Geochemistry", "Isotope Geochemistry", "Mantle Reservoirs"]
  },
  {
    year: 2025,
    no: 55,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Choose the correct option(s) related to tectonic settings and associated rock types.",
    options: {
      a: "Tholeiitic basalts and alkali basalts are both associated with mid-oceanic ridges",
      b: "Andesites are commonly found in convergent plate boundaries",
      c: "Tholeiitic basalts and alkali basalts can both be associated with plume-related volcanism",
      d: "Volcanic rocks from subduction zones have high volatile content"
    },
    ans: ["b", "c", "d"],
    optionNotes: {
      a: "Mid-ocean ridges produce predominantly tholeiitic MORB, not alkali basalts.",
      b: "Calc-alkaline andesites are classic products of convergent (subduction) plate boundaries.",
      c: "Mantle plumes/OIBs (e.g., Hawaii) erupt both tholeiitic shield basalts and post-shield/rejuvenated alkali basalts.",
      d: "Hydrous slab dehydration enriches subduction-zone arc magmas in volatiles ($\\text{H}_2\\text{O}, \\text{CO}_2$)."
    },
    summary: "Convergent margins produce volatile-rich arc andesites, while mantle plumes erupt both tholeiitic and alkali basalts depending on the degree and depth of melting.",
    tags: ["Igneous Petrology", "Magmatism", "Tectonic Settings"]
  },
  {
    year: 2025,
    no: 56,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following options is/are correct for movement of warm-base glaciers?",
    options: {
      a: "Movement is dominated by basal sliding",
      b: "Internal deformation involving slippage within and between ice crystals leads to glacial movement",
      c: "Internal deformation is governed by shear stress following Power Law",
      d: "Vertical profile of glacier flow velocity is maximum at the base and decreases upwards"
    },
    ans: ["a", "b", "c"],
    optionNotes: {
      a: "Basal meltwater lubricates the bed, so basal sliding dominates movement in warm-base (temperate) glaciers.",
      b: "Plastic internal deformation (creep/slippage) also contributes to glacier flow.",
      c: "Internal creep follows Glen's Power Law ($\\dot{\\varepsilon} = A\\tau^n$, $n \\approx 3$).",
      d: "False; velocity is *minimum* at the base and *maximum* at the glacier surface."
    },
    summary: "Warm-base glaciers move primarily by basal sliding plus internal plastic deformation (Glen's Power Law); flow velocity increases upward to a maximum at the ice surface.",
    tags: ["Geomorphology", "Geomorphic Processes", "Glacial"]
  },
  {
    year: 2025,
    no: 57,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Choose the correct option(s) that describe(s) the properties of clay minerals.",
    options: {
      a: "Kaolinite is two-layered",
      b: "Illite is two-layered",
      c: "Montmorillonite is two-layered",
      d: "Montmorillonite swells in contact with water"
    },
    ans: ["a", "d"],
    optionNotes: {
      a: "Kaolinite has a 1:1 (T–O) two-layer phyllosilicate sheet structure.",
      b: "Illite has a 2:1 (T–O–T) three-layer structure.",
      c: "Montmorillonite has a 2:1 (T–O–T) three-layer structure.",
      d: "Weak interlayer bonding allows water molecules to enter the interlayer space of montmorillonite, causing strong swelling."
    },
    summary: "Kaolinite is a 1:1 (two-layered) non-swelling clay, whereas illite and montmorillonite are 2:1 (three-layered) clays; montmorillonite is a classic swelling smectite.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Silicate Structure"]
  },
  {
    year: 2025,
    no: 58,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following statements is/are correct for electromagnetic (EM) radiation?",
    options: {
      a: "At room temperature, natural objects emit EM radiation",
      b: "Blackbody radiation is proportional to square of the absolute temperature of the body",
      c: "Wien’s displacement law provides the dominant wavelength of EM emission",
      d: "EM energy decreases with increase in wavelength"
    },
    ans: ["a", "c", "d"],
    optionNotes: {
      a: "All bodies above 0 K emit electromagnetic radiation (room-temperature objects peak near ~10 $\\mu$m).",
      b: "False; Stefan–Boltzmann law gives $M = \\sigma T^4$ (fourth power, not square).",
      c: "True; $\\lambda_{\\max} = b/T$ gives the peak emission wavelength.",
      d: "True; photon energy $E = hc/\\lambda$ is inversely proportional to wavelength."
    },
    summary: "All objects above absolute zero emit EM radiation with peak wavelength $\\lambda_{\\max} = b/T$ (Wien's law) and photon energy $E = hc/\\lambda$. Total emitted exitance scales as $T^4$ (Stefan–Boltzmann law).",
    tags: ["Remote Sensing & GIS", "Remote Sensing", "EM Principles"]
  },
  {
    year: 2025,
    no: 59,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following options can be linked to rise in $\\text{CO}_2$ concentration in the atmosphere?",
    options: {
      a: "Rise in seawater pH and sea surface temperature",
      b: "Decrease in seawater pH and increase in bicarbonate ion concentration in seawater",
      c: "Warming of surface ocean water and decrease in carbonate ion concentration in seawater",
      d: "Decrease in seawater pH and decrease in bicarbonate ion concentration in seawater"
    },
    ans: ["b", "c"],
    optionNotes: {
      a: "Seawater pH *decreases* (acidifies) rather than rising.",
      b: "Dissolved $\\text{CO}_2$ forms carbonic acid, lowering pH and shifting equilibrium toward higher $[\\text{HCO}_3^-]$.",
      c: "Greenhouse warming heats the surface ocean, and added $\\text{H}^+$ consumes $\\text{CO}_3^{2-}$ ions.",
      d: "Bicarbonate ion concentration *increases*, not decreases."
    },
    summary: "Rising atmospheric $\\text{CO}_2$ warms the surface ocean and drives ocean acidification: $\\text{CO}_2 + \\text{H}_2\\text{O} + \\text{CO}_3^{2-} \\rightleftharpoons 2\\text{HCO}_3^-$, lowering pH and $[\\text{CO}_3^{2-}]$ while raising $[\\text{HCO}_3^-]$.",
    tags: ["Engineering Geology & Hazards", "Hazards & Climate", "Climate Change"]
  },
  {
    year: 2025,
    no: 60,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "A sediment core of 4 cm diameter and 35.81 cm height was collected. This core had an initial weight of 1000.00 g and upon drying the sediment, the weight decreased by 133.75 g. This core has a void ratio of 0.42857, where void ratio is defined as the ratio of volume of void to the volume of solid ($V_v/V_s$). The average density of the sediment in the core is ______ g/cm<sup>3</sup>.\n\n(Round off to two decimal places)",
    answerRanges: [[2.70, 2.80]],
    unit: "g/cm<sup>3</sup>",
    displayAns: "2.75 (solid grain density; flagged in QA Audit)",
    summary: "Core volume $V = \\pi (2)^2 (35.81) = 450.00\\text{ cm}^3$. Solid volume $V_s = \\frac{V}{1+e} = \\frac{450.00}{1.42857} = 315.00\\text{ cm}^3$. Dry solid mass $m_s = 1000.00 - 133.75 = 866.25$ g. Density $\\rho_s = \\frac{866.25}{315.00} = 2.75\\text{ g/cm}^3$.",
    tags: ["Engineering Geology & Hazards", "Rock & Soil Mechanics", "Engineering Properties"]
  },
  {
    year: 2025,
    no: 61,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "On a normal fault plane dipping $60^\\circ$ towards east, the measured heave and throw are 5 m and 12 m, respectively. If the strike-slip component of the fault is 13 m, the magnitude of true displacement of the fault is ___________ m.\n\n(Round off to one decimal place)",
    answerRanges: [[18.2, 18.6]],
    unit: "m",
    displayAns: "18.4",
    summary: "True (net) slip is the 3D vector sum of heave ($h$), throw ($t$), and strike slip ($s$): $S = \\sqrt{h^2 + t^2 + s^2} = \\sqrt{5^2 + 12^2 + 13^2} = \\sqrt{25 + 144 + 169} = \\sqrt{338} = 18.38 \\approx 18.4$ m.",
    tags: ["Structural Geology", "Structures", "Faults"]
  },
  {
    year: 2025,
    no: 62,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "In the isochemical phase diagram shown below, the curved arrow represents the P-T path. The variance at peak metamorphism is __________\n\n(Answer in integer)",
    media: {
      src: "assets/gate/2025/q62.webp",
      alt: "Isochemical P-T phase diagram (4–7 kbar, 900–1050 °C) for K2O-FeO-MgO-Al2O3-SiO2-H2O-TiO2-Fe2O3 with fields a through m and a curved P-T path arrow"
    },
    answerRanges: [[5, 5]],
    displayAns: "5 (using printed C = 8, P = 5; flagged in QA Audit)",
    summary: "Gibbs phase rule: $F = C - P + 2$. Printed system lists $C = 8$ components ($\\text{K}_2\\text{O, FeO, MgO, Al}_2\\text{O}_3, \\text{SiO}_2, \\text{H}_2\\text{O, TiO}_2, \\text{Fe}_2\\text{O}_3$). At peak field **k** (Grt-Sil-Crd-Qz-Liq, $P = 5$), $F = 8 - 5 + 2 = 5$. (Note: flagged in QA Audit pending official GG1 key check.)",
    tags: ["Thermodynamics", "Equilibria", "Phase Rule"]
  },
  {
    year: 2025,
    no: 63,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "A 3×3 image (Image A) has been linearly stretched to get the maximum contrast in an 8-bit display system. Digital Number (DN) values of the pixels in Image A are shown. The value of the pixel marked as ‘?’ in the output Image B after linear stretching is ___________\n\n(Answer in integer)",
    media: {
      src: "assets/gate/2025/q63.webp",
      alt: "3x3 pixel grid Image A (30,40,80 / 75,60,180 / 90,100,110) arrowed to Image B with center pixel marked '?'"
    },
    answerRanges: [[51, 51]],
    displayAns: "51",
    summary: "From Image A: $\\text{DN}_{\\min} = 30$, $\\text{DN}_{\\max} = 180$, center pixel $\\text{DN}_{\\text{in}} = 60$. 8-bit linear stretch: $\\text{DN}_{\\text{out}} = \\frac{\\text{DN}_{\\text{in}} - \\text{DN}_{\\min}}{\\text{DN}_{\\max} - \\text{DN}_{\\min}} \\times 255 = \\frac{60 - 30}{180 - 30} \\times 255 = 0.2 \\times 255 = 51$.",
    tags: ["Remote Sensing & GIS", "Remote Sensing", "Image Processing"]
  },
  {
    year: 2025,
    no: 64,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "$^{230}\\text{Th}$ and $^{226}\\text{Ra}$ are intermediate nuclides in the decay series of $^{238}\\text{U}$ to $^{206}\\text{Pb}$. The half-lives of $^{238}\\text{U}$, $^{230}\\text{Th}$, and $^{226}\\text{Ra}$ are 4.47 billion years, 75,000 years, and 1600 years, respectively. At secular equilibrium, when activities are equal, 10 billion atoms of $^{238}\\text{U}$ are present. The number of atoms of $^{226}\\text{Ra}$ present at equilibrium is _________\n\n(Answer in integer)",
    answerRanges: [[3575, 3585]],
    displayAns: "3579",
    summary: "At secular equilibrium, $\\lambda_U N_U = \\lambda_{Ra} N_{Ra} \\implies \\frac{N_{Ra}}{N_U} = \\frac{T_{1/2,Ra}}{T_{1/2,U}}$. Thus $N_{Ra} = 10^{10} \\times \\frac{1600}{4.47 \\times 10^9} = 3579.4 \\approx 3579$ atoms.",
    tags: ["Geochemistry", "Isotope Geochemistry", "Radiogenic Isotopes & Geochronology"]
  },
  {
    year: 2025,
    no: 65,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "The following table provides the mineral chemistry of a garnet. All oxides are in weight percentage and cations in atoms per formula unit. Total oxygen is taken as 12 based on the ideal garnet formula. Consider Fe as $\\text{Fe}^{\\text{total}}$ and $\\text{Fe}^{3+} = 0$. The $X_{\\text{pyrope}}$ of this garnet is ___________\n\n(Round off to three decimal places and do not multiply by hundred)",
    table: {
      headers: ["Oxides", "Wt %", "Cations", "apfu"],
      rows: [
        ["SiO₂", "39.51", "Si", "2.998"],
        ["TiO₂", "0.05", "Ti", "0.003"],
        ["Al₂O₃", "22.35", "Al", "1.999"],
        ["Cr₂O₃", "0.00", "Cr", "0.000"],
        ["FeO", "26.25", "Fe", "1.666"],
        ["MnO", "0.00", "Mn", "0.000"],
        ["MgO", "10.80", "Mg", "1.221"],
        ["CaO", "1.40", "Ca", "0.114"],
        ["Na₂O", "0.00", "Na", "0.000"],
        ["K₂O", "0.00", "K", "0.000"],
        ["Total", "100.36", "Total cation", "8.001"]
      ]
    },
    answerRanges: [[0.405, 0.409]],
    displayAns: "0.407",
    summary: "Formula: $X_{\\text{pyrope}} = \\frac{\\text{Mg}}{\\text{Fe}^{2+} + \\text{Mn} + \\text{Mg} + \\text{Ca}}$. Substituting apfu: $\\frac{1.221}{1.666 + 0 + 1.221 + 0.114} = \\frac{1.221}{3.001} = 0.4069 \\approx 0.407$.",
    tags: ["Crystallography & Mineralogy", "Mineralogy", "Cation Recalculation"]
  }
]);
