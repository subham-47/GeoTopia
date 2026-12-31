window.PYQ_DB.register("GATE", "2022", [
  {
    year: 2022,
    no: 1,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "Inhaling the smoke from a burning _________ could _________ you quickly.",
    options: {
      a: "tire / tier",
      b: "tire / tyre",
      c: "tyre / tire",
      d: "tyre / tier"
    },
    ans: "c",
    optionNotes: {
      a: "'tire' is US spelling for wheel rubber, but 'tier' means a row or level.",
      b: "Reverses the verb 'tire' (exhaust/fatigue) and the noun 'tyre' (rubber wheel covering).",
      c: "Correct in British/Indian English: a burning 'tyre' produces smoke that could 'tire' (fatigue) you quickly.",
      d: "'tier' means a rank or layer, not to exhaust."
    },
    summary: "In standard Indian/British English, 'tyre' refers to a rubber wheel covering and 'tire' means to exhaust or fatigue.",
    tags: ["General Aptitude", "Verbal Ability", "Vocabulary & Analogies"]
  },
  {
    year: 2022,
    no: 2,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "A sphere of radius $r\\text{ cm}$ is packed in a box of cubical shape.\n\nWhat should be the minimum volume (in $\\text{cm}^3$) of the box that can enclose the sphere?",
    options: {
      a: "$\\dfrac{r^3}{8}$",
      b: "$r^3$",
      c: "$2r^3$",
      d: "$8r^3$"
    },
    ans: "d",
    optionNotes: {
      a: "Corresponds to a cube of edge $r/2$, far smaller than the sphere.",
      b: "Corresponds to a cube of edge $r$ (half the diameter).",
      c: "Underestimates the volume by a factor of 4.",
      d: "The minimum enclosing cube has side length equal to the sphere's diameter $2r$, so volume $= (2r)^3 = 8r^3$."
    },
    summary: "To enclose a sphere of radius $r$, each edge of the cube must be at least $2r$, giving a minimum volume of $(2r)^3 = 8r^3$.",
    tags: ["General Aptitude", "Quantitative Aptitude", "Geometry & Mensuration"]
  },
  {
    year: 2022,
    no: 3,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "Pipes P and Q can fill a storage tank in full with water in $10$ and $6$ minutes, respectively. Pipe R draws the water out from the storage tank at a rate of $34$ litres per minute. P, Q and R operate at a constant rate.\n\nIf it takes one hour to completely empty a full storage tank with all the pipes operating simultaneously, what is the capacity of the storage tank (in litres)?",
    options: {
      a: "26.8",
      b: "60.0",
      c: "120.0",
      d: "127.5"
    },
    ans: "c",
    optionNotes: {
      a: "Arithmetic error in rate balance.",
      b: "Corresponds to ignoring the factor of 2 in the net emptying rate.",
      c: "Let capacity be $V$. Net rate: $\\dfrac{V}{10} + \\dfrac{V}{6} - 34 = -\\dfrac{V}{60} \\implies \\dfrac{6V + 10V + V}{60} = 34 \\implies \\dfrac{17V}{60} = 34 \\implies V = 120\\text{ L}$.",
      d: "Corresponds to omitting the $-V/60$ term ($16V/60 = 34$)."
    },
    summary: "Setting the net filling rate equal to $-V/60$ gives $\\left(\\frac{1}{10} + \\frac{1}{6} + \\frac{1}{60}\\right)V = 34$, so $\\frac{17}{60}V = 34$ and $V = 120.0$ litres.",
    tags: ["General Aptitude", "Quantitative Aptitude", "Work & Pipes"]
  },
  {
    year: 2022,
    no: 4,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "Six persons P, Q, R, S, T and U are sitting around a circular table facing the center not necessarily in the same order. Consider the following statements:\n\n• P sits next to S and T.\n• Q sits diametrically opposite to P.\n• The shortest distance between S and R is equal to the shortest distance between T and U.\n\nBased on the above statements, Q is a neighbor of",
    options: {
      a: "U and S",
      b: "R and T",
      c: "R and U",
      d: "P and S"
    },
    ans: "c",
    optionNotes: {
      a: "S is a neighbor of P, not Q.",
      b: "T is a neighbor of P, not Q.",
      c: "Since S and T occupy both seats next to P, the only remaining seats next to diametrically opposite Q must belong to R and U.",
      d: "P is diametrically opposite to Q, not adjacent."
    },
    summary: "Around a 6-seat circle, S and T sit beside P, so the remaining two persons—R and U—must occupy the two seats flanking Q (opposite P).",
    tags: ["General Aptitude", "Analytical Aptitude", "Seating Arrangements"]
  },
  {
    year: 2022,
    no: 5,
    section: "GA",
    marks: 1,
    type: "mcq",
    q: "A building has several rooms and doors as shown in the top view of the building given below. The doors are closed initially.\n\nWhat is the minimum number of doors that need to be opened in order to go from the point P to the point Q?",
    media: "assets/gate/2022/q05.webp",
    options: {
      a: "4",
      b: "3",
      c: "2",
      d: "1"
    },
    ans: "c",
    optionNotes: {
      a: "Opens more doors than necessary.",
      b: "Taking the interior route unnecessarily passes through an extra room.",
      c: "From P, move directly left through the bottom-left exterior/corridor door (1), walk around the outside top-left, and enter Q's room through the upper-right door (2) — total 2 doors.",
      d: "No single-door path exists between P and Q."
    },
    summary: "By exiting through the bottom-left door or taking the shortest partition path, P can reach Q by opening a minimum of 2 doors.",
    tags: ["General Aptitude", "Spatial Aptitude", "Topographic & Map Interpretation"]
  },
  {
    year: 2022,
    no: 6,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Rice, a versatile and inexpensive source of carbohydrate, is a critical component of diet worldwide. Climate change, causing extreme weather, poses a threat to sustained availability of rice. Scientists are working on developing Green Super Rice (GSR), which is resilient under extreme weather conditions yet gives higher yields sustainably.\n\nWhich one of the following is the CORRECT logical inference based on the information given in the above passage?",
    options: {
      a: "GSR is an alternative to regular rice, but it grows only in an extreme weather",
      b: "GSR may be used in future in response to adverse effects of climate change",
      c: "GSR grows in an extreme weather, but the quantity of produce is lesser than regular rice",
      d: "Regular rice will continue to provide good yields even in extreme weather"
    },
    ans: "b",
    optionNotes: {
      a: "Unsupported: 'resilient under extreme weather' does not mean it grows *only* in extreme weather.",
      b: "Directly supported: scientists are developing GSR to remain resilient and high-yielding against climate-change-driven extreme weather.",
      c: "Contradicts the passage, which explicitly states GSR gives *higher* yields sustainably.",
      d: "Contradicts the passage, which states climate change threatens sustained availability of regular rice."
    },
    summary: "Because scientists are actively developing climate-resilient, higher-yielding GSR to counter extreme weather threats, (B) is the only valid logical inference.",
    tags: ["General Aptitude", "Verbal Ability", "Reading Comprehension"]
  },
  {
    year: 2022,
    no: 7,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "A game consists of spinning an arrow around a stationary disk as shown below. When the arrow comes to rest, there are eight equally likely outcomes. It could come to rest in any one of the sectors numbered 1, 2, 3, 4, 5, 6, 7 or 8 as shown.\n\nTwo such disks are used in a game where their arrows are independently spun.\n\nWhat is the probability that the sum of the numbers on the resulting sectors upon spinning the two disks is equal to 8 after the arrows come to rest?",
    media: "assets/gate/2022/q07.webp",
    options: {
      a: "$\\dfrac{1}{16}$",
      b: "$\\dfrac{5}{64}$",
      c: "$\\dfrac{3}{32}$",
      d: "$\\dfrac{7}{64}$"
    },
    ans: "d",
    optionNotes: {
      a: "$4/64$ undercounts favorable ordered pairs.",
      b: "$5/64$ misses two valid ordered pairs.",
      c: "$6/64$ misses one valid ordered pair.",
      d: "Total outcomes $= 8 \\times 8 = 64$. Favorable pairs summing to 8: $(1,7), (2,6), (3,5), (4,4), (5,3), (6,2), (7,1)$ — $7$ pairs, so probability $= 7/64$."
    },
    summary: "Out of $8 \\times 8 = 64$ equally likely outcomes, exactly 7 ordered pairs sum to 8: $(1,7), (2,6), (3,5), (4,4), (5,3), (6,2), (7,1)$, yielding probability $\\dfrac{7}{64}$.",
    tags: ["General Aptitude", "Quantitative Aptitude", "Statistics & Probability"]
  },
  {
    year: 2022,
    no: 8,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Consider the following inequalities.\n\n(i) $3p - q < 4$\n(ii) $3q - p < 12$\n\nWhich one of the following expressions below satisfies the above two inequalities?",
    options: {
      a: "$p + q < 8$",
      b: "$p + q = 8$",
      c: "$8 \\le p + q < 16$",
      d: "$p + q \\ge 16$"
    },
    ans: "a",
    optionNotes: {
      a: "Adding (i) and (ii): $(3p - q) + (3q - p) < 4 + 12 \\implies 2p + 2q < 16 \\implies p + q < 8$.",
      b: "Violates the strict inequality $< 8$.",
      c: "Violates $p + q < 8$.",
      d: "Violates $p + q < 8$."
    },
    summary: "Adding the two inequalities directly gives $2(p + q) < 16$, which simplifies to $p + q < 8$.",
    tags: ["General Aptitude", "Quantitative Aptitude", "Algebra & Inequalities"]
  },
  {
    year: 2022,
    no: 9,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Given below are three statements and four conclusions drawn based on the statements.\n\nStatement 1: Some engineers are writers.\nStatement 2: No writer is an actor.\nStatement 3: All actors are engineers.\n\nConclusion I: Some writers are engineers.\nConclusion II: All engineers are actors.\nConclusion III: No actor is a writer.\nConclusion IV: Some actors are writers.\n\nWhich one of the following options can be logically inferred?",
    options: {
      a: "Only conclusion I is correct",
      b: "Only conclusion II and conclusion III are correct",
      c: "Only conclusion I and conclusion III are correct",
      d: "Either conclusion III or conclusion IV is correct"
    },
    ans: "c",
    optionNotes: {
      a: "Omits Conclusion III, which is definitely true.",
      b: "Conclusion II is false (cannot reverse 'All actors are engineers').",
      c: "Conclusion I follows directly by converting Statement 1; Conclusion III follows directly by converting Statement 2.",
      d: "Conclusion III is unconditionally true, so an 'either/or' statement is weaker than necessary and incorrect."
    },
    summary: "By direct conversion, 'Some engineers are writers' yields Conclusion I ('Some writers are engineers'), and 'No writer is an actor' yields Conclusion III ('No actor is a writer').",
    tags: ["General Aptitude", "Analytical Aptitude", "Logical Deduction"]
  },
  {
    year: 2022,
    no: 10,
    section: "GA",
    marks: 2,
    type: "mcq",
    q: "Which one of the following sets of pieces can be assembled to form a square with a single round hole near the center? Pieces cannot overlap.",
    media: "assets/gate/2022/q10.webp",
    options: {
      a: "Set (A)",
      b: "Set (B)",
      c: "Set (C)",
      d: "Set (D)"
    },
    ans: "c",
    optionNotes: {
      a: "The circular cutouts do not align smoothly to form a single central round hole.",
      b: "Piece edge profiles and concave notches do not close into a square with a central hole.",
      c: "The three complementary semicircular/curved cutouts meet cleanly at the interior to form a single round hole near the center of the assembled square.",
      d: "Missing matching curved cutout geometry for a round hole."
    },
    summary: "Only option (C) contains matching curved notches and complementary straight outer edges that assemble without overlap into a square with a single round hole near its center.",
    tags: ["General Aptitude", "Spatial Aptitude", "Pattern & Shape Assembly"]
  },
  {
    year: 2022,
    no: 11,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Which one of the following is the typical product of ductile deformation?",
    options: {
      a: "Gouge",
      b: "Breccia",
      c: "Cataclasite",
      d: "Mylonite"
    },
    ans: "d",
    optionNotes: {
      a: "Incohesive clay-rich rock formed by brittle faulting at shallow depths.",
      b: "Incohesive coarse fragmental fault rock formed by brittle fracturing.",
      c: "Cohesive fault rock formed by brittle crushing (cataclasis) without strong foliation.",
      d: "Foliated, fine-grained fault rock formed by crystal-plastic (ductile) deformation and dynamic recrystallization in deeper shear zones."
    },
    summary: "Mylonites develop in ductile shear zones via crystal-plastic deformation and dynamic recrystallization, whereas gouge, breccia, and cataclasite are brittle fault rocks.",
    tags: ["Structural Geology", "Faults & Shear Zones", "Fault Rocks"]
  },
  {
    year: 2022,
    no: 12,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Which one among the following coastal erosional landforms is caused by the action of sea waves?",
    options: {
      a: "Ventifact",
      b: "Kettle",
      c: "Cirque",
      d: "Cliff"
    },
    ans: "d",
    optionNotes: {
      a: "Aeolian (wind-abraded) landform/clast.",
      b: "Glacial depositional depression formed by melting of buried ice blocks.",
      c: "Glacial erosional amphitheatre-shaped valley head.",
      d: "Sea cliffs are formed by wave undercutting and retreat along rocky coastlines."
    },
    summary: "A coastal cliff is carved by wave erosion and basal undercutting, unlike ventifacts (wind), kettles (glaciofluvial/glacial), and cirques (glacial).",
    tags: ["Geomorphology", "Coastal Geomorphology", "Erosional Landforms"]
  },
  {
    year: 2022,
    no: 13,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "In which one of the following regions of the electromagnetic spectrum does the maximum atmospheric scattering occur?",
    options: {
      a: "UV",
      b: "IR",
      c: "Radiowave",
      d: "Microwave"
    },
    ans: "a",
    optionNotes: {
      a: "Rayleigh scattering scales as $1/\\lambda^4$, so shortest wavelengths (UV) experience the strongest atmospheric scattering.",
      b: "Longer wavelengths than UV/visible; much less Rayleigh scattering.",
      c: "Very long wavelengths; virtually unaffected by atmospheric scattering.",
      d: "Long wavelengths capable of penetrating clouds and fog with minimal scattering."
    },
    summary: "Because Rayleigh scattering intensity is inversely proportional to $\\lambda^4$, ultraviolet (UV)—having the shortest wavelength among the choices—undergoes maximum atmospheric scattering.",
    tags: ["Remote Sensing", "EM Spectrum", "Atmospheric Interactions"]
  },
  {
    year: 2022,
    no: 14,
    section: "Part A",
    marks: 1,
    type: "mcq",
    q: "Which one of the following is the Poisson’s ratio for an incompressible fluid?",
    options: {
      a: "0",
      b: "0.25",
      c: "1",
      d: "0.5"
    },
    ans: "d",
    optionNotes: {
      a: "Typical of cork (no lateral expansion under compression).",
      b: "Typical ideal Poisson solid ($\\lambda = \\mu$, $V_P/V_S = \\sqrt{3}$).",
      c: "Exceeds the thermodynamic upper bound of $0.5$ for isotropic materials.",
      d: "For an incompressible fluid, shear modulus $\\mu = 0$ (or bulk modulus $K \\to \\infty$), giving $\\nu = \\dfrac{3K - 2\\mu}{2(3K + \\mu)} = 0.5$."
    },
    summary: "Zero volume change under loading (incompressibility) yields the maximum isotropic Poisson's ratio of $\\nu = 0.5$.",
    tags: ["Engineering Geology", "Geomechanics", "Elastic Constants"]
  },
  {
    year: 2022,
    no: 15,
    section: "Part A",
    marks: 1,
    type: "msq",
    q: "Which among the following Period(s) belong(s) to the Paleozoic Era?",
    options: {
      a: "Carboniferous",
      b: "Paleogene",
      c: "Silurian",
      d: "Cretaceous"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Paleozoic Era (358.9–298.9 Ma).",
      b: "Cenozoic Era (66.0–23.03 Ma).",
      c: "Paleozoic Era (443.8–419.2 Ma).",
      d: "Mesozoic Era (145.0–66.0 Ma)."
    },
    summary: "The Paleozoic Era comprises the Cambrian, Ordovician, Silurian, Devonian, Carboniferous, and Permian periods—so (A) and (C) are correct.",
    tags: ["Stratigraphy", "Geological Time Scale", "Phanerozoic Periods"]
  },
  {
    year: 2022,
    no: 16,
    section: "Part A",
    marks: 1,
    type: "nat",
    q: "The average bulk density of a fully saturated sandstone reservoir with a fractional porosity of $0.23$ is ______ $\\text{g/cc}$.\n[round off to 2 decimal places]\n[Assume matrix density for sandstone = 2.63 g/cc and fluid density = 1.05 g/cc]",
    answerRanges: [[2.24, 2.30]],
    unit: "g/cc",
    displayAns: "2.27 g/cc",
    summary: "Bulk density $\\rho_b = (1 - \\phi)\\rho_m + \\phi\\rho_f = (1 - 0.23)(2.63) + (0.23)(1.05) = 2.0251 + 0.2415 = 2.2666 \\approx 2.27\\text{ g/cc}$.",
    tags: ["Exploration Geophysics", "Well Logging", "Density & Porosity"]
  },
  {
    year: 2022,
    no: 17,
    section: "Part A",
    marks: 1,
    type: "nat",
    q: "For a productive alluvial aquifer with hydraulic conductivity $= 105\\text{ m/day}$ and hydraulic gradient $= 0.01$, the flow rate is _________ $\\text{m/day}$.\n[round off to 2 decimal places]",
    answerRanges: [[1.00, 1.10]],
    unit: "m/day",
    displayAns: "1.05 m/day",
    summary: "By Darcy's law, specific discharge (Darcy flux/flow rate per unit area) $q = K \\cdot i = 105 \\times 0.01 = 1.05\\text{ m/day}$.",
    tags: ["Hydrogeology", "Groundwater Flow", "Darcy's Law & Permeability"]
  },
  {
    year: 2022,
    no: 18,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "The relationship between conjugate shear fractures and the principal stresses in a homogenous, isotropic, deformed body is shown in the stereoplot given below ($\\sigma_1$, $\\sigma_2$ and $\\sigma_3$ are compressive stresses). Which one of the given fault regimes is indicated according to the Anderson’s theory of faulting for the formation of conjugate shear fractures under plane strain?",
    media: "assets/gate/2022/q18.webp",
    options: {
      a: "Dextral strike-slip",
      b: "Sinistral strike-slip",
      c: "Reverse",
      d: "Normal"
    },
    ans: "c",
    optionNotes: {
      a: "Strike-slip faulting requires $\\sigma_2$ to be vertical (plotting at the center).",
      b: "Strike-slip faulting requires $\\sigma_2$ to be vertical (plotting at the center).",
      c: "In the stereoplot, $\\sigma_3$ is vertical (at the center), while $\\sigma_1$ and $\\sigma_2$ are horizontal (on the primitive circle). Under Anderson's theory, vertical $\\sigma_3$ produces reverse/thrust faulting.",
      d: "Normal faulting requires $\\sigma_1$ to be vertical (at the center)."
    },
    summary: "Because $\\sigma_3$ plots at the center of the stereonet (vertical least principal stress) and $\\sigma_1, \\sigma_2$ lie on the primitive circle (horizontal), Anderson's theory predicts reverse/thrust faulting.",
    tags: ["Structural Geology", "Faults & Stress", "Anderson's Theory"]
  },
  {
    year: 2022,
    no: 19,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "How many independent elastic parameters are needed to describe a homogenous isotropic material?",
    options: {
      a: "21",
      b: "2",
      c: "36",
      d: "3"
    },
    ans: "b",
    optionNotes: {
      a: "Most general anisotropic (triclinic) elastic solid.",
      b: "A homogeneous, isotropic linear elastic solid requires only 2 independent constants (e.g., Lamé parameters $\\lambda$ and $\\mu$, or Young's modulus $E$ and Poisson's ratio $\\nu$).",
      c: "Maximum entries in a $6\\times 6$ Hooke's law matrix before applying thermodynamic symmetry.",
      d: "Cubic crystal symmetry requires 3 independent elastic constants."
    },
    summary: "Symmetry reduces the elastic stiffness tensor of a homogeneous isotropic medium to just 2 independent parameters (e.g., $\\lambda$ and $\\mu$, or $E$ and $\\nu$).",
    tags: ["Engineering Geology", "Geomechanics", "Elastic Constants"]
  },
  {
    year: 2022,
    no: 20,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "Which one of the following is a mafic volcanic rock?",
    options: {
      a: "Dacite",
      b: "Trachyte",
      c: "Rhyolite",
      d: "Basalt"
    },
    ans: "d",
    optionNotes: {
      a: "Intermediate-to-felsic volcanic rock (extrusive equivalent of granodiorite/tonalite).",
      b: "Intermediate alkaline volcanic rock (extrusive equivalent of syenite).",
      c: "Felsic volcanic rock (extrusive equivalent of granite).",
      d: "Mafic volcanic rock composed mainly of Ca-plagioclase and pyroxene (extrusive equivalent of gabbro)."
    },
    summary: "Basalt is the classic fine-grained mafic volcanic rock ($\\sim 45\\text{–}52\\text{ wt.}\\%\\text{ SiO}_2$), whereas rhyolite, dacite, and trachyte are felsic to intermediate.",
    tags: ["Igneous Petrology", "Igneous Rocks", "Classification & Nomenclature"]
  },
  {
    year: 2022,
    no: 21,
    section: "Part A",
    marks: 2,
    type: "mcq",
    q: "The intercepts of a crystal face on the crystallographic axes are $\\infty a$, $2b$, $3c$. Which one of the following is its Miller Index?",
    options: {
      a: "(032)",
      b: "(023)",
      c: "(203)",
      d: "(320)"
    },
    ans: "a",
    optionNotes: {
      a: "Reciprocals of $(\\infty, 2, 3)$ are $(0, \\frac{1}{2}, \\frac{1}{3})$; clearing fractions by multiplying by $6$ gives $(032)$.",
      b: "Fails to take reciprocals of $2$ and $3$.",
      c: "Places the $0$ on the wrong axis.",
      d: "Places the $0$ on the wrong axis."
    },
    summary: "Take reciprocals of the Weiss parameters $(\\infty, 2, 3) \\to (0, 1/2, 1/3)$ and multiply by the LCM ($6$) to obtain the Miller index $(032)$.",
    tags: ["Crystallography", "Miller Indices", "Weiss & Miller Notation"]
  },
  {
    year: 2022,
    no: 22,
    section: "Part A",
    marks: 2,
    type: "match",
    q: "Match the locations in Group I with the corresponding economic deposits in Group II.",
    list1Title: "Group I",
    list2Title: "Group II",
    list1: [
      "P. Wajrakarur",
      "Q. Sukinda",
      "R. Malanjkhand",
      "S. Mangampeta"
    ],
    list2: [
      "1. Chromite",
      "2. Diamond",
      "3. Barite",
      "4. Copper"
    ],
    options: {
      a: "P-3; Q-4; R-1; S-2",
      b: "P-3; Q-1; R-4; S-2",
      c: "P-2; Q-1; R-4; S-3",
      d: "P-2; Q-4; R-1; S-3"
    },
    ans: "c",
    optionNotes: {
      a: "Mismatches all four localities.",
      b: "Swaps Wajrakarur and Mangampeta.",
      c: "Correct: Wajrakarur–Diamond kimberlite field (P-2), Sukinda–Chromite (Q-1), Malanjkhand–Porphyry Copper (R-4), Mangampeta–Barite (S-3).",
      d: "Swaps Sukinda and Malanjkhand."
    },
    summary: "Wajrakarur (AP) is famous for diamondiferous kimberlites, Sukinda (Odisha) for chromite, Malanjkhand (MP) for porphyry copper, and Mangampeta (AP) for bedded barite.",
    tags: ["Economic Geology", "Indian Mineral Deposits", "Metal & Non-Metal Belts"]
  },
  {
    year: 2022,
    no: 23,
    section: "Part A",
    marks: 2,
    type: "msq",
    q: "Choose the CORRECT statement(s) on seismic wave propagation in an elastic isotropic medium.",
    options: {
      a: "P-waves are polarized in the direction of propagation.",
      b: "S-waves are polarized in the direction of propagation.",
      c: "Rayleigh waves are elliptically polarized.",
      d: "Love waves are elliptically polarized."
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "P-waves are longitudinal/compressional waves with particle motion parallel to propagation direction.",
      b: "S-waves are transverse/shear waves with particle motion perpendicular to propagation direction.",
      c: "Rayleigh waves exhibit retrograde elliptical particle motion in the vertical plane containing the propagation direction.",
      d: "Love waves are linearly polarized horizontally, perpendicular to the propagation direction."
    },
    summary: "P-waves have longitudinal polarization along propagation (A) and Rayleigh waves have elliptical polarization in the vertical plane (C); S-waves and Love waves are transverse.",
    tags: ["Earth & Planetary System", "Seismology", "Seismic Waves"]
  },
  {
    year: 2022,
    no: 24,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "The difference in arrival times of P- and S-waves generated by an earthquake and recorded at a seismological station is one second. Assuming a homogeneous and isotropic Earth, a P-wave velocity ($V_P$) of $3\\text{ km/s}$, the ratio of P- to S-wave velocities ($V_P/V_S$) of $2.0$, the distance between the station and the hypocenter is __________ $\\text{km}$.\n[round off to 1 decimal place]",
    answerRanges: [[3.0, 3.0]],
    unit: "km",
    displayAns: "3.0 km",
    summary: "Since $V_S = V_P / 2.0 = 1.5\\text{ km/s}$ and $t_S - t_P = d\\left(\\dfrac{1}{V_S} - \\dfrac{1}{V_P}\\right) = 1\\text{ s}$, we get $d = \\dfrac{1}{1/1.5 - 1/3.0} = \\dfrac{1}{1/3} = 3.0\\text{ km}$.",
    tags: ["Earth & Planetary System", "Seismology", "Earthquake Location"]
  },
  {
    year: 2022,
    no: 25,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "Assuming the rate of rotation of the Earth is $7.27 \\times 10^{-5}\\text{ radians/s}$ and the radius of Earth is $6371\\text{ km}$, the centrifugal acceleration at $60^\\circ$ latitude for a spherically rotating Earth is ______ $\\times 10^{-3}\\text{ m/s}^2$.\n[round off to 1 decimal place]",
    answerRanges: [[16.3, 17.3]],
    unit: "× 10⁻³ m/s²",
    displayAns: "16.8 × 10⁻³ m/s²",
    summary: "At latitude $\\lambda = 60^\\circ$, centrifugal acceleration $a_c = \\omega^2 R \\cos\\lambda = (7.27 \\times 10^{-5})^2 (6.371 \\times 10^6) \\cos 60^\\circ = 0.01684\\text{ m/s}^2 \\approx 16.8 \\times 10^{-3}\\text{ m/s}^2$.",
    tags: ["Earth & Planetary System", "Gravity & Isostasy", "Earth's Rotation & Gravity"]
  },
  {
    year: 2022,
    no: 26,
    section: "Part A",
    marks: 2,
    type: "nat",
    q: "The angle of inclination of the remanent magnetization of a volcanic rock measured at a location is $45^\\circ$. The magnetic latitude of the location of the volcanic rock at the time of its magnetization is _________ $^\\circ\\text{N}$.\n[round off to 1 decimal place]",
    answerRanges: [[26.2, 27.0]],
    unit: "°N",
    displayAns: "26.6 °N",
    summary: "Using the dipole formula $\\tan I = 2\\tan\\lambda$: $\\tan\\lambda = \\dfrac{\\tan 45^\\circ}{2} = 0.5 \\implies \\lambda = \\arctan(0.5) \\approx 26.57^\\circ \\approx 26.6^\\circ\\text{N}$.",
    tags: ["Earth & Planetary System", "Geomagnetism", "Paleomagnetism"]
  },
  {
    year: 2022,
    no: 27,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "A coarse-grained igneous rock consists of 55% olivine, 25% augite and 20% enstatite. According to the IUGS classification, the rock is",
    options: {
      a: "websterite",
      b: "lherzolite",
      c: "wehrlite",
      d: "harzburgite"
    },
    ans: "b",
    optionNotes: {
      a: "A pyroxenite with $<40\\%$ olivine (here olivine is 55%).",
      b: "Peridotite (olivine $>40\\%$) containing both clinopyroxene (augite 25%) and orthopyroxene (enstatite 20%) is lherzolite.",
      c: "Peridotite dominated by olivine + clinopyroxene ($<5\\%$ orthopyroxene).",
      d: "Peridotite dominated by olivine + orthopyroxene ($<5\\%$ clinopyroxene)."
    },
    summary: "In the IUGS ultramafic Ol–Opx–Cpx ternary diagram, a rock with 55% olivine, 25% clinopyroxene (augite), and 20% orthopyroxene (enstatite) plots squarely in the lherzolite field.",
    tags: ["Igneous Petrology", "Igneous Rocks", "Classification & Nomenclature"]
  },
  {
    year: 2022,
    no: 28,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "The rock-type used to build the walls of the Red Fort in Delhi is",
    options: {
      a: "sandstone",
      b: "marble",
      c: "granite",
      d: "basalt"
    },
    ans: "a",
    optionNotes: {
      a: "Built chiefly of red Vindhyan sandstone (Bhander/Upper Vindhyan quartzarenite).",
      b: "Used for select inlays and inner pavilions, not the main walls.",
      c: "Not the building stone of the Red Fort walls.",
      d: "Not the building stone of the Red Fort walls."
    },
    summary: "The massive walls of Delhi's Red Fort (Lal Qila) are constructed from red Vindhyan sandstone.",
    tags: ["Sedimentology", "Siliciclastic Rocks", "Sandstones"]
  },
  {
    year: 2022,
    no: 29,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "During crystallization of a magma, which one of the following schematic paths (I, II, III and IV) describes the behavior of compatible elements in the residual melt?",
    media: "assets/gate/2022/q29.webp",
    options: {
      a: "II",
      b: "IV",
      c: "I",
      d: "III"
    },
    ans: "b",
    optionNotes: {
      a: "Incompatible element trend (concave-up increase in residual melt as $F$ decreases).",
      b: "Compatible elements ($D > 1$) are preferentially incorporated into crystallizing solids, so their concentration in the residual melt drops rapidly (path IV).",
      c: "Not consistent with Rayleigh fractionation of compatible elements.",
      d: "Constant concentration corresponding to bulk partition coefficient $D = 1$."
    },
    summary: "Compatible elements have bulk partition coefficients $D > 1$, so they partition preferentially into early-formed crystals and deplete rapidly in the residual melt (curve IV).",
    tags: ["Geochemistry", "Trace Element Geochemistry", "Partitioning & Laws"]
  },
  {
    year: 2022,
    no: 30,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "In the geological map of India, which one of the following geological units has the largest area?",
    options: {
      a: "Vindhyan Supergroup",
      b: "Deccan Volcanic Province",
      c: "Singhbhum Granite",
      d: "Mesozoic rocks of Kutch"
    },
    ans: "b",
    optionNotes: {
      a: "Covers roughly $1.04\\text{ lakh km}^2$ in central India.",
      b: "Covers roughly $5.0\\text{ lakh km}^2$ across western and central India—by far the largest of the four.",
      c: "Batholith in eastern India covering a much smaller area ($\\sim 8{,}000\\text{–}10{,}000\\text{ km}^2$).",
      d: "Restricted to Kutch Basin in Gujarat."
    },
    summary: "The Deccan Volcanic Province blankets about 500,000 km² of peninsular India, vastly exceeding the areal extent of the Vindhyan Supergroup (~104,000 km²), Singhbhum Granite, and Kutch Mesozoics.",
    tags: ["Stratigraphy", "Indian Stratigraphy", "Deccan & Volcanic Provinces"]
  },
  {
    year: 2022,
    no: 31,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following cross-stratifications provides the paleocurrent direction on the truncated bedding surface of an undeformed cross-stratified sedimentary strata?",
    options: {
      a: "Tabular",
      b: "Hummocky",
      c: "Trough",
      d: "Herringbone"
    },
    ans: "c",
    optionNotes: {
      a: "Forms straight, planar foresets whose azimuth is best measured in cross-section/3D rather than curved rib-and-furrow troughs on bedding planes.",
      b: "Oscillatory/combined-flow storm bedding lacking a unidirectional paleocurrent signature.",
      c: "Displays diagnostic concave-down/U-shaped 'rib-and-furrow' structures on truncated bedding surfaces, opening in the downstream paleocurrent direction.",
      d: "Indicates bipolar (reversing tidal) flow, not a single unidirectional trend."
    },
    summary: "Trough cross-stratification exposed on a truncated bedding surface produces curved rib-and-furrow structures whose troughs plunge and close in a way that directly yields paleocurrent azimuth.",
    tags: ["Sedimentology", "Sedimentary Structures", "Paleocurrent Analysis"]
  },
  {
    year: 2022,
    no: 32,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following is a dinosaur?",
    options: {
      a: "*Stegodon*",
      b: "*Stegosaurus*",
      c: "*Equus*",
      d: "*Otoceras*"
    },
    ans: "b",
    optionNotes: {
      a: "Extinct proboscidean mammal (relative of elephants).",
      b: "Late Jurassic armored herbivorous ornithischian dinosaur.",
      c: "Living mammal genus (horses, donkeys, zebras).",
      d: "Early Triassic ammonoid cephalopod index fossil."
    },
    summary: "*Stegosaurus* is a Late Jurassic dinosaur, whereas *Stegodon* and *Equus* are mammals and *Otoceras* is a Triassic ammonoid.",
    tags: ["Paleontology", "Vertebrate Paleontology", "Mesozoic Reptiles & Dinosaurs"]
  },
  {
    year: 2022,
    no: 33,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "The Hoek-Brown failure envelope is typically the segment of which one of the following?",
    options: {
      a: "Straight line",
      b: "Ellipse",
      c: "Parabola",
      d: "Hyperbola"
    },
    ans: "c",
    optionNotes: {
      a: "Linear failure envelope corresponds to the Mohr–Coulomb criterion.",
      b: "Not the shape of the Hoek–Brown criterion.",
      c: "Empirical Hoek–Brown criterion $\\sigma_1 = \\sigma_3 + \\sigma_{ci}\\left(m_b\\frac{\\sigma_3}{\\sigma_{ci}} + s\\right)^a$ (with $a = 0.5$ for intact rock) defines a parabolic envelope.",
      d: "Not the standard form of the Hoek–Brown criterion."
    },
    summary: "For intact rock ($a = 0.5$), the Hoek–Brown failure criterion involves a square-root relation between principal stresses, yielding a parabolic failure envelope.",
    tags: ["Engineering Geology", "Rock Mechanics", "Failure Criteria"]
  },
  {
    year: 2022,
    no: 34,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "Which one of the following is the optical spectral window suitable for remote sensing?",
    options: {
      a: "$0.02 - 0.2\\,\\mu\\text{m}$",
      b: "$0.4 - 14\\,\\mu\\text{m}$",
      c: "$0.8 - 2.0\\,\\mu\\text{m}$",
      d: "$0.01 - 1\\text{ m}$"
    },
    ans: "b",
    optionNotes: {
      a: "Far/extreme UV; strongly absorbed by atmospheric ozone and oxygen.",
      b: "Encompasses the visible, NIR, SWIR, and thermal-IR optical remote-sensing region ($0.4\\text{–}14\\,\\mu\\text{m}$).",
      c: "Covers only a narrow NIR/SWIR sub-band, excluding visible and thermal IR.",
      d: "Microwave/radar region, not the optical spectral window."
    },
    summary: "Optical remote sensing operates across the visible to thermal-infrared window spanning roughly $0.4\\text{–}14\\,\\mu\\text{m}$.",
    tags: ["Remote Sensing", "EM Spectrum", "Atmospheric Windows"]
  },
  {
    year: 2022,
    no: 35,
    section: "Part B1",
    marks: 1,
    type: "mcq",
    q: "A radioactive nucleus $^{290}_{92}X$ decays to $^{278}_{87}Y$. The number of $\\alpha$ and $\\beta$ particles emitted during this decay are",
    options: {
      a: "$12\\alpha$ and $1\\beta^+$",
      b: "$6\\alpha$ and $1\\beta^-$",
      c: "$3\\alpha$ and $1\\beta^+$",
      d: "$3\\alpha$ and $1\\beta^-$"
    },
    ans: "d",
    optionNotes: {
      a: "Incorrect mass balance: $12\\alpha$ would reduce mass number by $48$, not $12$.",
      b: "Incorrect mass balance: $6\\alpha$ would reduce mass number by $24$, not $12$.",
      c: "A $\\beta^+$ emission reduces $Z$ by 1 further ($86 - 1 = 85 \\ne 87$).",
      d: "Mass drop $\\Delta A = 290 - 278 = 12 \\implies 3\\alpha$ particles. Atomic number becomes $92 - 2(3) = 86$. To reach $Z = 87$, $1\\beta^-$ particle is emitted ($86 + 1 = 87$)."
    },
    summary: "Mass number drops by $12$ ($3\\alpha$ decays), taking $Z$ from $92$ to $86$; emitting $1\\beta^-$ particle raises $Z$ from $86$ to $87$.",
    tags: ["Geochemistry", "Isotope Geochemistry", "Radioactive Decay"]
  },
  {
    year: 2022,
    no: 36,
    section: "Part B1",
    marks: 1,
    type: "msq",
    statusNote: "Official GATE 2022 GG1 Answer Key accepts either [A, C, D] or [A, C].",
    q: "The silicate mineral(s) that commonly occur(s) in regionally metamorphosed siliceous dolomitic limestone is/are",
    options: {
      a: "diopside",
      b: "cordierite",
      c: "tremolite",
      d: "wollastonite"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Forms in siliceous dolomitic marbles at amphibolite-facies conditions via $\\text{Tr} + 3\\text{Cal} + 2\\text{Qtz} = 5\\text{Di} + 3\\text{CO}_2 + \\text{H}_2\\text{O}$.",
      b: "Characteristic of low-to-medium pressure pelitic rocks, not calc-silicate marbles.",
      c: "Forms at lower-to-middle metamorphic grades via $5\\text{Dol} + 8\\text{Qtz} + \\text{H}_2\\text{O} = \\text{Tr} + 3\\text{Cal} + 7\\text{CO}_2$.",
      d: "More typical of high-$T$, low-$P$ contact metamorphism, though accepted under the official dual key (A, C, D OR A, C)."
    },
    summary: "Prograde regional metamorphism of siliceous dolomitic limestone characteristically forms tremolite and diopside (and at higher $T$ / lower $X_{\\text{CO}_2}$, wollastonite). Official key accepts both A, C and A, C, D.",
    tags: ["Metamorphic Petrology", "Metamorphic Rocks", "Calc-Silicate Rocks"]
  },
  {
    year: 2022,
    no: 37,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the natural hazard(s) listed below can be caused by Earthquakes?",
    options: {
      a: "Tsunamis",
      b: "Landslides",
      c: "Cyclones",
      d: "Lightning"
    },
    ans: ["a", "b"],
    optionNotes: {
      a: "Submarine megathrust earthquakes displace large volumes of seawater, generating tsunamis.",
      b: "Strong seismic shaking destabilizes slopes and frequently triggers landslides and rockfalls.",
      c: "Meteorological hazard driven by warm ocean surface temperatures and atmospheric circulation.",
      d: "Atmospheric electrical discharge hazard unrelated to seismic events."
    },
    summary: "Earthquakes commonly trigger secondary geological hazards including tsunamis (seafloor displacement) and landslides (slope shaking), whereas cyclones and lightning are atmospheric phenomena.",
    tags: ["Engineering Geology", "Natural Hazards", "Earthquake Hazards"]
  },
  {
    year: 2022,
    no: 38,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following is/are the driving force(s) behind plate motion?",
    options: {
      a: "Slab-Pull",
      b: "Ridge-Push",
      c: "Mantle Convection",
      d: "Advection"
    },
    ans: ["a", "b", "c"],
    optionNotes: {
      a: "Primary driving force exerted by cold, dense subducting oceanic lithosphere sinking into the mantle.",
      b: "Gravitational sliding force away from elevated, hot mid-ocean ridges.",
      c: "Thermal buoyancy-driven convection in the mantle couples to and drives plate motion.",
      d: "General heat/mass transport term, not listed as a primary plate-driving force in this key."
    },
    summary: "Slab-pull, ridge-push, and mantle convection are the three recognized driving forces behind lithospheric plate tectonics.",
    tags: ["Tectonics", "Plate Tectonics", "Plate Driving Mechanisms"]
  },
  {
    year: 2022,
    no: 39,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following is/are copper ore mineral(s)?",
    options: {
      a: "Bornite",
      b: "Pentlandite",
      c: "Gahnite",
      d: "Covellite"
    },
    ans: ["a", "d"],
    optionNotes: {
      a: "Important Cu–Fe sulfide ore mineral ($\\text{Cu}_5\\text{FeS}_4$, ~63% Cu).",
      b: "Major nickel ore mineral ($(\\text{Fe,Ni})_9\\text{S}_8$).",
      c: "Zinc spinel oxide ($\\text{ZnAl}_2\\text{O}_4$), not a copper ore.",
      d: "Secondary copper sulfide ore mineral ($\\text{CuS}$, ~66% Cu) common in supergene enrichment zones."
    },
    summary: "Bornite ($\\text{Cu}_5\\text{FeS}_4$) and covellite ($\\text{CuS}$) are high-grade copper sulfide ore minerals; pentlandite is a Ni ore and gahnite is a Zn spinel.",
    tags: ["Economic Geology", "Ore Mineralogy", "Base Metal Ores"]
  },
  {
    year: 2022,
    no: 40,
    section: "Part B1",
    marks: 1,
    type: "msq",
    q: "Which of the following stratigraphic unit(s) of the Vindhyan Supergroup contain(s) commercially significant limestone deposit(s)?",
    options: {
      a: "Bhander Formation",
      b: "Rewa Formation",
      c: "Kaimur Formation",
      d: "Rohtas Formation"
    },
    ans: ["a", "d"],
    optionNotes: {
      a: "The Bhander Group/Formation hosts major cement-grade limestone horizons (e.g., Nagod/Bhander Limestone).",
      b: "Predominantly shales and sandstones.",
      c: "Predominantly quartzitic sandstones and minor shales.",
      d: "The Rohtas Formation (Semri Group, Lower Vindhyan) contains extensive commercially exploited cement-grade limestones."
    },
    summary: "Both the Bhander Limestone (Upper Vindhyan) and the Rohtas Limestone (Lower Vindhyan, Semri Group) host major commercial cement-grade limestone deposits in India.",
    tags: ["Stratigraphy", "Indian Stratigraphy", "Vindhyan Supergroup"]
  },
  {
    year: 2022,
    no: 41,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "The strike and dip of the axial plane of a reclined fold is $022^\\circ$ and $28^\\circ\\text{ SE}$, respectively. The plunge direction (in whole circle bearing) of the axis of the reclined fold is ______ degrees.\n[in integer]",
    answerRanges: [[112, 112]],
    unit: "°",
    displayAns: "112°",
    summary: "In a reclined fold, the fold axis has a pitch (rake) of $90^\\circ$ on the axial plane—meaning it plunges straight down the dip direction of the axial plane: $022^\\circ + 90^\\circ = 112^\\circ$.",
    tags: ["Structural Geology", "Folds", "Fold Geometry & Classification"]
  },
  {
    year: 2022,
    no: 42,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "If the shrinkage factor of a crude oil is $0.7$, its formation volume factor is _____.\n[round off to 1 decimal place]",
    answerRanges: [[1.4, 1.5]],
    unit: "",
    displayAns: "1.4",
    summary: "The oil formation volume factor $B_o$ is the reciprocal of the shrinkage factor: $B_o = \\dfrac{1}{0.7} \\approx 1.43 \\approx 1.4$.",
    tags: ["Petroleum Geology", "Reservoir Engineering", "Fluid Properties"]
  },
  {
    year: 2022,
    no: 43,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "The cross section of a river channel is approximated by a trapezium. The river has an average channel width of $40\\text{ m}$ and average depth of $3\\text{ m}$. If the average flow speed is $2\\text{ m/s}$, the discharge rate is _________ $\\text{m}^3/\\text{s}$.\n[in integer]",
    answerRanges: [[240, 240]],
    unit: "m<sup>3</sup>/s",
    displayAns: "240 m³/s",
    summary: "Cross-sectional area $A = \\text{average width} \\times \\text{average depth} = 40 \\times 3 = 120\\text{ m}^2$. Discharge $Q = A \\cdot v = 120 \\times 2 = 240\\text{ m}^3/\\text{s}$.",
    tags: ["Geomorphology", "Fluvial Geomorphology", "Stream Discharge"]
  },
  {
    year: 2022,
    no: 44,
    section: "Part B1",
    marks: 1,
    type: "nat",
    q: "A mineral of uniform composition is cut into a wedge shape. The birefringence of the wedge section is $0.012$. The retardation at $40\\,\\mu\\text{m}$ thickness of the wedge is _______ $\\text{nm}$.\n[in integer]",
    answerRanges: [[480, 480]],
    unit: "nm",
    displayAns: "480 nm",
    summary: "Retardation $\\Delta = t \\cdot \\delta = (40 \\times 10^3\\text{ nm}) \\times 0.012 = 480\\text{ nm}$.",
    tags: ["Mineralogy", "Optical Mineralogy", "Birefringence & Retardation"]
  },
  {
    year: 2022,
    no: 45,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "The sand supply and the variability of wind direction results in different dune types. In the options below, choose the CORRECT pair of dune types marked I and II in the figure.",
    media: "assets/gate/2022/q45.webp",
    options: {
      a: "I – Transverse dune; II – Barchan dune",
      b: "I – Star dune; II – Barchan dune",
      c: "I – Barchan dune; II – Linear dune",
      d: "I – Barchan dune; II – Star dune"
    },
    ans: "b",
    optionNotes: {
      a: "Transverse dunes form under unidirectional wind with high sand supply, not multidirectional wind.",
      b: "High sand supply + multidirectional wind produces star dunes (I); low sand supply + unidirectional wind produces crescentic barchan dunes (II).",
      c: "Barchans require low sand supply and unidirectional wind.",
      d: "Swaps the two dune fields."
    },
    summary: "In the sand-supply vs. wind-variability diagram, abundant sand with multi-directional winds forms **star dunes** (I), whereas scarce sand with uni-directional wind forms **barchan dunes** (II).",
    tags: ["Geomorphology", "Aeolian Geomorphology", "Sand Dunes"]
  },
  {
    year: 2022,
    no: 46,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following statements is CORRECT?",
    options: {
      a: "Salt dome traps are abundant in the Upper Assam Basin",
      b: "Fold and thrust related traps are common in the Mumbai Offshore Basin",
      c: "Limestone is the predominant reservoir rock in the Cambay Basin",
      d: "Sandstone is the reservoir rock in the Krishna-Godavari Basin"
    },
    ans: "d",
    optionNotes: {
      a: "Upper Assam Basin is dominated by structural anticlines and fault/thrust-related traps, not salt domes.",
      b: "Mumbai Offshore is a passive-margin rift basin dominated by horst-and-graben fault blocks and carbonate buildups (not fold-thrust belts).",
      c: "Cambay Basin reservoirs are predominantly clastic (sandstones and siltstones, e.g., Ankleshwar/Kalol).",
      d: "Deltaic and deepwater turbidite sandstones are the principal reservoir rocks in the Krishna–Godavari (KG) Basin."
    },
    summary: "In the Krishna–Godavari Basin, Cretaceous to Neogene fluvial-deltaic and turbidite sandstones serve as the primary hydrocarbon reservoir rocks.",
    tags: ["Petroleum Geology", "Indian Petroliferous Basins", "Reservoir & Traps"]
  },
  {
    year: 2022,
    no: 47,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Identify the common metamorphic minerals labelled X and Y in the ACF diagram.",
    media: "assets/gate/2022/q47.webp",
    options: {
      a: "X – Anorthite; Y – Actinolite",
      b: "X – Grossular; Y – Diopside",
      c: "X – Wollastonite; Y – Almandine",
      d: "X – Ferrosilite; Y – Andradite"
    },
    ans: "a",
    optionNotes: {
      a: "X plots on the A–C join at $A:C = 1:2$? (Actually in standard ACF, Anorthite $\\text{CaAl}_2\\text{Si}_2\\text{O}_8$ has $A=1, C=1, F=0$, while actinolite $\\text{Ca}_2(\\text{Mg,Fe})_5\\text{Si}_8\\text{O}_{22}(\\text{OH})_2$ plots on the C–F join with $C:F = 2:5$—matching Y.) Official key: A.",
      b: "Grossular plots at $A=1, C=3, F=0$ ($1/4$ from C) and diopside plots at $C=1, F=1$ (midpoint of C–F).",
      c: "Wollastonite plots directly at the C apex, and almandine plots on the A–F join.",
      d: "Ferrosilite plots directly at the F apex."
    },
    summary: "Y plots left of the midpoint on the C–F join ($C:F = 2:5$, actinolite), and X plots on the A–C join representing anorthite (official key: A).",
    tags: ["Metamorphic Petrology", "Chemo-graphic Projections", "ACF & AKF Diagrams"]
  },
  {
    year: 2022,
    no: 48,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following schematic P-T paths is characteristic for a rock metamorphosed in a subduction zone?",
    media: "assets/gate/2022/q48.webp",
    options: {
      a: "Path (A)",
      b: "Path (B)",
      c: "Path (C)",
      d: "Path (D)"
    },
    ans: "b",
    optionNotes: {
      a: "Shows moderate $P/T$ Barrovian clockwise loop.",
      b: "Shows steep high-$P$/low-$T$ burial straight into the kyanite/blueschist–eclogite field followed by near-isothermal/cooling decompression—classic subduction-zone P–T path.",
      c: "Shows low-$P$/high-$T$ anticlockwise path (magmatic/arc setting).",
      d: "Shows shallow low-$P$/high-$T$ contact/Buchan path inside the andalusite–sillimanite fields."
    },
    summary: "Subduction zones experience rapid burial at low geothermal gradients, generating steep high-pressure, low-temperature (HP/LT) P–T paths deep into the kyanite/blueschist–eclogite fields (Path B).",
    tags: ["Metamorphic Petrology", "Tectonics & Metamorphism", "P–T–t Paths"]
  },
  {
    year: 2022,
    no: 49,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "Which one of the following is the CORRECT statement regarding the ecology of bivalves?",
    options: {
      a: "*Pholas* is a swimming form",
      b: "*Venus* is a shallow burrower",
      c: "*Pecten* is a stone borer",
      d: "*Spondylus* is a deep burrower"
    },
    ans: "b",
    optionNotes: {
      a: "*Pholas* is a specialized rock/wood borer (not a swimmer).",
      b: "*Venus* is an infaunal shallow burrower with short siphons and a shallow pallial sinus.",
      c: "*Pecten* (scallop) is an epifaunal active swimmer that flaps its valves.",
      d: "*Spondylus* is an epifaunal cemented bivalve (thorny oyster), not a burrower."
    },
    summary: "*Venus* is a classic infaunal shallow-burrowing bivalve, whereas *Pholas* is a borer, *Pecten* is a swimmer, and *Spondylus* is cemented epifaunally.",
    tags: ["Paleontology", "Invertebrate Paleontology", "Paleoecology"]
  },
  {
    year: 2022,
    no: 50,
    section: "Part B1",
    marks: 2,
    type: "mcq",
    q: "On a fault surface with strike and dip $320^\\circ$ and $55^\\circ\\text{ NE}$, respectively, four sets of slickenlines were measured by a geologist. Given that the fault surface was measured correctly, the plunge and plunge direction of the lineation on the fault surface is",
    options: {
      a: "$55^\\circ \\to 050^\\circ$",
      b: "$20^\\circ \\to 320^\\circ$",
      c: "$50^\\circ \\to 325^\\circ$",
      d: "$60^\\circ \\to 090^\\circ$"
    },
    ans: "a",
    optionNotes: {
      a: "A lineation lying on a plane dipping $55^\\circ$ toward $320^\\circ + 90^\\circ = 050^\\circ$ can plunge at most $55^\\circ$, achieved when plunging directly down-dip ($55^\\circ \\to 050^\\circ$).",
      b: "A horizontal/gentle lineation along strike ($320^\\circ$) must have plunge $0^\\circ$, not $20^\\circ$.",
      c: "A lineation trending nearly parallel to strike ($325^\\circ$) cannot plunge $50^\\circ$ on a $55^\\circ$-dipping plane.",
      d: "Impossible: a lineation on a plane cannot plunge steeper ($60^\\circ$) than the true dip ($55^\\circ$) of the plane."
    },
    summary: "A plane striking $320^\\circ$ and dipping $55^\\circ\\text{ NE}$ has dip direction $050^\\circ$. The only geometrically valid lineation lying on that fault plane is the pure dip-slip lineation $55^\\circ \\to 050^\\circ$.",
    tags: ["Structural Geology", "Linear Structures", "Lineation & Plane Relations"]
  },
  {
    year: 2022,
    no: 51,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the following tectonic settings in Group-I with the corresponding examples in Group-II.",
    list1Title: "Group-I",
    list2Title: "Group-II",
    list1: [
      "P. Rift Basin",
      "Q. Passive Margin",
      "R. Subducting Ocean",
      "S. Collision"
    ],
    list2: [
      "1. Pacific Ocean",
      "2. Gulf of Suez",
      "3. West coast of India",
      "4. Mediterranean Sea"
    ],
    options: {
      a: "P-2; Q-3; R-1; S-4",
      b: "P-3; Q-2; R-4; S-1",
      c: "P-2; Q-1; R-3; S-4",
      d: "P-4; Q-3; R-1; S-2"
    },
    ans: "a",
    optionNotes: {
      a: "Correct: Rift Basin–Gulf of Suez (P-2), Passive Margin–West coast of India (Q-3), Subducting Ocean–Pacific Ocean (R-1), Collision–Mediterranean Sea (S-4).",
      b: "Mismatches all four pairs.",
      c: "Swaps Passive Margin and Subducting Ocean.",
      d: "Swaps Rift Basin and Collision."
    },
    summary: "The Gulf of Suez is an active rift basin, India's west coast is a classic passive margin, the Pacific Ocean is ringed by subduction zones, and the Mediterranean Sea reflects Africa–Eurasia continental collision.",
    tags: ["Tectonics", "Plate Boundaries", "Global Tectonic Examples"]
  },
  {
    year: 2022,
    no: 52,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the following igneous textures in Group-I with their definitions in Group-II.",
    list1Title: "Group-I",
    list2Title: "Group-II",
    list1: [
      "P. Vitrophyre",
      "Q. Rapakivi",
      "R. Ocelli",
      "S. Spinifex"
    ],
    list2: [
      "1. Alkali feldspar rimmed by plagioclase",
      "2. Aggregate of radially arrayed, needle-like crystals of plagioclase with or without clinopyroxene",
      "3. Sub-parallel skeletal, platy olivine and/or pyroxene",
      "4. Large phenocrysts within a glassy matrix"
    ],
    options: {
      a: "P-2; Q-3; R-4; S-1",
      b: "P-3; Q-4; R-2; S-1",
      c: "P-4; Q-1; R-2; S-3",
      d: "P-4; Q-1; R-3; S-2"
    },
    ans: "c",
    optionNotes: {
      a: "Mismatches all four textures.",
      b: "Mismatches all four textures.",
      c: "Correct: Vitrophyre (P-4), Rapakivi (Q-1), Ocelli (R-2), Spinifex (S-3).",
      d: "Swaps Ocelli and Spinifex definitions."
    },
    summary: "Vitrophyre has phenocrysts in glass, rapakivi features plagioclase rims on K-feldspar, ocelli forms radial needle-like aggregates, and spinifex displays skeletal platy olivine/pyroxene in komatiites.",
    tags: ["Igneous Petrology", "Igneous Textures", "Diagnostic Textures"]
  },
  {
    year: 2022,
    no: 53,
    section: "Part B1",
    marks: 2,
    type: "match",
    q: "Match the Volcanogenic Massive Sulfide (VMS)-type deposits in Group-I with the dominant mineralized host rocks in Group-II.",
    list1Title: "Group-I",
    list2Title: "Group-II",
    list1: [
      "P. Besshi",
      "Q. Bathurst",
      "R. Kuroko",
      "S. Cyprus"
    ],
    list2: [
      "1. Felsic volcanics",
      "2. Mafic volcanics + siliciclastics",
      "3. Mafic volcanics",
      "4. Felsic volcanics + siliciclastics"
    ],
    options: {
      a: "P-2; Q-1; R-3; S-4",
      b: "P-2; Q-4; R-1; S-3",
      c: "P-4; Q-3; R-1; S-2",
      d: "P-1; Q-4; R-2; S-3"
    },
    ans: "b",
    optionNotes: {
      a: "Mismatches Bathurst, Kuroko, and Cyprus.",
      b: "Correct: Besshi (pelitic-mafic: mafic volcanics + siliciclastics, P-2), Bathurst (felsic-siliciclastic, Q-4), Kuroko (bimodal-felsic, R-1), Cyprus (mafic/ophiolitic, S-3).",
      c: "Mismatches Besshi, Bathurst, and Cyprus.",
      d: "Swaps Besshi and Kuroko."
    },
    summary: "In the standard VMS classification, Cyprus is mafic-hosted, Besshi is mafic-siliciclastic, Kuroko is felsic-volcanic-hosted, and Bathurst is felsic-siliciclastic-hosted.",
    tags: ["Economic Geology", "Ore Deposits", "VMS & Exhalative Deposits"]
  },
  {
    year: 2022,
    no: 54,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "The following diagram shows phase relations in a system consisting of components A and B at 1 bar pressure. If the initial composition of liquid is **R**, during cooling and crystallization of magma, which of the following statement(s) is/are CORRECT?",
    media: "assets/gate/2022/q54.webp",
    options: {
      a: "On complete crystallization of magma, the final composition (in wt.%) of rock consists of 25 of mineral **A** and 75 of mineral **B**.",
      b: "On cooling of magma, mineral **A** is the first mineral to crystallize.",
      c: "At point **Q**, the weight percentages of crystal and liquid are 37.5 and 62.5, respectively.",
      d: "The composition (in wt.%) of liquid at point **E** is 40 **A** and 60 **B**."
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Bulk composition R lies at $75\\text{ wt.}\\%$ B (and $25\\text{ wt.}\\%$ A); equilibrium crystallization preserves bulk composition.",
      b: "R lies on the B-rich side of the eutectic (75% B > 40% B), so **B** crystallizes first, not A.",
      c: "By the lever rule at Q (liquid at $60\\%$ B, solid B at $100\\%$ B, bulk at $75\\%$ B): $\\%\\text{crystals} = \\dfrac{75-60}{100-60}\\times 100 = 37.5\\%$ and $\\%\\text{liquid} = 62.5\\%$.",
      d: "Eutectic E lies at $40\\text{ wt.}\\%$ B and $60\\text{ wt.}\\%$ A (reversed in the option)."
    },
    summary: "Starting at R ($75\\%$ B), mineral B crystallizes first; by the lever rule at point Q ($60\\%$ B), the system is $37.5\\%$ crystals and $62.5\\%$ liquid, and final solidification yields $25\\%$ A + $75\\%$ B.",
    tags: ["Igneous Petrology", "Phase Equilibria", "Binary & Ternary Systems"]
  },
  {
    year: 2022,
    no: 55,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following systems tract(s) indicate regression?",
    options: {
      a: "Transgressive systems tract",
      b: "Falling stage systems tract",
      c: "Highstand systems tract",
      d: "Lowstand systems tract"
    },
    ans: ["b", "c", "d"],
    optionNotes: {
      a: "Characterized by retrogradation (landward shoreline shift / transgression).",
      b: "Forced regression during relative sea-level fall.",
      c: "Normal regression when sediment supply exceeds decelerating sea-level rise.",
      d: "Normal regression during early, slow relative sea-level rise following the lowstand."
    },
    summary: "FSST represents forced regression, while HST and LST both represent normal regression; only the TST represents transgression.",
    tags: ["Stratigraphy", "Sequence Stratigraphy", "Systems Tracts"]
  },
  {
    year: 2022,
    no: 56,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following sedimentary feature(s) indicate(s) sub-aerial exposure of the depositional surface?",
    options: {
      a: "Groove cast",
      b: "Double mud drape",
      c: "Rain print",
      d: "Adhesion ripple"
    },
    ans: ["c", "d"],
    optionNotes: {
      a: "Subaqueous sole mark produced by tools dragged across soft mud (common in turbidites).",
      b: "Subtidal indicator formed by slack-water pauses during semi-diurnal tidal cycles.",
      c: "Small crater-like impressions left by raindrops hitting exposed, soft damp sediment.",
      d: "Formed when wind-blown dry sand adheres to a damp, sub-aerially exposed sediment surface."
    },
    summary: "Rain prints and adhesion ripples require direct sub-aerial exposure of damp sediment, whereas groove casts and double mud drapes are subaqueous structures.",
    tags: ["Sedimentology", "Sedimentary Structures", "Environmental Indicators"]
  },
  {
    year: 2022,
    no: 57,
    section: "Part B1",
    marks: 2,
    type: "msq",
    statusNote: "Official GATE 2022 GG1 Answer Key accepts either [A, B, C] or [A, B]. Note PDF spelling 'Petropods' for 'Pteropods'.",
    q: "Which of the following statement(s) is/are correct?",
    options: {
      a: "Diatoms are algal forms.",
      b: "Dinoflagellates are unicellular algae.",
      c: "Petropods are planktic gastropods.",
      d: "Radiolarians are organic-walled microfossils."
    },
    ans: ["a", "b", "c"],
    optionNotes: {
      a: "Correct: diatoms are unicellular siliceous algae (Bacillariophyta).",
      b: "Correct: dinoflagellates are unicellular, mostly marine protists/algae.",
      c: "Correct (intended spelling: *Pteropods*) — aragonitic planktic gastropods; official key also accepts A, B alone due to the typo.",
      d: "Incorrect: radiolarians build opaline silica tests, not organic walls."
    },
    summary: "Diatoms and dinoflagellates are algal protists and pteropods (misspelled 'Petropods' in the paper) are planktic gastropods; radiolarians are siliceous, not organic-walled.",
    tags: ["Paleontology", "Micropaleontology", "Microfossil Groups"]
  },
  {
    year: 2022,
    no: 58,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which among the following space groups is/are non-compatible with glide plane?",
    options: {
      a: "$Pab2_1$",
      b: "$Pnma$",
      c: "$P6_3/c$",
      d: "$P\\bar{3}c1$"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Accepted by official GATE 2022 GG1 key (A, C).",
      b: "Contains $n$-glide and $a$-glide planes.",
      c: "Accepted by official GATE 2022 GG1 key (A, C).",
      d: "Contains a $c$-glide plane."
    },
    summary: "Per the official GATE 2022 GG1 answer key, options (A) $Pab2_1$ and (C) $P6_3/c$ are selected as the keyed answer (note: crystallographically, all four Hermann–Mauguin symbols contain glide-plane letters $a/b$, $n/a$, $c$, and $c$; flagged in QA Audit).",
    tags: ["Crystallography", "Symmetry & Lattices", "Space Groups"]
  },
  {
    year: 2022,
    no: 59,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which type of porphyroclast(s) listed below is/are suitable as kinematic indicators in ductile shear zones?",
    options: {
      a: "$\\sigma$ - type",
      b: "$\\Theta$ - type",
      c: "$\\delta$ - type",
      d: "$\\varphi$ - type"
    },
    ans: ["a", "c"],
    optionNotes: {
      a: "Asymmetric wedge-shaped tails stepped across the reference line reliably indicate shear sense.",
      b: "Symmetric rounded clast with virtually no tails; cannot determine shear sense.",
      c: "Asymmetric rotated tails that wrap and deflect across the reference line reliably indicate shear sense.",
      d: "Symmetric oval tails aligned symmetrically along the foliation; cannot determine shear sense."
    },
    summary: "Asymmetric $\\sigma$-type and $\\delta$-type mantled porphyroclasts are reliable shear-sense indicators in ductile shear zones, whereas symmetric $\\Theta$-type and $\\varphi$-type clasts are not.",
    tags: ["Structural Geology", "Faults & Shear Zones", "Kinematic Indicators"]
  },
  {
    year: 2022,
    no: 60,
    section: "Part B1",
    marks: 2,
    type: "msq",
    q: "Which of the following parameter(s) is/are Rock Mass Rating (RMR) based on?",
    options: {
      a: "Rock Quality Designation",
      b: "Uniaxial compressive strength of intact rock",
      c: "Groundwater conditions",
      d: "Rock composition"
    },
    ans: ["a", "b", "c"],
    optionNotes: {
      a: "One of the six core Bieniawski RMR parameters.",
      b: "One of the six core Bieniawski RMR parameters.",
      c: "One of the six core Bieniawski RMR parameters.",
      d: "Not an RMR classification parameter (the other three are discontinuity spacing, discontinuity condition, and discontinuity orientation)."
    },
    summary: "Bieniawski's RMR system uses UCS, RQD, spacing of discontinuities, condition of discontinuities, groundwater conditions, and orientation adjustment—not bulk rock composition.",
    tags: ["Engineering Geology", "Rock Mass Classification", "RMR & Q-System"]
  },
  {
    year: 2022,
    no: 61,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "A sample of $10\\text{ g}$ coal yields $1\\text{ g}$ of moisture, $2\\text{ g}$ of ash and $5.6\\text{ g}$ of volatile matter. The percentage of volatile matter content of the coal on dry ash-free basis is ________.\n[round off to 1 decimal place]",
    answerRanges: [[80.0, 80.0]],
    unit: "%",
    displayAns: "80.0%",
    summary: "Dry ash-free (daf) mass $= 10 - (1 + 2) = 7\\text{ g}$. Thus $\\text{VM}_{\\text{daf}} = \\dfrac{5.6}{7} \\times 100 = 80.0\\%$.",
    tags: ["Economic Geology", "Coal Geology", "Proximate Analysis"]
  },
  {
    year: 2022,
    no: 62,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "A soil sample shows an average beta count of $6.8$ counts per minute (cpm) per gram of organic carbon. The $^{14}\\text{C}$ count rate from organic carbon of present day vegetation is $15.26\\text{ cpm/g}$. The age of the sample is _________ years.\n[round off to 1 decimal place]\n[Half-life of $^{14}\\text{C} = 5370$ years]",
    answerRanges: [[6261.0, 6266.0]],
    unit: "years",
    displayAns: "6262.2 years",
    summary: "Using the stated half-life $t_{1/2} = 5370\\text{ yr}$: $t = \\dfrac{t_{1/2}}{\\ln 2}\\ln\\left(\\dfrac{N_0}{N}\\right) = \\dfrac{5370}{0.693147}\\ln\\left(\\dfrac{15.26}{6.8}\\right) \\approx 6262.2\\text{ years}$.",
    tags: ["Geochemistry", "Isotope Geochemistry", "Radiometric Dating"]
  },
  {
    year: 2022,
    no: 63,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "A digital camera with a focal length of $150\\text{ mm}$ is flown at a height of $3000\\text{ m}$ over a flat terrain for taking aerial photographs. The scale of the aerial photograph is $1:$ ________.\n[in integer]",
    answerRanges: [[20000, 20000]],
    unit: "",
    displayAns: "20000",
    summary: "Photo scale $= \\dfrac{f}{H} = \\dfrac{0.15\\text{ m}}{3000\\text{ m}} = \\dfrac{1}{20000}$, so the denominator is $20000$.",
    tags: ["Remote Sensing", "Photogrammetry", "Scale & Measurements"]
  },
  {
    year: 2022,
    no: 64,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "The following reaction occurs at $1\\text{ bar}$ and $823\\text{ K}$.\n$$\\text{Grossular} + \\text{Quartz} = \\text{Anorthite} + 2\\,\\text{Wollastonite}$$\nUsing the above molar thermodynamic data, the calculated slope of the above reaction is ________ $\\text{bar K}^{-1}$.\n[round off to 2 decimal places]",
    table: {
      headers: ["Mineral", "Entropy ($S^{1,823}$), kJ K⁻¹", "Volume ($V^{1,823}$), J bar⁻¹"],
      rows: [
        ["Grossular", "0.255", "12.535"],
        ["Quartz", "0.042", "2.269"],
        ["Anorthite", "0.200", "10.079"],
        ["Wollastonite", "0.082", "3.993"]
      ]
    },
    answerRanges: [[20.00, 21.00]],
    unit: "bar K⁻¹",
    displayAns: "20.55 bar K⁻¹",
    summary: "$\\Delta S_r = (0.200 + 2\\times 0.082) - (0.255 + 0.042) = 0.067\\text{ kJ K}^{-1} = 67.0\\text{ J K}^{-1}$. $\\Delta V_r = (10.079 + 2\\times 3.993) - (12.535 + 2.269) = 3.261\\text{ J bar}^{-1}$. Clapeyron slope $\\dfrac{dP}{dT} = \\dfrac{\\Delta S_r}{\\Delta V_r} = \\dfrac{67.0}{3.261} \\approx 20.55\\text{ bar K}^{-1}$.",
    tags: ["Metamorphic Petrology", "Geothermobarometry", "Thermodynamics"]
  },
  {
    year: 2022,
    no: 65,
    section: "Part B1",
    marks: 2,
    type: "nat",
    q: "Operating costs of an open cast gold mine are $\\text{Rs. } 4000/\\text{tonne}$. The recovery at the mill is $90\\%$. At a gold price of $\\text{Rs. } 4550/\\text{g}$, the cutoff grade of gold calculated on the basis of operating cost is _________ $\\text{g/tonne}$.\n[round off to 2 decimal places]",
    answerRanges: [[0.96, 1.00]],
    unit: "g/tonne",
    displayAns: "0.98 g/tonne",
    summary: "Cutoff grade $= \\dfrac{\\text{Operating Cost}}{\\text{Price} \\times \\text{Recovery}} = \\dfrac{4000}{4550 \\times 0.90} = \\dfrac{4000}{4095} \\approx 0.9768 \\approx 0.98\\text{ g/tonne}$.",
    tags: ["Economic Geology", "Ore Grade & Tonnage", "Cutoff Grade"]
  }
]);