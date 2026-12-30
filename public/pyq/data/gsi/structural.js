// ============================================================================
// UPSC GSI PRELIMS — STRUCTURAL GEOLOGY (2020–2026 | 83 PYQs)
// Modular data file for GeoPYQ Studio
// ============================================================================

window.PYQ_DB.register('GSI', 'structural', [
  {
    "year": 2020,
    "no": 13,
    "type": "mcq",
    "tags": [
      "Cleavage",
      "Folds",
      "Facing"
    ],
    "q": "If the beds are vertical, the synclinal axis is in the:",
    "options": {
      "a": "Opposite direction from that in which the bedding dips",
      "b": "Opposite direction from that in which the cleavage dips",
      "c": "Same direction from that in which the bedding dips",
      "d": "Same direction from that in which the cleavage dips"
    },
    "ans": "b",
    "summary": "In bedding–axial-plane cleavage geometry (Billings), a vertical bed sits on the steepened limb of an inclined fold: the ANTICLINAL axis lies in the direction of cleavage dip, and the SYNCLINAL axis lies in the OPPOSITE direction from cleavage dip.",
    "optionNotes": {
      "a": "Incorrect — vertical beds have no dip direction (dip = $90^\\circ$).",
      "b": "Correct — if axial-plane cleavage dips East across a vertical bed, the syncline lies to the West (opposite the cleavage dip) and the anticline lies to the East.",
      "c": "Incorrect — vertical beds do not dip in a horizontal direction.",
      "d": "Incorrect — the direction in which cleavage dips points toward the ANTICLINAL axis, not the synclinal axis."
    }
  },
  {
    "year": 2020,
    "no": 14,
    "type": "mcq",
    "tags": [
      "Cleavage",
      "Plunging Folds"
    ],
    "q": "In a plunging fold, if the strike of cleavage is diagonal to the strike of the bedding, the plunge of the fold can be determined by:",
    "options": {
      "a": "Obtuse angle between strike of bedding on vertical plane and strike of cleavage on horizontal plane",
      "b": "Acute angle between line drawn on the ground perpendicular to the strike of bedding and strike of cleavage",
      "c": "Obtuse angle between strike of bedding and cleavage strike",
      "d": "Acute angle between the line drawn parallel to the strike and dip direction of cleavage"
    },
    "ans": "b",
    "summary": "On a horizontal outcrop of a plunging fold (Billings), the line of bedding–cleavage intersection (= fold axis) plunges toward the ACUTE angle between the bedding dip direction (line perpendicular to bedding strike) and the cleavage strike.",
    "optionNotes": {
      "a": "Incorrect — strike is strictly a horizontal line, not measured on a vertical plane, and the obtuse angle points opposite to plunge.",
      "b": "Correct — drawing a line on the ground perpendicular to bedding strike (its dip direction) forms an acute angle with the cleavage strike pointing directly in the plunge direction.",
      "c": "Incorrect — the obtuse angle between bedding and cleavage strikes does not point toward the plunge.",
      "d": "Incorrect — a line parallel to cleavage strike and cleavage dip direction are always $90^\\circ$ apart, giving no fold-plunge information."
    }
  },
  {
    "year": 2020,
    "no": 15,
    "type": "mcq",
    "tags": [
      "Cleavage",
      "Crenulation Cleavage",
      "Foliation"
    ],
    "q": "With regard to strain-slip cleavage, in metamorphic terranes the schistosity may be crinkled into:",
    "options": {
      "a": "Small wavelength folds, and the mica flakes are rotated into non-discrete zones",
      "b": "Big wavelength folds, and the mica flakes are rotated into non-discrete zones",
      "c": "Big wavelength folds, and the mica flakes are rotated into discrete zones",
      "d": "Small folds with a wavelength of a fraction of an inch and the mica flakes are rotated into discrete zones"
    },
    "ans": "d",
    "summary": "Strain-slip (crenulation) cleavage develops when a pre-existing schistosity is micro-folded into tiny crinkles (millimeter to fraction-of-an-inch wavelength) and platy micas rotate/concentrate into discrete, closely spaced slip/cleavage domains (M-domains).",
    "optionNotes": {
      "a": "Incorrect — mica flakes align into sharp, discrete micro-shear/dissolution zones rather than non-discrete zones.",
      "b": "Incorrect — crenulations are microscopic/mesoscopic microfolds, not large-wavelength folds.",
      "c": "Incorrect — wavelength is millimeter-scale (a fraction of an inch), not large-wavelength.",
      "d": "Correct — verbatim Billings description of strain-slip (crenulation) cleavage."
    }
  },
  {
    "year": 2020,
    "no": 16,
    "type": "mcq",
    "tags": [
      "Faults",
      "Slip vs Shift"
    ],
    "q": "The slip refers to the displacement along the fault line, while shift is used to refer to:",
    "options": {
      "a": "An angle between the fault plane and a vertical plane that strikes parallel to the fault",
      "b": "The differential movement taking place by systematic small displacement along a large number of closely spaced fractures",
      "c": "The total displacement measured on a fault surface between two adjacent points situated on opposite walls of the fault",
      "d": "The displacement on opposite sides of the fault and outside the dislocated zone"
    },
    "ans": "d",
    "summary": "Slip is the relative displacement of two formerly adjacent points right ON the fault plane; SHIFT is the total relative displacement measured OUTSIDE the dislocated/dragged fault zone (including drag folding + discrete slip).",
    "optionNotes": {
      "a": "Incorrect — angle between a fault plane and a vertical plane striking parallel to it is the HADE.",
      "b": "Incorrect — describes distributed/micro-faulting or shear-zone slip, not the definition of shift.",
      "c": "Incorrect — total displacement measured directly on the fault surface between adjacent points is NET SLIP.",
      "d": "Correct — shift measures total offset between points on opposite sides well outside the deformed/dragged fault zone."
    }
  },
  {
    "year": 2020,
    "no": 17,
    "type": "mcq",
    "tags": [
      "Apparent Dip",
      "True Dip",
      "Formulas"
    ],
    "q": "Consider the following regarding apparent dip and true dip: $\\rho$ is the apparent dip on a vertical plane, $\\alpha$ is the angle between the strike of the bed and the direction of apparent dip, and $\\delta$ is the true dip. Which one of the following is the correct equation for an apparent dip of a bed in any desired direction from the true dip?",
    "options": {
      "a": "$\\tan \\rho = \\tan \\alpha \\sin \\delta$",
      "b": "$\\tan \\rho = \\tan \\delta \\sin \\alpha$",
      "c": "$\\tan \\rho = \\tan \\delta + \\sin \\alpha$",
      "d": "$\\tan \\rho = \\tan \\alpha + \\sin \\delta$"
    },
    "ans": "b",
    "summary": "Standard apparent-dip equation: $\\tan \\rho = \\tan \\delta \\sin \\alpha$ (when $\\alpha$ is measured from STRIKE; equivalently $\\tan \\rho = \\tan \\delta \\cos \\beta$ when $\\beta$ is measured from true dip direction). Check boundary cases: along strike ($\\alpha = 0^\\circ$) $\\Rightarrow \\rho = 0^\\circ$; perpendicular to strike ($\\alpha = 90^\\circ$) $\\Rightarrow \\rho = \\delta$.",
    "optionNotes": {
      "a": "Incorrect — swaps $\\alpha$ and $\\delta$; if $\\alpha = 90^\\circ$, $\\tan 90^\\circ = \\infty$, which fails.",
      "b": "Correct — $\\tan \\rho = \\tan \\delta \\sin \\alpha$ satisfies both $\\alpha = 0^\\circ \\Rightarrow \\rho = 0^\\circ$ and $\\alpha = 90^\\circ \\Rightarrow \\rho = \\delta$.",
      "c": "Incorrect — uses addition instead of multiplication.",
      "d": "Incorrect — uses addition and swaps the angles."
    }
  },
  {
    "year": 2020,
    "no": 18,
    "type": "mcq",
    "tags": [
      "Mohr Circle",
      "Coulomb Failure",
      "Stress"
    ],
    "q": "Consider the following regarding the Mohr stress envelope: $\\tau_0$ is the cohesive strength of the rock, $\\phi$ is the angle of internal friction, $n$ is the normal stress across the plane, and $\\tau$ is the shear strength on the failure plane. The curve of the Mohr envelope is determined by which one of the following equations?",
    "options": {
      "a": "$\\tau = \\tau_0 + 2n \\tan \\phi$",
      "b": "$\\tau = \\tau_0 - 2n \\tan \\phi$",
      "c": "$\\tau = \\tau_0 + n \\tan \\phi$",
      "d": "$\\tau = \\tau_0 - n \\tan \\phi$"
    },
    "ans": "c",
    "summary": "The linear Mohr–Coulomb failure criterion is $\\tau = \\tau_0 + \\sigma_n \\tan \\phi$ (here $\\tau = \\tau_0 + n \\tan \\phi$): increasing compressive normal stress $n$ increases frictional resistance, raising the shear stress $\\tau$ required for failure.",
    "optionNotes": {
      "a": "Incorrect — has an extraneous factor of 2 in front of $n \\tan \\phi$.",
      "b": "Incorrect — wrong sign and extraneous factor of 2.",
      "c": "Correct — exact Mohr–Coulomb failure equation where $\\mu = \\tan \\phi$ is the coefficient of internal friction.",
      "d": "Incorrect — minus sign would imply compressive normal stress weakens the rock, the opposite of reality."
    }
  },
  {
    "year": 2020,
    "no": 19,
    "type": "mcq",
    "tags": [
      "Deformation Mechanisms",
      "Crystal Lattice"
    ],
    "q": "The space lattice of a mineral is:",
    "options": {
      "a": "An assemblage of atoms that is constantly repeated to form a mineral",
      "b": "A glide plane parallel to which there are a number of additional planes along which gliding takes place",
      "c": "A position of a mineral in terms of its resistance towards failure",
      "d": "A position of a mineral before plastic deformation and recrystallization"
    },
    "ans": "a",
    "summary": "A space lattice is the regular 3D periodic array of points representing identical atomic motifs (unit cells) repeated continuously throughout a crystalline mineral.",
    "optionNotes": {
      "a": "Correct — periodic 3D repeating atomic arrangement that builds the crystal structure.",
      "b": "Incorrect — describes a crystallographic slip/glide plane (translation gliding), which is just one plane inside the lattice.",
      "c": "Incorrect — describes mechanical strength/competency, not the space lattice.",
      "d": "Incorrect — does not define a crystal space lattice."
    }
  },
  {
    "year": 2020,
    "no": 20,
    "type": "mcq",
    "tags": [
      "Tectonite",
      "Fabrics",
      "Structural Petrology"
    ],
    "q": "A tectonite is:",
    "options": {
      "a": "A recrystallized rock without any change in shape and orientation of grains",
      "b": "A rock showing an imperfection in crystal structure resulting in reorientation of rock in terms of volume not in structure",
      "c": "A rock that results from the accumulation of many separate components each of which moved into place independently of its neighbors",
      "d": "A deformed rock, the fabric of which is due to the systematic movement of the individual units under a common external force"
    },
    "ans": "d",
    "summary": "Sander (1930) defined a tectonite as a deformed rock whose fabric (S-tectonite, L-tectonite, or L-S tectonite) reflects coordinated, systematic solid-state movement of its constituent mineral grains under a common tectonic stress field.",
    "optionNotes": {
      "a": "Incorrect — static recrystallization with no preferred orientation produces a granoblastic/hornfelsic (non-tectonite) fabric.",
      "b": "Incorrect — vague and incorrect; tectonites are defined by strong structural preferred orientation.",
      "c": "Incorrect — independent accumulation of grains describes a depositional/primary sedimentary fabric (non-tectonite).",
      "d": "Correct — classic Sander/Billings definition of a tectonite."
    }
  },
  {
    "year": 2020,
    "no": 21,
    "type": "mcq",
    "tags": [
      "Geological Maps",
      "Outcrop Pattern",
      "Rule of V"
    ],
    "q": "The topography has no control on the outcrop pattern of vertical beds, whereas the top and bottom of a vertical bed will appear on the map as:",
    "options": {
      "a": "Vertical lines perpendicular to the bed",
      "b": "Vertical lines parallel to the dip direction",
      "c": "Straight lines parallel to the strike of the bed",
      "d": "Straight lines perpendicular to the bed"
    },
    "ans": "c",
    "summary": "Because a vertical plane ($90^\\circ$ dip) intersects any topographic surface—hills, valleys, or flat plains—along the same horizontal projection, its upper and lower contacts always trace straight parallel lines directly along the bed's STRIKE.",
    "optionNotes": {
      "a": "Incorrect — map traces are not perpendicular to the bed.",
      "b": "Incorrect — vertical beds have no horizontal dip direction.",
      "c": "Correct — contacts of vertical beds cut straight across contours as parallel lines aligned with strike.",
      "d": "Incorrect — contacts run parallel to strike, not perpendicular to the bed."
    }
  },
  {
    "year": 2020,
    "no": 22,
    "type": "mcq",
    "tags": [
      "Geological Maps",
      "Rule of V"
    ],
    "q": "In the Rule of V's, the outcrop pattern of beds that dip:",
    "options": {
      "a": "Downstream at an angle greater than the stream gradient forms a V, the apex of which points downstream",
      "b": "Downstream at an angle greater than the stream gradient forms a V, the apex of which points upstream",
      "c": "Downstream at an angle smaller than the stream gradient forms a V, the apex of which points downstream",
      "d": "Downstream at an angle smaller than the stream gradient forms a V, the apex of which points upstream"
    },
    "ans": "a",
    "note": "Note: Both (a) and (d) are true under the Rule of V's; UPSC official key marks (a).",
    "summary": "Rule of V's across valleys: Dip upstream → V points UPSTREAM; Dip downstream STEEPER than stream gradient → V points DOWNSTREAM (a); Dip downstream GENTLER than stream gradient → V points UPSTREAM (d).",
    "optionNotes": {
      "a": "Correct (UPSC Key) — when bed dip > valley gradient in the downstream direction, the outcrop V points downstream.",
      "b": "Incorrect — steep downstream dip points downstream, not upstream.",
      "c": "Incorrect — gentle downstream dip (< stream gradient) actually points UPSTREAM.",
      "d": "Note — geometrically this statement is also true (gentle downstream dip < valley gradient produces an upstream-pointing V, tested again in 2021 Q#22!), though UPSC 2020 keyed (a) as the primary rule."
    }
  },
  {
    "year": 2020,
    "no": 23,
    "type": "mcq",
    "tags": [
      "Stereonet",
      "Pi Diagram"
    ],
    "q": "In Pi diagrams, the projections of the poles which are perpendicular to a horizontal plane will coincide:",
    "options": {
      "a": "With the poles diametrically opposite",
      "b": "At the N-E quadrant of the net",
      "c": "With the center of the projection",
      "d": "At the S-W quadrant of the net"
    },
    "ans": "c",
    "summary": "A pole to a plane is the line perpendicular to it. The line perpendicular to a HORIZONTAL plane (dip $= 0^\\circ$) is VERTICAL (plunge $= 90^\\circ$), which plots right at the exact CENTER of the stereonet.",
    "optionNotes": {
      "a": "Incorrect — diametrically opposite points on the primitive circle represent poles to VERTICAL planes (horizontal lines).",
      "b": "Incorrect — the NE quadrant holds poles to SW-dipping inclined planes.",
      "c": "Correct — pole to a horizontal plane is vertical ($90^\\circ$ plunge) $\\Rightarrow$ center of the stereonet.",
      "d": "Incorrect — the SW quadrant holds poles to NE-dipping inclined planes."
    }
  },
  {
    "year": 2021,
    "no": 13,
    "type": "mcq",
    "tags": [
      "Strain",
      "Angular Shear"
    ],
    "q": "The angular shear in a deformed rock body is described as:",
    "options": {
      "a": "Total degree of deflection of two lines which were originally at a certain angle before deformation",
      "b": "Angular relationship between alignments of two points changed after a distortion deformation",
      "c": "The degree to which two originally perpendicular lines are deflected from $90^\\circ$",
      "d": "The angle change between two parallel lines after deformation"
    },
    "ans": "c",
    "summary": "Angular shear ($\\psi$) is strictly the change in angle between two material lines that were originally PERPENDICULAR ($90^\\circ$) before deformation; shear strain is $\\gamma = \\tan \\psi$.",
    "optionNotes": {
      "a": "Incorrect — the two reference lines must specifically start at $90^\\circ$, not just any arbitrary angle.",
      "b": "Incorrect — vague wording; angular shear specifically measures departure from orthogonality ($90^\\circ$).",
      "c": "Correct — $\\psi = 90^\\circ - \\theta'$, the deflection of two originally orthogonal lines from $90^\\circ$.",
      "d": "Incorrect — under homogeneous deformation, parallel lines remain parallel ($0^\\circ$ angle change)."
    }
  },
  {
    "year": 2021,
    "no": 14,
    "type": "mcq",
    "tags": [
      "Rheology",
      "Creep",
      "Formulas"
    ],
    "q": "The appropriate mathematical expression for total strain ($S$) in creep is (where $S$ = total strain, $t$ = time, $A, B, C$ are constants, $D$ = strain during tertiary creep):",
    "options": {
      "a": "$S = A + B \\log t - Ct - D$",
      "b": "$S = A + B \\log t + Ct - D$",
      "c": "$S = A - B \\log t + Ct + D$",
      "d": "$S = A + B \\log t + Ct + D$"
    },
    "ans": "d",
    "summary": "Total creep strain sums four positive contributions: $S = A$ (instantaneous elastic strain) $+ B \\log t$ (primary/transient logarithmic creep) $+ Ct$ (secondary/steady-state linear creep) $+ D$ (tertiary/accelerating creep leading to rupture).",
    "optionNotes": {
      "a": "Incorrect — subtracts steady-state and tertiary creep strains.",
      "b": "Incorrect — subtracts tertiary creep strain $D$.",
      "c": "Incorrect — subtracts primary logarithmic creep $B \\log t$.",
      "d": "Correct — classic creep equation summing elastic ($A$), primary ($B \\log t$), secondary ($Ct$), and tertiary ($D$) strains."
    }
  },
  {
    "year": 2021,
    "no": 15,
    "type": "mcq",
    "tags": [
      "Folds",
      "Ramsay Classification",
      "Dip Isogons"
    ],
    "q": "Class-1 folds are distinguished by:",
    "options": {
      "a": "Dip isogons that converge downward, signifying that the curvature of the outer arc is less than that of the inner arc",
      "b": "Parallel folds with curvatures of the outer arc and inner arc of the fold being identical",
      "c": "Folds marked by dip isogons that diverge downward as outer arc curvature exceeds inner arc curvature",
      "d": "Folds marked by modest thickening on the hinge and modest thinning on the limbs"
    },
    "ans": "a",
    "summary": "In Ramsay's (1967) dip-isogon fold classification: Class 1 = dip isogons CONVERGE toward the inner arc (inner arc curvature > outer arc curvature); Class 2 (similar) = parallel isogons (equal curvature); Class 3 = DIVERGING isogons (outer arc curvature > inner arc curvature).",
    "optionNotes": {
      "a": "Correct — converging dip isogons toward the core/inner arc (including subclasses 1A, 1B parallel, and 1C) define Class 1.",
      "b": "Incorrect — equal inner and outer arc curvatures define Class 2 (similar) folds, NOT parallel (Class 1B) folds.",
      "c": "Incorrect — diverging dip isogons define Class 3 folds.",
      "d": "Incorrect — describes Class 1C specifically, whereas Class 1A actually has thinned hinges and thickened limbs."
    }
  },
  {
    "year": 2021,
    "no": 16,
    "type": "mcq",
    "tags": [
      "Faults",
      "Throw"
    ],
    "q": "'Throw' in a fault is defined as:",
    "options": {
      "a": "Angle between the fault plane and a horizontal plane",
      "b": "Angle between strike of a fault plane and strike of regional structure",
      "c": "Angle between fault plane and a vertical plane",
      "d": "Thickness of stratigraphic interval between two beds that are brought into contact by faulting"
    },
    "ans": "d",
    "summary": "While geometric throw is the vertical component of dip separation, 'stratigraphic throw' (Billings) is defined as the stratigraphic thickness between two horizons brought into direct juxtaposition across a fault—the only valid fault-throw option listed here.",
    "optionNotes": {
      "a": "Incorrect — angle between a fault plane and horizontal is the DIP of the fault.",
      "b": "Incorrect — describes the trend obliquity, not throw.",
      "c": "Incorrect — angle between a fault plane and vertical is the HADE of the fault.",
      "d": "Correct — exact Billings definition of stratigraphic throw."
    }
  },
  {
    "year": 2021,
    "no": 17,
    "type": "mcq",
    "tags": [
      "Folds",
      "Folding Mechanisms"
    ],
    "q": "Which of the following types of folds are classified on the basis of mechanism of folding?",
    "options": {
      "a": "Flexure-slip folds",
      "b": "Plunging and reclined folds",
      "c": "Symmetrical and recumbent folds",
      "d": "Parallel and similar folds"
    },
    "ans": "a",
    "summary": "Genetic/mechanical fold classification groups folds by deformation mechanism: flexural-slip (bedding-parallel slip), flexural-flow, passive-slip (shear), and passive-flow folds.",
    "optionNotes": {
      "a": "Correct — flexural-slip folding is a mechanical/kinematic folding mechanism (like bending a deck of cards).",
      "b": "Incorrect — plunging and reclined folds are classified by fold-axis and axial-plane ORIENTATION (Fleuty's geometric scheme).",
      "c": "Incorrect — symmetrical and recumbent folds are geometric attitude/symmetry classes.",
      "d": "Incorrect — parallel (Class 1B) and similar (Class 2) folds are classified by layer-thickness GEOMETRY (Ramsay)."
    }
  },
  {
    "year": 2021,
    "no": 18,
    "type": "mcq",
    "tags": [
      "Faults",
      "Extensional Tectonics",
      "Geomorphology"
    ],
    "q": "The assembly of tilted blocks, half grabens, grabens and horsts is called:",
    "options": {
      "a": "Strike-slip landscape",
      "b": "Pull-apart basins landscape",
      "c": "Fault-block landscape",
      "d": "Gully landscape"
    },
    "ans": "c",
    "summary": "Crustal extension along normal faults breaks the upper crust into uplifted horsts, down-dropped grabens, half-grabens, and rotated domino fault blocks—collectively termed a fault-block landscape (e.g., Basin and Range Province, USA).",
    "optionNotes": {
      "a": "Incorrect — strike-slip landscapes feature linear rift valleys, offset streams, shutter ridges, and sag ponds.",
      "b": "Incorrect — pull-apart basins are localized rhombochasms at releasing bends of strike-slip faults.",
      "c": "Correct — horsts, grabens, half-grabens, and tilted fault blocks define classic fault-block terrain.",
      "d": "Incorrect — gullies are fluvial badland erosional channels, not tectonic fault blocks."
    }
  },
  {
    "year": 2021,
    "no": 19,
    "type": "mcq",
    "tags": [
      "Mohr Circle",
      "Stress"
    ],
    "q": "The value of normal stress ($\\sigma_N$) and shear stress ($\\sigma_S$) on each fault plane in the Mohr envelope of failure is reflected by:",
    "options": {
      "a": "The coordinates of the point making the intersection of each circle with its radius",
      "b": "The tangential reflection of each circle with the X-axis",
      "c": "The coordinates of the point making the intersection with its applied stress",
      "d": "The tangential projection of $\\sigma_1$ with applied stress along the Y-axis"
    },
    "ans": "a",
    "summary": "On a Mohr diagram, a radius drawn at angle $2\\theta$ from the $\\sigma_1$ end of the horizontal axis intersects the Mohr circle at a point whose Cartesian coordinates $(\\sigma_N, \\sigma_S)$ give the exact normal and shear stresses on that plane.",
    "optionNotes": {
      "a": "Correct — every point on the Mohr circle circumference (where the $2\\theta$ radius meets the circle) has coordinates $(\\sigma_N, \\sigma_S)$.",
      "b": "Incorrect — the circle intersects (not reflects tangentially with) the X-axis at $\\sigma_1$ and $\\sigma_3$ where $\\sigma_S = 0$.",
      "c": "Incorrect — does not describe the geometric construction of $(\\sigma_N, \\sigma_S)$ on a Mohr circle.",
      "d": "Incorrect — $\\sigma_1$ lies on the horizontal X-axis ($\\sigma_S = 0$), not projected along the Y-axis."
    }
  },
  {
    "year": 2021,
    "no": 20,
    "type": "mcq",
    "tags": [
      "Deformation Mechanisms",
      "Pressure Solution",
      "Riecke Principle"
    ],
    "q": "Riecke's principle of recrystallization for plastic deformation is expressed as:",
    "options": {
      "a": "The rock crystallized according to orientation of its glide plane",
      "b": "The intergranular recrystallization takes place because of intergranular displacement between individual grains",
      "c": "The preferred orientation in rocks is the product of guided recrystallization under high confining pressure and temperature",
      "d": "The solution in the pore spaces of the rocks dissolves that portion of the crystal under greatest stress and precipitates on the portion under least stress"
    },
    "ans": "d",
    "summary": "Riecke's principle is the thermodynamic basis of pressure solution (dissolution–precipitation creep): high normal stress raises chemical potential/solubility, dissolving crystal faces facing $\\sigma_1$ and reprecipitating material in low-stress pressure shadows facing $\\sigma_3$.",
    "optionNotes": {
      "a": "Incorrect — describes crystallographic slip/glide, not Riecke's solution-transfer principle.",
      "b": "Incorrect — describes grain-boundary sliding / cataclasis, not Riecke's principle.",
      "c": "Incorrect — vague; fails to state the stress-controlled dissolution–precipitation mechanism.",
      "d": "Correct — exact statement of Riecke's principle (dissolution at maximum stress $\\sigma_1$, precipitation at minimum stress $\\sigma_3$)."
    }
  },
  {
    "year": 2021,
    "no": 21,
    "type": "mcq",
    "tags": [
      "Deformation Mechanisms",
      "Cataclastic Flow",
      "Brittle"
    ],
    "q": "Cataclastic flow is the result of:",
    "options": {
      "a": "Dislocation by pressure solution",
      "b": "Displacement along dislocation planes",
      "c": "Flow along crystallographic planes of weakness",
      "d": "Frictional sliding along interconnected microcracks"
    },
    "ans": "d",
    "summary": "Cataclastic flow is macroscopically ductile-looking deformation achieved microscopically by brittle grain crushing (microfracturing), grain rotation, and frictional sliding along interconnected microcracks at shallow crustal depths.",
    "optionNotes": {
      "a": "Incorrect — pressure solution is diffusive mass transfer (wet chemical creep), not brittle cataclasis.",
      "b": "Incorrect — movement of crystal dislocations is intracrystalline plasticity (dislocation glide/creep).",
      "c": "Incorrect — crystallographic slip is plastic/crystal-plastic deformation, not cataclastic flow.",
      "d": "Correct — brittle microcracking plus frictional sliding and rotation of angular grain fragments."
    }
  },
  {
    "year": 2021,
    "no": 22,
    "type": "mcq",
    "tags": [
      "Geological Maps",
      "Rule of V"
    ],
    "q": "The outcrop pattern of beds that dip downstream at an angle less than the gradient of the stream forms a 'V' which points:",
    "options": {
      "a": "In upstream direction",
      "b": "In downstream direction",
      "c": "Perpendicular to the direction of river flow",
      "d": "In strike direction of the beds parallel to flow of river"
    },
    "ans": "a",
    "summary": "When a bed dips downstream MORE GENTLY than the valley floor slopes, the stream cuts downward through the bed going downstream—so the outcrop V points UPSTREAM (same sense as horizontal beds, which are the $0^\\circ$ limit).",
    "optionNotes": {
      "a": "Correct — downstream dip < stream gradient produces a V pointing UPSTREAM.",
      "b": "Incorrect — downstream-pointing V requires downstream dip GREATER than stream gradient.",
      "c": "Incorrect — V apexes point parallel to the valley axis (upstream or downstream), never perpendicular.",
      "d": "Incorrect — straight lines across the valley occur only for vertical beds ($90^\\circ$ dip)."
    }
  },
  {
    "year": 2021,
    "no": 23,
    "type": "mcq",
    "tags": [
      "Structure Contours",
      "Geological Maps",
      "Homocline"
    ],
    "q": "In a structural contour map, 'homoclines' are distinguished by:",
    "options": {
      "a": "Inclined contour lines that cross-cut a bedding plane with regular elevation interval",
      "b": "Subparallel contour lines that steadily decrease or increase in elevation value across the face of the map",
      "c": "Subparallel contour lines that always run orthogonal to the bedding planes",
      "d": "Parallel contour lines that also run parallel to the bedding planes"
    },
    "ans": "b",
    "summary": "A homocline is a sequence of strata dipping uniformly in one direction; on a structure contour map, this appears as evenly spaced, parallel/subparallel strike lines whose elevation steadily increases or decreases in the dip direction.",
    "optionNotes": {
      "a": "Incorrect — structure contours are horizontal elevation lines on a single stratigraphic horizon, not inclined lines cross-cutting bedding.",
      "b": "Correct — subparallel, steadily ascending/descending elevation contours indicate uniform unidirectional dip (homocline).",
      "c": "Incorrect — structure contours run PARALLEL to strike (contained within the bedding plane), not orthogonal to bedding.",
      "d": "Incorrect — lacks the essential monotonic increase/decrease in elevation that distinguishes a dipping homocline from a flat/folded surface."
    }
  },
  {
    "year": 2021,
    "no": 24,
    "type": "mcq",
    "tags": [
      "Lineation",
      "Rake",
      "Pitch",
      "Attitude"
    ],
    "q": "Rake can be defined as:",
    "options": {
      "a": "Geometrical relationship between the plane in which a line is found with respect to regional structures",
      "b": "Angle between the plane and horizontal datum line",
      "c": "Angle between a line and the strike line of the plane which contains that line",
      "d": "Angle between a line and a plane"
    },
    "ans": "c",
    "summary": "Rake (also called pitch) is the acute angle ($0^\\circ$–$90^\\circ$) measured IN THE PLANE between a linear feature (e.g., slickenline, mineral lineation) and the horizontal STRIKE line of that plane.",
    "optionNotes": {
      "a": "Incorrect — vague and unrelated to the exact angular definition of rake.",
      "b": "Incorrect — angle between a plane and a horizontal plane is DIP, not rake.",
      "c": "Correct — exact definition of rake/pitch (measured inside the containing plane from its strike line).",
      "d": "Incorrect — rake is measured for a line lying *within* the plane, not intersecting the plane at an angle."
    }
  },
  {
    "year": 2022,
    "no": 13,
    "type": "mcq",
    "tags": [
      "Rheology",
      "Elasticity",
      "Plasticity"
    ],
    "q": "Which one of the following statements regarding deformation is not correct?",
    "options": {
      "a": "If the stress is withdrawn, the body returns to its original shape and size, then the deformation is called elastic.",
      "b": "If the elastic limit is exceeded, the body does not return to its original shape and size.",
      "c": "Ductile substances are those that undergo a large plastic deformation before rupture.",
      "d": "In case of plastic deformation, the stress does not exceed the elastic limit."
    },
    "ans": "d",
    "summary": "Plastic (permanent) deformation begins ONLY AFTER applied stress exceeds the yield strength / elastic limit—making (d) directly false.",
    "optionNotes": {
      "a": "Correct statement — elastic strain is fully recoverable upon unloading.",
      "b": "Correct statement — exceeding the elastic limit introduces permanent (plastic/brittle) strain.",
      "c": "Correct statement — ductility is defined by extensive permanent/plastic strain prior to failure.",
      "d": "NOT correct (Answer) — plastic deformation requires stress to EXCEED the elastic limit (yield strength)."
    }
  },
  {
    "year": 2022,
    "no": 14,
    "type": "statement",
    "tags": [
      "Strain",
      "Homogeneous Deformation",
      "Flinn Diagram"
    ],
    "q": "Consider the following statements regarding types of homogeneous deformation:",
    "statements": [
      "Constriction is a pure triaxial strain that deforms a cube of material into an elongate rectangular prism for which one dimension of the cube is lengthened and the other two dimensions are shortened.",
      "Uniform dilation is a pure volumetric strain with change in the shape of the deforming body.",
      "Flattening is a pure uniaxial strain that deforms a cube of material into a plate-like rectangular prism."
    ],
    "promptTail": "Which of the statements given above is/are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "1 only",
      "c": "2 and 3 only",
      "d": "1, 2 and 3"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Constriction (prolate / cigar strain, $X > Y = Z$) stretches one axis while shortening the other two axes equally (a triaxial strain state)."
      },
      {
        "truth": false,
        "reason": "Uniform (isotropic) dilation changes VOLUME equally in all directions with ZERO change in shape (a cube stays a cube)."
      },
      {
        "truth": false,
        "reason": "Flattening (oblate / pancake strain, $X = Y > Z$) shortens one axis while extending TWO perpendicular axes—making it a TRIAXIAL (not pure uniaxial) strain."
      }
    ],
    "summary": "Only Statement 1 is correct: uniform dilation preserves shape (2 false), and flattening is triaxial rather than uniaxial (3 false).",
    "optionNotes": {
      "a": "Incorrect — Statement 2 is false (uniform dilation involves NO shape change).",
      "b": "Correct — only Statement 1 is strictly accurate.",
      "c": "Incorrect — both Statements 2 and 3 are false.",
      "d": "Incorrect — includes false Statements 2 and 3."
    }
  },
  {
    "year": 2022,
    "no": 15,
    "type": "match",
    "tags": [
      "Geological Maps",
      "Map Symbols"
    ],
    "q": "Match List-I (Attitude of structure) with List-II (Map symbol) and select the correct answer using the code given below the Lists:",
    "media": {
      "src": "assets/gsi/2022_str_15.webp"
    },
    "list1Title": "List-I (Attitude of Structure)",
    "list2Title": "List-II (Map Symbol)",
    "list1": {
      "A": "Horizontal joint",
      "B": "Horizontal lineation trending NE",
      "C": "Vertical lineation",
      "D": "Horizontal foliation with horizontal lineation trending N45°W"
    },
    "list2": {
      "1": "Crossed circle with double-headed diagonal arrow (NW–SE)",
      "2": "Solid black diamond / dot-in-circle",
      "3": "Double-headed arrow pointing NE–SW",
      "4": "Crosshair / plus symbol"
    },
    "options": {
      "a": "A-1, B-3, C-2, D-4",
      "b": "A-4, B-3, C-2, D-1",
      "c": "A-4, B-2, C-3, D-1",
      "d": "A-1, B-2, C-3, D-4"
    },
    "ans": "b",
    "pairNotes": {
      "A": "Horizontal planar joint is shown by a crosshair / plus symbol (4).",
      "B": "Horizontal lineation (0° plunge) trending NE is a double-headed arrow pointing NE–SW (3).",
      "C": "Vertical lineation (90° plunge) is represented by a solid black diamond / vertical point symbol (2).",
      "D": "Horizontal foliation (crossed circle) combined with NW–SE horizontal lineation (double-headed NW–SE arrow) is symbol (1)."
    },
    "summary": "Standard structural map symbols: A-4, B-3, C-2, D-1.",
    "optionNotes": {
      "a": "Incorrect — swaps A and D.",
      "b": "Correct — exact standard symbol match A-4, B-3, C-2, D-1.",
      "c": "Incorrect — swaps B (horizontal lineation) and C (vertical lineation).",
      "d": "Incorrect — mismatches all four symbols."
    }
  },
  {
    "year": 2022,
    "no": 16,
    "type": "mcq",
    "tags": [
      "Fabrics",
      "Lineation",
      "Foliation"
    ],
    "q": "Which one of the following statements regarding fabrics is not correct?",
    "options": {
      "a": "Linear fabric is characterized by elongate elements without a preferred orientation.",
      "b": "Planar fabric contains tabular or platy minerals or flat objects with common orientation.",
      "c": "Random fabric shows no preferred orientation of its elements.",
      "d": "Sedimentary and magmatic fabrics are also called primary fabrics."
    },
    "ans": "a",
    "summary": "A linear fabric (L-fabric / lineation) requires elongate mineral grains or clasts aligned WITH a strong parallel preferred orientation—without preferred orientation, the fabric is simply random.",
    "optionNotes": {
      "a": "NOT correct (Answer) — linear fabric MUST have a strong preferred parallel orientation of elongate elements.",
      "b": "Correct statement — planar fabric (S-fabric / foliation) consists of aligned tabular/platy grains.",
      "c": "Correct statement — random (isotropic) fabric lacks any preferred alignment.",
      "d": "Correct statement — fabrics formed during deposition or magmatic crystallization are primary fabrics (vs secondary tectonic fabrics)."
    }
  },
  {
    "year": 2022,
    "no": 17,
    "type": "mcq",
    "tags": [
      "Faults",
      "Strike-Slip",
      "Wrench Fault"
    ],
    "q": "A fault in which the displacement is essentially parallel to the strike of the fault is:",
    "options": {
      "a": "Detachment fault",
      "b": "Wrench fault",
      "c": "Peripheral fault",
      "d": "Apparent normal fault"
    },
    "ans": "b",
    "summary": "A wrench fault (strike-slip / transcurrent / tear fault) is a high-angle fault whose net slip vector is essentially horizontal and parallel to the fault's strike.",
    "optionNotes": {
      "a": "Incorrect — a detachment fault is a regional, very low-angle extensional normal fault (dip-slip).",
      "b": "Correct — wrench fault = steep strike-slip fault with horizontal strike-parallel displacement.",
      "c": "Incorrect — peripheral faults are arcuate/ring faults bounding circular intrusions or salt domes (typically dip-slip).",
      "d": "Incorrect — apparent normal fault describes an apparent dip-slip offset seen in cross-section, not true strike-parallel slip."
    }
  },
  {
    "year": 2022,
    "no": 18,
    "type": "statement",
    "tags": [
      "Folds",
      "Ramsay Classification"
    ],
    "q": "Consider the following statements regarding Ramsay's classification of folds:",
    "statements": [
      "Folds can be classified using three geometric parameters which are defined relative to a given pair of parallel lines that are tangent to inner (concave) and outer (convex) surfaces of the folded layers.",
      "The orthogonal thickness $t_\\alpha$ is the perpendicular distance between two parallel tangents.",
      "The axial trace thickness $T_\\alpha$ is the distance between the two tangents measured perpendicular to the axial surface."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "2 and 3 only",
      "b": "1 and 3 only",
      "c": "1 and 2 only",
      "d": "1, 2 and 3"
    },
    "ans": "c",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Ramsay (1967) uses dip isogons, normalized orthogonal thickness ($t'_\\alpha = t_\\alpha / t_0$), and normalized axial-surface thickness ($T'_\\alpha = T_\\alpha / T_0$) defined between parallel tangents at dip angle $\\alpha$."
      },
      {
        "truth": true,
        "reason": "Orthogonal thickness $t_\\alpha$ is measured perpendicular to the two parallel tangents."
      },
      {
        "truth": false,
        "reason": "Axial-trace thickness $T_\\alpha$ is measured PARALLEL to the axial surface—NOT perpendicular to it! ($T_\\alpha = t_\\alpha / \\cos \\alpha$)."
      }
    ],
    "summary": "Statements 1 and 2 are accurate; Statement 3 is the classic trap—$T_\\alpha$ is measured PARALLEL to the axial surface, not perpendicular.",
    "optionNotes": {
      "a": "Incorrect — Statement 3 is false and Statement 1 is omitted.",
      "b": "Incorrect — Statement 3 is false.",
      "c": "Correct — Statements 1 and 2 are true; Statement 3 reverses parallel/perpendicular.",
      "d": "Incorrect — includes false Statement 3."
    }
  },
  {
    "year": 2022,
    "no": 19,
    "type": "mcq",
    "tags": [
      "Mohr Circle",
      "Stress"
    ],
    "q": "The diagram on a Cartesian plane in which the horizontal and vertical axes represent the normal stress ($\\sigma_n$) and shear stress ($\\sigma_s$) respectively, acting on a plane through a point, is called:",
    "options": {
      "a": "Mohr diagram",
      "b": "Phase diagram",
      "c": "QAPF diagram",
      "d": "TAS diagram"
    },
    "ans": "a",
    "summary": "The Mohr stress diagram plots normal stress ($\\sigma_n$) on the abscissa (X-axis) and shear stress ($\\sigma_s$ or $\\tau$) on the ordinate (Y-axis).",
    "optionNotes": {
      "a": "Correct — Cartesian plot of $\\sigma_s$ vs $\\sigma_n$ representing stress states on all planes through a point.",
      "b": "Incorrect — phase diagrams plot mineral/melt stability fields in $P$–$T$–$X$ space.",
      "c": "Incorrect — QAPF is the IUGS modal classification diagram for plutonic/volcanic igneous rocks.",
      "d": "Incorrect — TAS plots Total Alkalis ($\\text{Na}_2\\text{O}+\\text{K}_2\\text{O}$) vs $\\text{SiO}_2$ for volcanic rocks."
    }
  },
  {
    "year": 2022,
    "no": 20,
    "type": "statement",
    "tags": [
      "Fractures",
      "Joints",
      "Brittle Deformation"
    ],
    "q": "Consider the following statements regarding types of fractures classified on the basis of the relative motion that occurs across the fracture surface during its formation:",
    "statements": [
      "The relative motion during propagation in extension fractures is perpendicular to the fracture walls.",
      "The relative motion during propagation in shear fractures is parallel to the fracture surface.",
      "The oblique extension fracture has components of displacement both perpendicular and parallel to the fracture surface."
    ],
    "promptTail": "Which of the statements given above is/are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "1 only",
      "c": "2 and 3 only",
      "d": "1, 2 and 3"
    },
    "ans": "d",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Mode I (extension/opening) fractures (joints, veins, dikes) open purely perpendicular to their walls."
      },
      {
        "truth": true,
        "reason": "Mode II/III (shear) fractures (faults) slip purely parallel to the fracture plane."
      },
      {
        "truth": true,
        "reason": "Hybrid / oblique extension fractures combine both opening (perpendicular) and shear (parallel) displacement components."
      }
    ],
    "summary": "All three statements match standard fracture mechanics (Fossen / Twiss & Moores).",
    "optionNotes": {
      "a": "Incorrect — omits true Statement 3 (hybrid/oblique extension fractures).",
      "b": "Incorrect — omits true Statements 2 and 3.",
      "c": "Incorrect — omits true Statement 1.",
      "d": "Correct — all 1, 2, and 3 are textbook definitions."
    }
  },
  {
    "year": 2022,
    "no": 21,
    "type": "mcq",
    "tags": [
      "Deformation Bands",
      "Brittle Deformation",
      "Cataclasis"
    ],
    "q": "Deformation bands in which mechanical grain breaking is significant are called:",
    "options": {
      "a": "Cataclastic bands",
      "b": "Dilation bands",
      "c": "Compaction bands",
      "d": "Phyllosilicate bands"
    },
    "ans": "a",
    "summary": "In Fossen's classification of deformation bands in porous sandstones, cataclastic bands are characterized by intense mechanical grain crushing/comminution (cataclasis), drastically reducing porosity and permeability.",
    "optionNotes": {
      "a": "Correct — cataclastic bands form by pervasive mechanical grain fracturing and crushing.",
      "b": "Incorrect — dilation bands form by grain rolling/disaggregation with local volume/porosity INCREASE (minimal grain breakage).",
      "c": "Incorrect — compaction bands involve pore collapse perpendicular to $\\sigma_1$ (kinematic class, not defined specifically by grain breakage).",
      "d": "Incorrect — phyllosilicate bands form in clay-rich sandstones (>10–15% clay) by mechanical smearing of platy clays without significant quartz grain crushing."
    }
  },
  {
    "year": 2022,
    "no": 22,
    "type": "mcq",
    "tags": [
      "Geological Maps",
      "Outcrop Pattern",
      "Horizontal Beds"
    ],
    "q": "Which one of the following statements regarding the outcrop pattern of horizontal strata is not correct?",
    "options": {
      "a": "The width of outcrop of a bed of uniform thickness is greatest where slopes are gentle.",
      "b": "The width of outcrop of a horizontal bed depends upon the thickness of the bed and upon the topography.",
      "c": "The outcrop of the top or bottom of a horizontal bed follows the topographic contours.",
      "d": "The width of outcrop of a bed of uniform thickness is maximum where the slopes are steep."
    },
    "ans": "d",
    "summary": "For a horizontal bed of thickness $t$ on a hill slope of angle $\\theta$, map outcrop width $w = t / \\tan \\theta$. On steep cliffs ($\\theta \\to 90^\\circ$), outcrop width is MINIMUM (approaching 0); on gentle slopes, outcrop width is MAXIMUM.",
    "optionNotes": {
      "a": "Correct statement — gentle slopes expose a broad map width ($w = t / \\tan \\theta$ is large when $\\theta$ is small).",
      "b": "Correct statement — horizontal outcrop width is controlled strictly by bed thickness $t$ and slope angle $\\theta$.",
      "c": "Correct statement — constant elevation contacts trace exact topographic contour lines.",
      "d": "NOT correct (Answer) — on steep slopes, outcrop width is MINIMUM (and zero on a vertical cliff), directly contradicting (a)."
    }
  },
  {
    "year": 2022,
    "no": 23,
    "type": "statement",
    "tags": [
      "Diapirs",
      "Salt Tectonics"
    ],
    "q": "Consider the following related to the range of physical properties of injected rocks in case of diapirs:",
    "statements": [
      "Solid rock that is thoroughly broken up and fractured with some liquid in the fractures",
      "A loose aggregate of particles, buoyed up by gases or liquids that could be derived from either magmatic or sedimentary sources",
      "Solid rock, which may have a small percentage of pore space and pore liquid"
    ],
    "promptTail": "Which of the above is/are not correct?",
    "options": {
      "a": "1 and 2",
      "b": "1 and 3",
      "c": "2 only",
      "d": "3 only"
    },
    "ans": "c",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Fractured solid rock lubricated by interstitial fluid can be injected diapirically (Billings)."
      },
      {
        "truth": false,
        "reason": "Per UPSC 2022 Official Key (Series A Q#23 = C), fluid/gas-buoyed loose particle aggregates (fluidized clastic dikes/pipes) are distinguished from solid-state ductile diapirs (like salt/gypsum/shale domes)."
      },
      {
        "truth": true,
        "reason": "Ductile solid rock (e.g., halite/evaporite/overpressured shale) with minor pore space and pore fluid is the classic diapiric rock type."
      }
    ],
    "summary": "UPSC 2022 Official Key marks (c) 2 only as not correct, distinguishing ductile/fractured solid diapirism (1, 3) from gas/liquid-buoyed fluidized particle injection (2).",
    "optionNotes": {
      "a": "Incorrect — Statement 1 is accepted as valid.",
      "b": "Incorrect — both 1 and 3 describe solid-rock diapiric material.",
      "c": "Correct (UPSC 2022 Official Key) — excludes loose gas/liquid-buoyed aggregates.",
      "d": "Incorrect — Statement 3 describes classic salt/shale diapirs."
    }
  },
  {
    "year": 2022,
    "no": 24,
    "type": "assertion",
    "tags": [
      "Stereonet",
      "Projections"
    ],
    "q": "Consider the following statements:",
    "statements": [
      "Stereographic projection differs from orthographic projection in a fundamental way.",
      "Orthographic projection preserves spatial relation among structures, whereas stereographic projection displays geometries and orientation of lines and planes without regard to spatial relation."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both Statement–1 and Statement–2 are true and Statement–2 is the correct explanation of Statement–1",
      "b": "Both Statement–1 and Statement–2 are true and Statement–2 is not the correct explanation of Statement–1",
      "c": "Statement–1 is true but Statement–2 is false",
      "d": "Statement–1 is false but Statement–2 is true"
    },
    "ans": "a",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Stereographic and orthographic projections serve fundamentally different geometric purposes in structural geology."
      },
      {
        "truth": true,
        "reason": "Orthographic projections (maps, cross-sections) preserve true geographic/spatial positions and distances, whereas stereographic projection translates every plane/line through the sphere's center, preserving ONLY angular orientations while discarding spatial location."
      }
    ],
    "summary": "Both statements are true, and Statement 2 gives the exact fundamental distinction stated in Statement 1.",
    "optionNotes": {
      "a": "Correct — Statement 2 explains the exact fundamental difference between orthographic (spatial) and stereographic (angular-only) projections.",
      "b": "Incorrect — Statement 2 directly explains Statement 1.",
      "c": "Incorrect — Statement 2 is true.",
      "d": "Incorrect — Statement 1 is true."
    }
  },
  {
    "year": 2023,
    "no": 13,
    "type": "mcq",
    "tags": [
      "Rheology",
      "Mechanical Models"
    ],
    "q": "Which material combines recoverable elastic strain and permanent deformation like a friction block and spring in series?",
    "options": {
      "a": "Visco-plastic (Bingham)",
      "b": "Firmo-viscous (Kelvin)",
      "c": "Visco-elastic (Maxwell)",
      "d": "Elastic-plastic (Prandtl)"
    },
    "ans": "d",
    "summary": "Mechanical rheological analogs: Spring (elastic) + Slider/Friction Block (plastic) in series = Elastic–plastic (Saint-Venant / Prandtl) body.",
    "optionNotes": {
      "a": "Incorrect — Bingham visco-plastic combines a friction block + dashpot in parallel (or with a spring for Bingham-Maxwell), introducing viscous time-dependent flow.",
      "b": "Incorrect — Kelvin–Voigt (firmo-viscous) places a spring and a dashpot in PARALLEL (delayed elastic recovery, no friction block).",
      "c": "Incorrect — Maxwell (visco-elastic) places a spring and a DASHPOT (not friction block) in series.",
      "d": "Correct — Prandtl (elastic–plastic) body = spring (recoverable elastic) + friction slider (permanent plastic yield) in series."
    }
  },
  {
    "year": 2023,
    "no": 14,
    "type": "match",
    "tags": [
      "Strain",
      "Deformation"
    ],
    "q": "Match List-I (Term) with List-II (Description) and select the correct answer using the code given below the Lists:",
    "list1Title": "List-I (Term)",
    "list2Title": "List-II (Description)",
    "list1": {
      "A": "Linear strain",
      "B": "Shear strain",
      "C": "Uniaxial strain",
      "D": "Pure strain"
    },
    "list2": {
      "1": "Characterized by having two of the principal stretches equal to one",
      "2": "Change in length parallel to a given coordinate",
      "3": "Change in shape by changes in angle(s)",
      "4": "Principal axes of strain are constant in orientation relative to reference coordinate system"
    },
    "options": {
      "a": "A-4, B-3, C-1, D-2",
      "b": "A-2, B-3, C-1, D-4",
      "c": "A-2, B-1, C-3, D-4",
      "d": "A-4, B-1, C-3, D-2"
    },
    "ans": "b",
    "pairNotes": {
      "A": "Linear (longitudinal) strain measures fractional change in length along a coordinate direction (2).",
      "B": "Shear strain ($\\gamma = \\tan \\psi$) measures angular distortion / change in angles (3).",
      "C": "Uniaxial strain changes length along ONE principal axis while the other two principal stretches stay unchanged ($S_2 = S_3 = 1$) (1).",
      "D": "Pure (coaxial / irrotational) strain keeps the principal strain axes fixed in orientation relative to the reference frame (4)."
    },
    "summary": "A-2 (Linear), B-3 (Shear), C-1 (Uniaxial), D-4 (Pure strain).",
    "optionNotes": {
      "a": "Incorrect — swaps linear strain and pure strain.",
      "b": "Correct — exact match A-2, B-3, C-1, D-4.",
      "c": "Incorrect — swaps shear strain and uniaxial strain.",
      "d": "Incorrect — mismatches all four pairs."
    }
  },
  {
    "year": 2023,
    "no": 15,
    "type": "mcq",
    "tags": [
      "Folds",
      "Rootless Folds",
      "Transposition"
    ],
    "q": "Folds in which the hinge zones are completely detached from the limbs are called:",
    "options": {
      "a": "Intrafolial folds",
      "b": "Rootless folds",
      "c": "Concentric folds",
      "d": "Chevron folds"
    },
    "ans": "b",
    "summary": "During intense transposition and shearing in high-strain metamorphic terrains, fold limbs are thinned and sheared away completely, leaving isolated, detached fold hinges floating in the foliation—called rootless folds.",
    "optionNotes": {
      "a": "Incorrect — intrafolial folds are tight/isoclinal folds confined between parallel foliation surfaces, whose limbs may still be intact.",
      "b": "Correct — rootless folds have completely sheared-off limbs, leaving isolated detached hinges.",
      "c": "Incorrect — concentric (parallel) folds maintain constant orthogonal layer thickness with intact limbs.",
      "d": "Incorrect — chevron folds have straight limbs and sharp angular hinges."
    }
  },
  {
    "year": 2023,
    "no": 16,
    "type": "mcq",
    "tags": [
      "Lineation",
      "Mullion",
      "Competency"
    ],
    "q": "Which one of the following linear deformational structures is found restricted to the interface between a competent rock and an incompetent rock?",
    "options": {
      "a": "Slickenside",
      "b": "Mullion",
      "c": "Asperity",
      "d": "Intersection lineation"
    },
    "ans": "b",
    "summary": "Mullions are regular, columnar cuspate–lobate linear corrugations (rounded lobes of incompetent rock pointing into competent rock, sharp cusps pointing into incompetent rock) formed specifically along the interface between layers of high viscosity contrast.",
    "optionNotes": {
      "a": "Incorrect — slickensides occur on any brittle fault slip surface regardless of competence contrast.",
      "b": "Correct — mullions develop specifically at the boundary between a competent bed (e.g., sandstone/quartzite) and an incompetent bed (e.g., pelite/shale).",
      "c": "Incorrect — asperities are rough geometric lock-points on a fault plane.",
      "d": "Incorrect — intersection lineations form wherever any two planar fabrics (e.g., bedding and cleavage) intersect throughout a rock body."
    }
  },
  {
    "year": 2023,
    "no": 17,
    "type": "statement",
    "tags": [
      "Faults",
      "Listric Fault",
      "Strike-Slip"
    ],
    "q": "Consider the following statements regarding faults:",
    "statements": [
      "The terms 'ramps' and 'flats' are used for steep and sub-horizontal portions of any fault surface.",
      "Sinistral-sense strike-slip faults are also called right-lateral faults.",
      "Two separate normal faults dipping towards each other create a down-thrown block known as a graben.",
      "A fault that steepens downward is called a listric fault while downward-flattening faults are often called antilistric."
    ],
    "promptTail": "Which of the statements given above are not correct?",
    "options": {
      "a": "3 and 4",
      "b": "2 and 4",
      "c": "1 and 4",
      "d": "1, 2 and 3"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Ramps are steeper segments cutting across strata, and flats are sub-horizontal bedding-parallel segments."
      },
      {
        "truth": false,
        "reason": "Sinistral = LEFT-lateral (dextral = right-lateral). Statement 2 reverses this."
      },
      {
        "truth": true,
        "reason": "Two inward-dipping conjugate normal faults bound a subsided central graben."
      },
      {
        "truth": false,
        "reason": "A LISTRIC fault FLATTENS downward (concave-up, spoon-shaped), whereas an ANTILISTRIC fault STEEPENS downward (convex-up). Statement 4 reverses them!"
      }
    ],
    "summary": "Statements 2 and 4 are both inverted traps: sinistral = left-lateral, and listric = downward-flattening.",
    "optionNotes": {
      "a": "Incorrect — Statement 3 (graben) is true.",
      "b": "Correct — Statements 2 and 4 are NOT correct.",
      "c": "Incorrect — Statement 1 (ramps and flats) is true.",
      "d": "Incorrect — Statements 1 and 3 are true."
    }
  },
  {
    "year": 2023,
    "no": 18,
    "type": "mcq",
    "tags": [
      "Folds",
      "Neutral Fold",
      "Facing"
    ],
    "q": "A fold that arches sideways is termed as:",
    "options": {
      "a": "Anticlinal fold",
      "b": "Synclinal fold",
      "c": "Neutral fold",
      "d": "Antiformal fold"
    },
    "ans": "c",
    "summary": "A neutral fold (including vertical folds and recumbent folds) closes sideways in profile rather than upward (antiform) or downward (synform).",
    "optionNotes": {
      "a": "Incorrect — anticlines have older rocks in the core (typically arching upward if upright).",
      "b": "Incorrect — synclines have younger rocks in the core (typically troughing downward if upright).",
      "c": "Correct — neutral folds close/arch sideways (neither upward-closing antiform nor downward-closing synform).",
      "d": "Incorrect — antiforms specifically arch UPWARD."
    }
  },
  {
    "year": 2023,
    "no": 19,
    "type": "mcq",
    "tags": [
      "Stress",
      "Differential Stress"
    ],
    "q": "The difference between maximum and minimum principal stresses ($\\sigma_1 - \\sigma_3$) is called:",
    "options": {
      "a": "Hydrostatic stress",
      "b": "Deviatoric stress",
      "c": "Uniaxial stress",
      "d": "Differential stress"
    },
    "ans": "d",
    "summary": "Differential stress is simply $\\sigma_d = \\sigma_1 - \\sigma_3$ (which equals the diameter of the Mohr circle, also asked in 2026 Q#19!).",
    "optionNotes": {
      "a": "Incorrect — hydrostatic (isotropic) stress has $\\sigma_1 = \\sigma_2 = \\sigma_3$ (so $\\sigma_1 - \\sigma_3 = 0$).",
      "b": "Incorrect — deviatoric stress is total stress minus mean stress ($\\sigma_{ij} - \\sigma_m \\delta_{ij}$, tested in 2024 Q#14).",
      "c": "Incorrect — uniaxial stress has only one non-zero principal stress ($\\sigma_1 \\neq 0, \\sigma_2 = \\sigma_3 = 0$).",
      "d": "Correct — differential stress $= \\sigma_1 - \\sigma_3$."
    }
  },
  {
    "year": 2023,
    "no": 20,
    "type": "mcq",
    "tags": [
      "Fractures",
      "Rock Strength",
      "Brittle Deformation"
    ],
    "q": "Which one of the following statements regarding fracture is not correct?",
    "options": {
      "a": "Increasing confining pressure requires higher differential stress to fracture a rock.",
      "b": "Fracture initiation needs differential stress exceeding rock strength.",
      "c": "In the brittle regime, rock accumulates only elastic strain prior to fracturing.",
      "d": "Compressive strength of a rock is always less than its tensile strength."
    },
    "ans": "d",
    "summary": "Because rocks contain microscopic Griffith cracks that close under compression but pop open under tension, a rock's COMPRESSIVE strength is typically 8–15 times GREATER than its tensile strength—never less.",
    "optionNotes": {
      "a": "Correct statement — higher confining pressure pushes the Mohr circle rightward where the Coulomb failure envelope is wider, requiring larger $(\\sigma_1 - \\sigma_3)$.",
      "b": "Correct statement — brittle rupture occurs once the Mohr circle touches the failure envelope.",
      "c": "Correct statement — ideal brittle behavior stores purely elastic strain until sudden rupture.",
      "d": "NOT correct (Answer) — rocks are vastly STRONGER in compression than in tension (compressive strength $\\gg$ tensile strength)."
    }
  },
  {
    "year": 2023,
    "no": 21,
    "type": "mcq",
    "tags": [
      "Joints",
      "Plumose Structure",
      "Brittle Deformation"
    ],
    "q": "Joint surfaces that display a regular pattern of subtle ridges and grooves diverging from a point or a central axis are known as:",
    "options": {
      "a": "Pinnate structure",
      "b": "Plumose structure",
      "c": "Wallner lines",
      "d": "Feather structure"
    },
    "ans": "b",
    "summary": "Plumose (feather-like) hackle marks are delicate diverging ridges on extensional (Mode I) joint faces that radiate away from the fracture initiation point along the propagation direction.",
    "optionNotes": {
      "a": "Incorrect — pinnate joints are small en-echelon tension gashes branching off a shear fault, not surface markings on a single joint face.",
      "b": "Correct — plumose structure is the diagnostic radiating rib/hackle ornament of extensional joint surfaces.",
      "c": "Incorrect — Wallner lines are curved ripple-like interference marks formed when elastic shear waves interact with a rapidly propagating crack tip (common in glass/flint).",
      "d": "Incorrect — 'feather fractures' are pinnate secondary tension joints along shear zones (though plumose means feather-like, the standard surface-ornament term is plumose structure)."
    }
  },
  {
    "year": 2023,
    "no": 22,
    "type": "mcq",
    "tags": [
      "Fault Rocks",
      "Shear Zones",
      "Mylonite"
    ],
    "q": "Which one of the following sets of combinations should you expect to find while carrying out fieldwork in a fault/shear zone?",
    "options": {
      "a": "Striations, skarn, baked contact",
      "b": "Pseudotachylite, gouge, mylonite",
      "c": "Grooves, chill zone, graded bedding",
      "d": "Gouge, skarn, grooves"
    },
    "ans": "b",
    "summary": "Fault/shear zones generate diagnostic fault rocks across crustal depths: incohesive fault gouge/breccia (shallow brittle), frictional-melt pseudotachylite (seismic slip), and cohesive foliated mylonite (deep ductile shear).",
    "optionNotes": {
      "a": "Incorrect — skarn and baked contacts are thermal contact-metamorphic features around igneous intrusions.",
      "b": "Correct — all three (pseudotachylite, fault gouge, mylonite) are genuine fault/shear-zone rocks.",
      "c": "Incorrect — chill zones are igneous intrusion margins and graded bedding is sedimentary.",
      "d": "Incorrect — skarn is a metasomatic carbonate-intrusion rock, not a fault rock."
    }
  },
  {
    "year": 2023,
    "no": 23,
    "type": "mcq",
    "tags": [
      "Structure Contours",
      "Geological Maps"
    ],
    "q": "In a structure contour map, an area is entirely enclosed by one or more contours. This structure is known as:",
    "options": {
      "a": "Ring structure",
      "b": "Schuppen structure",
      "c": "Closed structure",
      "d": "Imbricate structure"
    },
    "ans": "c",
    "summary": "In petroleum/structural contour mapping, a dome, doubly plunging anticline, or structural basin completely encircled by closed elevation contours is called a closed structure (structural closure).",
    "optionNotes": {
      "a": "Incorrect — ring structures refer to circular igneous complexes or impact craters, not the contour-map term.",
      "b": "Incorrect — Schuppen structure is a stack of overlapping imbricate thrust slices.",
      "c": "Correct — closed structure (closure) is the exact contour-map term for an area completely bounded by closed structure contours.",
      "d": "Incorrect — imbricate structure is a series of parallel, overlapping thrust faults."
    }
  },
  {
    "year": 2023,
    "no": 24,
    "type": "statement",
    "tags": [
      "Rose Diagram",
      "Structural Data"
    ],
    "q": "Which of the following statements regarding a rose diagram are correct?",
    "statements": [
      "The intervals of azimuths are plotted as pie-shaped segments of a circle in their true orientation.",
      "The length of the radius of the circle is not proportional to the frequency of measurements having that orientation.",
      "Rose diagrams are used for displaying features such as direction of sediment transport and strike of vertical joints.",
      "Rose diagrams are histograms for which the orientation axis is transferred into a circle to give a true angular plot."
    ],
    "promptTail": "Select the correct answer using the code given below:",
    "options": {
      "a": "1 and 3 only",
      "b": "1, 3 and 4 only",
      "c": "2, 3 and 4 only",
      "d": "1, 2, 3 and 4"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Azimuth bins (e.g., $10^\\circ$ wedges) are plotted as pie-shaped petals at their true compass bearings."
      },
      {
        "truth": false,
        "reason": "The radius length of each petal IS proportional to the frequency (or $\\sqrt{\\text{frequency}}$ for equal-area roses) of measurements in that orientation class."
      },
      {
        "truth": true,
        "reason": "Ideally suited for 2D directional/azimuthal data like paleocurrents, dike trends, and strikes of vertical joints."
      },
      {
        "truth": true,
        "reason": "A rose diagram is literally a circular frequency histogram."
      }
    ],
    "summary": "Statements 1, 3, and 4 accurately describe rose diagrams; Statement 2 is false because petal length directly represents frequency.",
    "optionNotes": {
      "a": "Incorrect — omits true Statement 4.",
      "b": "Correct — Statements 1, 3, and 4 are true; Statement 2 is false.",
      "c": "Incorrect — includes false Statement 2 and omits true Statement 1.",
      "d": "Incorrect — includes false Statement 2."
    }
  },
  {
    "year": 2024,
    "no": 13,
    "type": "mcq",
    "tags": [
      "Elasticity",
      "Strain",
      "Poisson Ratio"
    ],
    "q": "Poisson's ratio is:",
    "options": {
      "a": "$\\dfrac{\\text{Axial strain}}{\\text{Transverse strain}}$",
      "b": "$\\dfrac{\\text{Transverse strain}}{\\text{Axial strain}}$",
      "c": "$\\dfrac{\\text{Elastic strain}}{\\text{Shear strain}}$",
      "d": "$\\dfrac{\\text{Shear strain}}{\\text{Linear strain}}$"
    },
    "ans": "b",
    "summary": "Poisson's ratio ($\\nu = -\\varepsilon_{\\text{transverse}} / \\varepsilon_{\\text{axial}}$) is the dimensionless ratio of lateral (transverse) strain to longitudinal (axial) strain during uniaxial elastic loading (typically ~0.25 for crustal rocks; 0.5 for incompressible materials).",
    "optionNotes": {
      "a": "Incorrect — inverts the ratio (axial over transverse).",
      "b": "Correct — $\\nu = -\\varepsilon_{\\text{lateral}} / \\varepsilon_{\\text{axial}}$ (transverse strain divided by axial strain).",
      "c": "Incorrect — not the definition of Poisson's ratio.",
      "d": "Incorrect — not the definition of Poisson's ratio."
    }
  },
  {
    "year": 2024,
    "no": 14,
    "type": "mcq",
    "tags": [
      "Stress",
      "Deviatoric Stress"
    ],
    "q": "The difference between the total stress and the mean stress of a geological system is called:",
    "options": {
      "a": "Deviatoric stress",
      "b": "Hydrostatic stress",
      "c": "Differential stress",
      "d": "Normal stress"
    },
    "ans": "a",
    "summary": "Total stress splits into mean (isotropic/hydrostatic) stress $\\sigma_m = (\\sigma_1 + \\sigma_2 + \\sigma_3)/3$ (causes volume change) plus DEVIATORIC stress $\\sigma' = \\sigma_{\\text{total}} - \\sigma_m$ (causes shape distortion/shearing).",
    "optionNotes": {
      "a": "Correct — deviatoric stress = total stress minus mean stress, responsible for rock distortion.",
      "b": "Incorrect — hydrostatic stress IS the isotropic mean stress itself.",
      "c": "Incorrect — differential stress is specifically $\\sigma_1 - \\sigma_3$ (tested in 2023 Q#19).",
      "d": "Incorrect — normal stress is the stress component acting perpendicular to a given plane."
    }
  },
  {
    "year": 2024,
    "no": 15,
    "type": "statement",
    "tags": [
      "Unconformities",
      "Folds",
      "Geological Maps"
    ],
    "q": "Consider the following geological section of a folded terrain and the corresponding statements (G = Archean Granite, A = Cambrian Arkose, S = Cambrian Shale, M = Miocene Mudstone, FS = Fine Sandstone):",
    "media": {
      "src": "assets/gsi/2024_str_15.webp"
    },
    "statements": [
      "The rock sequences contain a disconformity.",
      "The rock sequences contain a nonconformity.",
      "Unconformity formed prior to folding.",
      "Granite body got emplaced in the core of the anticlinal fold."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "1 and 4 only",
      "b": "2 and 3 only",
      "c": "1, 2 and 3 only",
      "d": "1, 2, 3 and 4"
    },
    "ans": "c",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Miocene Mudstone (M) rests parallel on Cambrian Shale (S) with a massive ~500 Ma erosional/non-depositional gap — a classic DISCONFORMITY."
      },
      {
        "truth": true,
        "reason": "Cambrian Arkose (A) rests depositionally on older eroded Archean Granite (G) — a classic NONCONFORMITY."
      },
      {
        "truth": true,
        "reason": "Both unconformity surfaces are folded concordantly with all overlying beds, proving unconformity formation predated folding."
      },
      {
        "truth": false,
        "reason": "The granite is ARCHEAN basement (vastly older than Cambrian–Miocene strata), NOT a post-folding intrusion emplaced into the anticline core."
      }
    ],
    "summary": "Archean Granite → Cambrian Arkose = Nonconformity (2); Cambrian Shale → Miocene Mudstone = Disconformity (1); both are folded together (3); Granite is older basement, not a later intrusion (4 false).",
    "optionNotes": {
      "a": "Incorrect — Statement 4 is false and Statements 2 & 3 are omitted.",
      "b": "Incorrect — omits the disconformity between Cambrian Shale and Miocene Mudstone (Statement 1).",
      "c": "Correct — Statements 1, 2, and 3 are all supported by the stratigraphic sequence and folded contacts.",
      "d": "Incorrect — Statement 4 is false (Archean granite is older basement, not a young core intrusion)."
    }
  },
  {
    "year": 2024,
    "no": 16,
    "type": "mcq",
    "tags": [
      "Tectonite",
      "Fabrics",
      "Lineation",
      "Foliation"
    ],
    "q": "The L–S tectonite is:",
    "options": {
      "a": "A strongly deformed rock dominated by both linear and planar fabric elements",
      "b": "A rock subjected to listric faulting",
      "c": "A rock produced by intense crushing",
      "d": "A rock subjected to only severe linear stretching"
    },
    "ans": "a",
    "summary": "Tectonite spectrum: S-tectonite (planar foliation only, flattening), L-tectonite (linear fabric only, constriction), and L–S tectonite (both prominent foliation S and stretching lineation L, plane strain).",
    "optionNotes": {
      "a": "Correct — 'L' = linear fabric (lineation) + 'S' = planar fabric (foliation/schistosity) both strongly developed.",
      "b": "Incorrect — 'L–S' stands for Lineation–Schistosity, not listric faulting.",
      "c": "Incorrect — intense brittle crushing produces cataclasite/fault breccia, not specifically an L–S tectonite.",
      "d": "Incorrect — severe linear stretching alone produces a pure L-tectonite."
    }
  },
  {
    "year": 2024,
    "no": 17,
    "type": "statement",
    "tags": [
      "Faults",
      "Strike-Slip",
      "Slickensides"
    ],
    "q": "Consider the following diagram of a fault and the corresponding statements:",
    "media": {
      "src": "assets/gsi/2024_str_17.webp"
    },
    "statements": [
      "The hanging wall has moved neither up nor down, but displaced horizontally relative to the foot wall in the fault.",
      "The fault is a strike fault.",
      "The fault is a left-handed strike-slip fault.",
      "The slickenside lineation formed due to faulting is expected to be horizontal."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "1 and 2",
      "b": "1 and 3",
      "c": "2 and 3",
      "d": "3 and 4"
    },
    "ans": "d",
    "statementNotes": [
      {
        "truth": false,
        "reason": "A vertical strike-slip fault has NO hanging wall or footwall (those terms apply only to inclined fault planes)."
      },
      {
        "truth": false,
        "reason": "A strike fault has its strike parallel to the strike of the displaced beds — do not confuse 'strike fault' with 'strike-slip fault'."
      },
      {
        "truth": true,
        "reason": "Looking across the fault plane, the opposite block is shifted to the left (sinistral / left-handed strike-slip)."
      },
      {
        "truth": true,
        "reason": "Pure horizontal strike-slip motion scores horizontal slickenside striations ($0^\\circ$ rake) on the fault plane."
      }
    ],
    "summary": "Vertical left-lateral strike-slip fault: no hanging/footwall (1 false), not a strike fault (2 false), sinistral/left-handed (3 true), horizontal slickensides (4 true).",
    "optionNotes": {
      "a": "Incorrect — both 1 and 2 are false.",
      "b": "Incorrect — Statement 1 misapplies hanging/footwall to a vertical fault and omits clearly true Statement 4.",
      "c": "Incorrect — Statement 2 confuses strike-slip fault with strike fault.",
      "d": "Correct — Statements 3 and 4 accurately describe a vertical left-handed strike-slip fault."
    }
  },
  {
    "year": 2024,
    "no": 18,
    "type": "statement",
    "tags": [
      "Faults",
      "Synthetic vs Antithetic"
    ],
    "q": "Consider the following statements:",
    "statements": [
      "An antithetic fault dips towards the master fault.",
      "An antithetic fault dips in the same direction as the master fault.",
      "A synthetic fault dips towards the master fault.",
      "A synthetic fault dips in the same direction as the master fault."
    ],
    "promptTail": "Which of the statement(s) given above is/are correct?",
    "options": {
      "a": "1 and 4",
      "b": "2 and 3",
      "c": "1 only",
      "d": "2 only"
    },
    "ans": "a",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Antithetic subsidiary faults dip OPPOSITE to (i.e., TOWARDS) the main/master fault, with opposite slip sense."
      },
      {
        "truth": false,
        "reason": "Dipping in the same direction as the master fault defines a synthetic fault, not an antithetic fault."
      },
      {
        "truth": false,
        "reason": "Dipping towards the master fault defines an antithetic fault."
      },
      {
        "truth": true,
        "reason": "Synthetic subsidiary faults dip in the SAME direction as (subparallel to) the master fault with the same slip sense."
      }
    ],
    "summary": "Synthetic = SAME dip direction as master fault (4); Antithetic = OPPOSITE dip direction, dipping TOWARDS the master fault (1).",
    "optionNotes": {
      "a": "Correct — Statements 1 and 4 are exact textbook definitions.",
      "b": "Incorrect — reverses synthetic and antithetic definitions.",
      "c": "Incorrect — omits true Statement 4.",
      "d": "Incorrect — Statement 2 is false."
    }
  },
  {
    "year": 2024,
    "no": 19,
    "type": "mcq",
    "tags": [
      "Mohr Circle",
      "Coulomb Failure",
      "Numerical"
    ],
    "q": "The angle of internal friction ($\\phi$) of a rock is $28^\\circ$. According to the Coulomb failure criterion, the acute angle between two conjugate shear fracture planes formed in the rock should ideally be:",
    "options": {
      "a": "$28^\\circ$",
      "b": "$58^\\circ$",
      "c": "$60^\\circ$",
      "d": "$62^\\circ$"
    },
    "ans": "d",
    "summary": "In Mohr–Coulomb failure, each conjugate shear plane makes an angle $\\theta = 45^\\circ - \\phi/2$ with $\\sigma_1$. Therefore, the acute dihedral angle between the two conjugate shear planes is $2\\theta = 90^\\circ - \\phi = 90^\\circ - 28^\\circ = 62^\\circ$.",
    "optionNotes": {
      "a": "Incorrect — $28^\\circ$ is $\\phi$ itself, not $90^\\circ - \\phi$.",
      "b": "Incorrect — arithmetic error; $90^\\circ - 28^\\circ = 62^\\circ$, not $58^\\circ$.",
      "c": "Incorrect — $60^\\circ$ applies only when $\\phi = 30^\\circ$ (the Byerlee average).",
      "d": "Correct — $2\\theta = 90^\\circ - \\phi = 90^\\circ - 28^\\circ = 62^\\circ$ (bisected by $\\sigma_1$ at $31^\\circ$ each)."
    }
  },
  {
    "year": 2024,
    "no": 20,
    "type": "statement",
    "tags": [
      "Strain",
      "Homogeneous Deformation"
    ],
    "q": "Consider the following statements regarding homogeneous deformation due to shearing:",
    "statements": [
      "Straight lines remain straight after deformation.",
      "Straight lines become curved after deformation.",
      "Parallel lines remain parallel after deformation.",
      "Parallel lines lose their parallelism after deformation."
    ],
    "promptTail": "Which of the statement(s) given above is/are correct?",
    "options": {
      "a": "1 only",
      "b": "1 and 3",
      "c": "2 and 3",
      "d": "1 and 4"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "A defining geometric property of homogeneous (affine) strain is that initially straight lines remain straight."
      },
      {
        "truth": false,
        "reason": "Straight lines curving into folds/bends signifies HETEROGENEOUS (inhomogeneous) deformation."
      },
      {
        "truth": true,
        "reason": "Initially parallel lines always remain parallel under homogeneous strain (squares deform into rectangles or parallelograms)."
      },
      {
        "truth": false,
        "reason": "Loss of parallelism occurs only in heterogeneous deformation."
      }
    ],
    "summary": "Homogeneous deformation = straight lines stay straight (1), parallel lines stay parallel (3), and circles deform into ellipses.",
    "optionNotes": {
      "a": "Incorrect — omits equally fundamental Statement 3.",
      "b": "Correct — Statements 1 and 3 are the two classic geometric hallmarks of homogeneous deformation.",
      "c": "Incorrect — Statement 2 is false (curving = heterogeneous).",
      "d": "Incorrect — Statement 4 is false (parallel lines stay parallel)."
    }
  },
  {
    "year": 2024,
    "no": 21,
    "type": "mcq",
    "tags": [
      "Shear Zones",
      "Mylonite",
      "Kinematic Indicators"
    ],
    "q": "The section of a mylonite on which the asymmetric shear-sense indicators are best observed and analyzed is:",
    "options": {
      "a": "Parallel to the mylonitic foliation and perpendicular to the aggregate lineation",
      "b": "Perpendicular to the mylonitic foliation and parallel to the aggregate lineation",
      "c": "Parallel to the mylonitic foliation and parallel to the stretching lineation",
      "d": "Perpendicular to the mylonitic foliation and perpendicular to the stretching lineation"
    },
    "ans": "b",
    "summary": "Shear-sense indicators (S–C fabrics, $\\sigma$/$\\delta$ mantled porphyroclasts, mica fish, oblique grain shapes) lie in the vorticity-normal $XZ$ plane — cut PERPENDICULAR to the mylonitic foliation ($XY$) and PARALLEL to the stretching/aggregate lineation ($X$).",
    "optionNotes": {
      "a": "Incorrect — a plane parallel to foliation contains the lineation and cannot be perpendicular to it.",
      "b": "Correct — the $XZ$ kinematic section: $\\perp$ foliation ($XY$) and $\\parallel$ stretching/aggregate lineation ($X$).",
      "c": "Incorrect — parallel to foliation is the $XY$ plane, where shear-sense asymmetry is invisible.",
      "d": "Incorrect — $\\perp$ foliation and $\\perp$ lineation is the $YZ$ plane, which shows symmetric flattening rather than shear-sense vorticity."
    }
  },
  {
    "year": 2024,
    "no": 22,
    "type": "mcq",
    "tags": [
      "Geological Maps",
      "Rule of V",
      "Outcrop Pattern"
    ],
    "q": "In a river valley, a dipping bed shows a straight linear outcrop across the river on the geological map. The bed is:",
    "options": {
      "a": "Folded",
      "b": "Vertical",
      "c": "Dipping at an angle less than valley slope in downstream direction",
      "d": "Dipping at an angle more than valley slope in upstream direction"
    },
    "ans": "b",
    "summary": "Under the Rule of V's, ONLY a vertical bed ($90^\\circ$ dip) cuts straight across valleys and ridges as an undeflected straight line on a geological map (direct repeat concept from 2020 Q#21).",
    "optionNotes": {
      "a": "Incorrect — folded beds form curved/V-shaped or zig-zag outcrop traces across valleys.",
      "b": "Correct — vertical beds show zero topographic V-deflection, tracing straight lines parallel to strike.",
      "c": "Incorrect — dipping downstream less than valley slope produces a V pointing UPSTREAM.",
      "d": "Incorrect — dipping upstream produces a V pointing UPSTREAM."
    }
  },
  {
    "year": 2024,
    "no": 23,
    "type": "mcq",
    "tags": [
      "Folds",
      "Reclined Fold",
      "Outcrop Pattern"
    ],
    "q": "Which one of the following statements regarding the outcrop pattern of a reclined fold is correct?",
    "options": {
      "a": "The fold axis trends nearly at $45^\\circ$ to the axial trace of the fold.",
      "b": "The fold axis plunges towards the concave side of the fold outcrop.",
      "c": "The fold axis trends nearly at a right angle to the axial trace of the fold.",
      "d": "The outcrop pattern of the fold is closed with an eye-shaped geometry."
    },
    "ans": "c",
    "summary": "In a reclined fold (inclined axial plane dipping $10^\\circ$–$80^\\circ$ with fold axis pitching $80^\\circ$–$90^\\circ$ directly down the dip of the axial plane), the trend of the fold axis is parallel to the dip direction of the axial plane — i.e., perpendicular ($90^\\circ$) to the strike/axial trace of the fold on a flat map.",
    "optionNotes": {
      "a": "Incorrect — $45^\\circ$ obliquity describes a moderately plunging inclined fold, not a reclined fold.",
      "b": "Incorrect — whether the axis plunges toward the concave or convex side depends on whether it is a reclined antiform or synform (and topography).",
      "c": "Correct — pitch of fold axis on axial plane $\\approx 90^\\circ \\Rightarrow$ fold-axis trend is nearly at right angles ($90^\\circ$) to the axial trace on a horizontal map.",
      "d": "Incorrect — closed eye-shaped outcrops characterize sheath folds or Type-1 domes/basins."
    }
  },
  {
    "year": 2024,
    "no": 24,
    "type": "mcq",
    "tags": [
      "Apparent Dip",
      "True Dip",
      "Numerical"
    ],
    "q": "A limestone bed strikes $\\text{N}30^\\circ\\text{E}$ and dips $70^\\circ$ towards SE. What should be the expected dip of the bed if it is seen on an E–W road section?",
    "options": {
      "a": "$8^\\circ$ towards east",
      "b": "$67^\\circ$ towards east",
      "c": "$78^\\circ$ towards west",
      "d": "$45^\\circ$ towards west"
    },
    "ans": "b",
    "summary": "Angle between strike ($\\text{N}30^\\circ\\text{E}$) and E–W section ($\\text{N}90^\\circ\\text{E}$) is $\\alpha = 90^\\circ - 30^\\circ = 60^\\circ$. Using $\\tan \\rho = \\tan \\delta \\sin \\alpha = \\tan 70^\\circ \\sin 60^\\circ = 2.7475 \\times 0.8660 = 2.379$, $\\rho = \\arctan(2.379) = 67.2^\\circ \\approx 67^\\circ$ towards East.",
    "optionNotes": {
      "a": "Incorrect — $8^\\circ$ is far too shallow for a $70^\\circ$ true dip cut at $60^\\circ$ to strike.",
      "b": "Correct — $\\tan \\rho = \\tan 70^\\circ \\sin 60^\\circ \\approx 2.38 \\Rightarrow \\rho \\approx 67^\\circ$ towards East (SE dip has an easterly component).",
      "c": "Incorrect — apparent dip can NEVER exceed true dip ($78^\\circ > 70^\\circ$ is impossible), and dip direction is East, not West.",
      "d": "Incorrect — wrong magnitude and wrong direction (West instead of East)."
    }
  },
  {
    "year": 2025,
    "no": 13,
    "type": "mcq",
    "tags": [
      "Anderson Theory",
      "Faults",
      "Stress"
    ],
    "q": "If $\\sigma_1$ represents the maximum principal compressive stress, which one of the following statements is correct for a normal faulting regime?",
    "options": {
      "a": "$\\sigma_1$ is horizontal.",
      "b": "$\\sigma_1$ is vertical.",
      "c": "$\\sigma_1$ is inclined at $60^\\circ$ from the horizontal.",
      "d": "$\\sigma_1$ is perpendicular to the fault plane."
    },
    "ans": "b",
    "summary": "Anderson's theory of faulting: Normal faulting $\\Rightarrow \\sigma_1$ VERTICAL (overburden weight); Thrust/Reverse faulting $\\Rightarrow \\sigma_3$ vertical ($\\sigma_1$ horizontal); Strike-slip faulting $\\Rightarrow \\sigma_2$ vertical ($\\sigma_1$ and $\\sigma_3$ horizontal).",
    "optionNotes": {
      "a": "Incorrect — horizontal $\\sigma_1$ produces thrust/reverse or strike-slip faulting, not normal faulting.",
      "b": "Correct — in extensional normal faulting, vertical overburden load is $\\sigma_1$ (forming normal faults dipping $\\sim 60^\\circ$ at $\\sim 30^\\circ$ to vertical $\\sigma_1$).",
      "c": "Incorrect — the *fault plane* dips $\\sim 60^\\circ$, whereas $\\sigma_1$ itself is vertical ($90^\\circ$).",
      "d": "Incorrect — if $\\sigma_1$ were perpendicular to the fault plane, shear stress on the fault would be zero and no slip could occur."
    }
  },
  {
    "year": 2025,
    "no": 14,
    "type": "mcq",
    "tags": [
      "Strain",
      "Pure Shear",
      "Coaxial Deformation"
    ],
    "q": "Which one of the following statements regarding pure shear deformation is correct?",
    "options": {
      "a": "The orientations of the principal axes of the strain ellipsoid continuously change during the deformation.",
      "b": "The principal axes of the strain ellipsoid always coincide with the principal axes of strain.",
      "c": "The orientations of the principal axes of the strain ellipsoid do not coincide with the orientations of the principal axes of strain.",
      "d": "It is a special type of constant-volume deformation having no stretching or shortening of lines."
    },
    "ans": "b",
    "summary": "Pure shear is COAXIAL (irrotational) constant-volume plane strain: the same material lines stay aligned with the instantaneous stretching axes throughout deformation, so the finite strain ellipsoid axes continuously coincide with the incremental principal strain axes.",
    "optionNotes": {
      "a": "Incorrect — continuous rotation of finite strain axes relative to instantaneous stretching axes defines NON-COAXIAL simple shear, not pure shear.",
      "b": "Correct — coaxiality means finite strain ellipsoid axes remain fixed and coincident with the principal strain axes throughout deformation.",
      "c": "Incorrect — describes non-coaxial (rotational) simple shear.",
      "d": "Incorrect — pure shear explicitly involves stretching along $X$ and shortening along $Z$ (only zero-strain rigid-body motion has no stretching/shortening)."
    }
  },
  {
    "year": 2025,
    "no": 15,
    "type": "statement",
    "tags": [
      "Cleavage",
      "Transected Cleavage",
      "Folds"
    ],
    "q": "Consider the following statements regarding transected cleavage in a folded rock:",
    "statements": [
      "Transected cleavage forms parallel to the axial plane of the fold.",
      "Transected cleavage forms when folding occurs in a layer oriented oblique to all the principal axes of strain.",
      "Transected cleavage forms concurrently with the associated fold."
    ],
    "promptTail": "Which of the statement(s) given above is/are correct?",
    "options": {
      "a": "1, 2 and 3",
      "b": "2 and 3 only",
      "c": "1 and 2 only",
      "d": "1 only"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": false,
        "reason": "By definition, TRANSECTED cleavage cuts OBLIQUELY across (transects) the fold hinge and axial plane at a small angle — it is NOT parallel to the axial plane."
      },
      {
        "truth": true,
        "reason": "Transpression or initial obliquity of bedding to all three principal strain axes causes simultaneous fold axes and cleavage planes to rotate differently, producing oblique transection."
      },
      {
        "truth": true,
        "reason": "True transected cleavage develops contemporaneously (in the same progressive deformation event) with the fold, rather than from a totally separate later event."
      }
    ],
    "summary": "Transected cleavage cuts obliquely across the axial plane (1 false) while forming synchronously with the fold (3) during oblique/transpressional strain (2).",
    "optionNotes": {
      "a": "Incorrect — Statement 1 contradicts the very definition of transected cleavage.",
      "b": "Correct — Statements 2 and 3 are true.",
      "c": "Incorrect — Statement 1 is false and Statement 3 is omitted.",
      "d": "Incorrect — Statement 1 is false."
    }
  },
  {
    "year": 2025,
    "no": 16,
    "type": "mcq",
    "tags": [
      "Lineation",
      "Pencil Structure",
      "Cleavage"
    ],
    "q": "A type of lineation found in unmetamorphosed or very low-grade metasedimentary rocks, formed by the intersection of a compaction cleavage and a subsequent tectonic cleavage, is called:",
    "options": {
      "a": "Pencil structure",
      "b": "Augen structure",
      "c": "Slickenside structure",
      "d": "Boudinage structure"
    },
    "ans": "a",
    "summary": "Pencil structure (pencil cleavage) causes mudstones/shales to weather into elongated, pencil-shaped rods bounded by intersecting primary bedding/compaction fissility ($S_0$) and incipient tectonic slaty cleavage ($S_1$) at low-to-moderate tectonic shortening.",
    "optionNotes": {
      "a": "Correct — intersecting bedding-parallel compaction fabric and early tectonic cleavage split shales into elongate pencils.",
      "b": "Incorrect — augen structure refers to eye-shaped feldspar porphyroclasts in high-grade mylonitic gneisses.",
      "c": "Incorrect — slickensides are polished, striated brittle fault surfaces.",
      "d": "Incorrect — boudinage is extensional necking/segmentation of competent layers inside an incompetent matrix."
    }
  },
  {
    "year": 2025,
    "no": 17,
    "type": "mcq",
    "tags": [
      "Folds",
      "Ptygmatic Fold",
      "Competency"
    ],
    "q": "A highly competent layer embedded in thick incompetent rock layers is subjected to layer-parallel shortening. The type of fold developed in the competent layer will be:",
    "options": {
      "a": "Cuspate-lobate fold",
      "b": "Ptygmatic fold",
      "c": "Shear fold",
      "d": "Drag fold"
    },
    "ans": "b",
    "summary": "A thin, isolated, VERY HIGH viscosity-contrast competent vein or layer (e.g., quartz/pegmatite vein in pelite/gneiss) undergoing strong layer-parallel shortening buckles into tight, disharmonic, convoluted loops with uniform thickness called PTYGMATIC folds.",
    "optionNotes": {
      "a": "Incorrect — cuspate-lobate (mullion) folds develop at a single interface between thick competent and incompetent units of moderate contrast, not an isolated thin ultra-competent layer.",
      "b": "Correct — classic textbook (Ramsay / Fossen / Billings) genetic setting of ptygmatic folds: high competence contrast + thin layer in thick soft matrix.",
      "c": "Incorrect — shear (passive) folds form when competence contrast is negligible (passive markers).",
      "d": "Incorrect — drag folds are minor parasitic folds formed in incompetent beds between slipping competent beds (or adjacent to faults)."
    }
  },
  {
    "year": 2025,
    "no": 18,
    "type": "mcq",
    "tags": [
      "Folds",
      "Supratenuous Fold",
      "Ramsay Classification"
    ],
    "q": "Which one of the following statements is true for a supratenuous fold?",
    "options": {
      "a": "Orthogonal thickness of the layer is maximum at the hinge and minimum at the limbs.",
      "b": "Orthogonal thickness of the layer is constant all along the folded layer.",
      "c": "Axial-plane-parallel thickness of layers is constant all along the folded layer.",
      "d": "Orthogonal thickness of layers is minimum at the hinge and increases towards the limbs."
    },
    "ans": "d",
    "summary": "A supratenuous fold (Ramsay Class 1A — commonly formed by differential compaction over buried basement highs/reefs) is THINNEST over the anticlinal crest/hinge and THICKENS toward the flanks/limbs.",
    "optionNotes": {
      "a": "Incorrect — thickened hinges and thinned limbs characterize Class 1C, Class 2 (similar), and Class 3 folds.",
      "b": "Incorrect — constant orthogonal thickness ($t_\\alpha = t_0$) defines a PARALLEL / concentric fold (Class 1B).",
      "c": "Incorrect — constant axial-plane-parallel thickness ($T_\\alpha = T_0$) defines a SIMILAR fold (Class 2).",
      "d": "Correct — 'supra-tenuous' literally means 'thin on top': minimum orthogonal thickness at the hinge, thickening toward the limbs (Class 1A)."
    }
  },
  {
    "year": 2025,
    "no": 19,
    "type": "mcq",
    "tags": [
      "Mohr Circle",
      "Stress"
    ],
    "q": "The following Mohr diagram for stress represents:",
    "media": {
      "src": "assets/gsi/2025_str_19.webp"
    },
    "options": {
      "a": "Hydrostatic state of stress",
      "b": "Uniaxial state of stress",
      "c": "Biaxial state of stress",
      "d": "Triaxial state of stress"
    },
    "ans": "b",
    "summary": "When a Mohr circle touches the vertical shear-stress axis at the origin ($\\sigma_2 = \\sigma_3 = 0$) and has only ONE non-zero principal stress ($\\sigma_1 > 0$), it represents a UNIAXIAL state of stress (uniaxial compression).",
    "optionNotes": {
      "a": "Incorrect — hydrostatic stress ($\\sigma_1 = \\sigma_2 = \\sigma_3$) plots as a single POINT (radius = 0) on the horizontal normal-stress axis.",
      "b": "Correct — $\\sigma_1 > 0$ with $\\sigma_2 = \\sigma_3 = 0$ (circle tangent to the vertical axis at the origin) is the exact Mohr circle of uniaxial compression.",
      "c": "Incorrect — biaxial stress has two non-zero principal stresses and one zero stress ($\\sigma_1 > \\sigma_2 > 0, \\sigma_3 = 0$), which would plot three circles (two inner + one outer touching the origin).",
      "d": "Incorrect — general triaxial stress ($\\sigma_1 > \\sigma_2 > \\sigma_3 > 0$) has all three principal stresses non-zero, shifting the entire circle to the right of the origin."
    }
  },
  {
    "year": 2025,
    "no": 20,
    "type": "statement",
    "tags": [
      "Shear Zones",
      "Brittle Deformation",
      "Fractures"
    ],
    "q": "Consider the following statements regarding brittle shear zones:",
    "statements": [
      "The brittle shear zones are also known as frictional shear zones.",
      "The brittle shear zones are generally confined up to the uppermost 10–15 km of the Earth's crust.",
      "Shear fractures have relative movement perpendicular to the fracture wall.",
      "In brittle shear zones, breaking of rock occurs along macroscale fracture planes or zones."
    ],
    "promptTail": "Which of the following statement(s) is/are correct?",
    "options": {
      "a": "1 only",
      "b": "1 and 2",
      "c": "2 and 3",
      "d": "1, 2 and 4"
    },
    "ans": "d",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Brittle deformation is governed by Byerlee's friction law, so brittle shear zones are synonymously termed frictional shear zones."
      },
      {
        "truth": true,
        "reason": "The brittle–ductile transition for quartzofeldspathic continental crust lies at ~10–15 km depth (~300–350 °C)."
      },
      {
        "truth": false,
        "reason": "Shear fractures move PARALLEL to the fracture walls; perpendicular movement defines EXTENSION (Mode I) fractures."
      },
      {
        "truth": true,
        "reason": "Brittle shear zones localize deformation via macroscopic discrete faults, Riedel shears, and fracture networks."
      }
    ],
    "summary": "Statements 1, 2, and 4 accurately describe brittle/frictional shear zones; Statement 3 describes extension fractures instead of shear fractures.",
    "optionNotes": {
      "a": "Incorrect — omits true Statements 2 and 4.",
      "b": "Incorrect — omits true Statement 4.",
      "c": "Incorrect — includes false Statement 3.",
      "d": "Correct — Statements 1, 2, and 4 are all true."
    }
  },
  {
    "year": 2025,
    "no": 21,
    "type": "match",
    "tags": [
      "Fault Rocks",
      "Mylonite",
      "Shear Zones"
    ],
    "q": "Match List-I (Fault Rock) with List-II (Characteristic) and select the correct answer using the code given below the lists:",
    "list1Title": "List-I (Fault Rock)",
    "list2Title": "List-II (Characteristic)",
    "list1": {
      "A": "Phyllonite",
      "B": "Protomylonite",
      "C": "Pseudotachylyte",
      "D": "Gouge"
    },
    "list2": {
      "1": "10 to 50% matrix content",
      "2": "Cohesive and glassy",
      "3": "Mica-rich mylonite",
      "4": "Brittle faulting"
    },
    "options": {
      "a": "A-3, B-2, C-1, D-4",
      "b": "A-3, B-1, C-2, D-4",
      "c": "A-4, B-2, C-1, D-3",
      "d": "A-4, B-1, C-2, D-3"
    },
    "ans": "b",
    "pairNotes": {
      "A": "Phyllonite ('phyllite + mylonite') is a lustrous, mica/phyllosilicate-rich mylonite formed by shearing pelitic rocks (3).",
      "B": "In Sibson's mylonite series, protomylonite contains 10–50% recrystallized matrix (mylonite: 50–90%; ultramylonite: >90%) (1).",
      "C": "Pseudotachylyte is a dark, cohesive, glassy/aphanitic rock produced by rapid seismic frictional melting (2).",
      "D": "Fault gouge is soft, incohesive, clay-rich rock powder formed by shallow brittle faulting (4)."
    },
    "summary": "Sibson's fault-rock table: A-3 (Phyllonite), B-1 (Protomylonite, 10–50% matrix), C-2 (Pseudotachylyte, glassy), D-4 (Gouge, brittle).",
    "optionNotes": {
      "a": "Incorrect — swaps protomylonite and pseudotachylyte.",
      "b": "Correct — exact match A-3, B-1, C-2, D-4.",
      "c": "Incorrect — mismatches all four fault rocks.",
      "d": "Incorrect — swaps phyllonite and gouge."
    }
  },
  {
    "year": 2025,
    "no": 22,
    "type": "match",
    "tags": [
      "Geological Maps",
      "Map Symbols"
    ],
    "q": "Match List-I (Map symbol) with List-II (Explanation) and select the correct answer using the code given below the lists:",
    "media": {
      "src": "assets/gsi/2025_str_22.webp"
    },
    "list1Title": "List-I (Map Symbol)",
    "list2Title": "List-II (Explanation)",
    "list1": {
      "A": "Symbol A (looped/curved dip arrow, 60°)",
      "B": "Symbol B (strike line with perpendicular crossbar across center)",
      "C": "Symbol C (strike line with filled black bar/square on side)",
      "D": "Symbol D (strike line with short perpendicular end-bars)"
    },
    "list2": {
      "1": "Strike of vertical cleavage",
      "2": "Strike of vertical foliation",
      "3": "Strike and dip of vertical bedding plane",
      "4": "Strike and dip of overturned bedding plane"
    },
    "options": {
      "a": "A-1, B-3, C-2, D-4",
      "b": "A-1, B-2, C-3, D-4",
      "c": "A-4, B-3, C-2, D-1",
      "d": "A-4, B-2, C-3, D-1"
    },
    "ans": "c",
    "pairNotes": {
      "A": "A looped/hooked dip tick with dip angle is the universal symbol for overturned bedding (4).",
      "B": "A strike line crossed symmetrically at the center by a perpendicular bar represents vertical bedding (3).",
      "C": "Vertical metamorphic foliation uses the filled/double-sided bar symbol (2).",
      "D": "Vertical cleavage is represented by the end-barred strike line symbol (1)."
    },
    "summary": "Standard structural map symbols: A-4 (overturned bedding), B-3 (vertical bedding), C-2 (vertical foliation), D-1 (vertical cleavage).",
    "optionNotes": {
      "a": "Incorrect — swaps A (overturned) and D (vertical cleavage).",
      "b": "Incorrect — mismatches all four symbols.",
      "c": "Correct — exact match A-4, B-3, C-2, D-1.",
      "d": "Incorrect — swaps vertical bedding (B) and vertical foliation (C)."
    }
  },
  {
    "year": 2025,
    "no": 23,
    "type": "statement",
    "tags": [
      "Superposed Folds",
      "Ramsay Interference",
      "Folds"
    ],
    "q": "Consider the following outcrop pattern of a superposed fold structure on the geological map and the corresponding statements:",
    "media": {
      "src": "assets/gsi/2025_str_23.webp"
    },
    "statements": [
      "The outcrop pattern may result from two co-axial folding events in the rocks.",
      "The outcrop pattern may be a result of two mutually perpendicular upright folding events.",
      "The outcrop pattern may be a result of two mutually parallel upright fold superpositions.",
      "The outcrop pattern may be a result of upright folding followed by inclined folding with the same axial trend."
    ],
    "promptTail": "Which one of the statements given above is correct?",
    "options": {
      "a": "1 only",
      "b": "2 only",
      "c": "3 only",
      "d": "4 only"
    },
    "ans": "b",
    "summary": "Closed diamond/oval 'egg-carton' dome-and-basin outcrops are Ramsay's Type-1 fold interference pattern, generated when two upright fold sets ($F_1$ and $F_2$) intersect at high angles (ideally mutually perpendicular, $90^\\circ$).",
    "statementNotes": [
      {
        "truth": false,
        "reason": "Co-axial refolding ($F_1 \\parallel F_2$ axes with high angle between axial planes) creates Ramsay Type-3 (hook / convergent-divergent) patterns, not domes and basins."
      },
      {
        "truth": true,
        "reason": "Two mutually perpendicular upright folding events create classic Type-1 dome-and-basin ('egg-carton') interference outcrops."
      },
      {
        "truth": false,
        "reason": "Parallel upright folds simply tighten the existing fold set without producing closed domes and basins."
      },
      {
        "truth": false,
        "reason": "Same axial trend (co-axial) produces Type-3 hook interference, not Type-1 domes and basins."
      }
    ],
    "optionNotes": {
      "a": "Incorrect — co-axial refolding gives Type-3 hook patterns.",
      "b": "Correct — Type-1 dome-and-basin ('egg-carton') interference forms from two mutually perpendicular upright fold generations.",
      "c": "Incorrect — parallel upright folds do not interfere to form domes and basins.",
      "d": "Incorrect — same axial trend produces Type-3 interference."
    }
  },
  {
    "year": 2025,
    "no": 24,
    "type": "statement",
    "tags": [
      "Stereonet",
      "Folds",
      "Vertical Fold"
    ],
    "q": "Consider the following diagram where the X–Y line and point P represent the axial plane and the axis of a fold respectively, on a stereonet overlay. Which of the statement(s) given below about the fold is/are correct?",
    "media": {
      "src": "assets/gsi/2025_str_24.webp"
    },
    "statements": [
      "It represents an antiformal fold.",
      "It represents an inclined fold.",
      "The fold plunges towards southeast.",
      "The fold is a vertical fold."
    ],
    "promptTail": "Select the answer using the code given below:",
    "options": {
      "a": "1 only",
      "b": "4 only",
      "c": "2 and 3",
      "d": "1, 3 and 4"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": false,
        "reason": "A fold with a vertical axis closes sideways (neutral fold), NOT upward as an antiform."
      },
      {
        "truth": false,
        "reason": "A straight diameter X–Y passing through the stereonet center represents a VERTICAL axial plane ($90^\\circ$ dip), not an inclined plane."
      },
      {
        "truth": false,
        "reason": "Point P at the exact center of the stereonet plunges $90^\\circ$ vertically — it has no horizontal plunge azimuth (such as SE)."
      },
      {
        "truth": true,
        "reason": "Vertical axial plane ($90^\\circ$ dip, straight line X–Y through center) + vertical fold axis ($90^\\circ$ plunge, point P at center) = VERTICAL FOLD (Fleuty)."
      }
    ],
    "summary": "Straight great circle through center = vertical axial plane; point at exact center = vertical fold axis ($90^\\circ$ plunge) $\\Rightarrow$ Vertical Fold (4 only).",
    "optionNotes": {
      "a": "Incorrect — a vertical fold is neutral (sideways-closing), not antiformal.",
      "b": "Correct — only Statement 4 is true.",
      "c": "Incorrect — neither the axial plane nor the axis is inclined/SE-plunging.",
      "d": "Incorrect — Statements 1 and 3 are false."
    }
  },
  {
    "year": 2026,
    "no": 13,
    "type": "match",
    "tags": [
      "Rheology",
      "Rock Strength"
    ],
    "q": "Match List-I (Type of strength in rock) with List-II (Characteristic) and select the correct answer using the code given below the lists:",
    "list1Title": "List-I (Type of Strength)",
    "list2Title": "List-II (Characteristic)",
    "list1": {
      "A": "Yield Strength",
      "B": "Ultimate Strength",
      "C": "Fundamental Strength",
      "D": "Failure Strength"
    },
    "list2": {
      "1": "Highest stress amount the rock experienced before rupturing",
      "2": "Stress at which the rock ruptures",
      "3": "Highest stress which the rock is able to withstand regardless of time",
      "4": "Stress above which permanent deformation occurs in the rocks"
    },
    "options": {
      "a": "A-2, B-1, C-3, D-4",
      "b": "A-4, B-1, C-3, D-2",
      "c": "A-2, B-3, C-1, D-4",
      "d": "A-4, B-3, C-1, D-2"
    },
    "ans": "b",
    "pairNotes": {
      "A": "Yield strength is the elastic-limit threshold stress above which permanent (plastic) deformation begins (4).",
      "B": "Ultimate strength is the peak (maximum) stress reached on the stress–strain curve prior to rupture (1).",
      "C": "Fundamental strength is the maximum stress a rock can sustain indefinitely without creep/rupture regardless of time (3).",
      "D": "Failure (rupture/breaking) strength is the exact stress at the instant of fracture/rupture (2)."
    },
    "summary": "A-4 (Yield), B-1 (Ultimate), C-3 (Fundamental), D-2 (Failure strength).",
    "optionNotes": {
      "a": "Incorrect — swaps yield strength and failure strength.",
      "b": "Correct — exact match A-4, B-1, C-3, D-2.",
      "c": "Incorrect — mismatches all four strength definitions.",
      "d": "Incorrect — swaps ultimate strength and fundamental strength."
    }
  },
  {
    "year": 2026,
    "no": 14,
    "type": "statement",
    "tags": [
      "Rheology",
      "Viscosity",
      "Competency"
    ],
    "q": "Consider the following statements regarding viscous materials:",
    "statements": [
      "Relative viscosity is related to competency, which is the resistance of layers or objects to flow.",
      "Viscous deformation implies dependence of stress on strain rate.",
      "Perfectly viscous materials are also known as Newtonian fluid."
    ],
    "promptTail": "Which of the statement(s) given above is/are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "1 only",
      "c": "2 and 3 only",
      "d": "1, 2 and 3"
    },
    "ans": "d",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Competent layers have high effective viscosity relative to adjacent incompetent (low-viscosity) layers."
      },
      {
        "truth": true,
        "reason": "In viscous rheology ($\\sigma = \\eta \\dot{\\varepsilon}$), stress is a function of strain rate $\\dot{\\varepsilon}$ (unlike elasticity where stress depends on strain $\\varepsilon$)."
      },
      {
        "truth": true,
        "reason": "A perfectly (linearly) viscous material with constant viscosity $\\eta$ ($\\tau = \\eta \\dot{\\gamma}$) is a Newtonian fluid."
      }
    ],
    "summary": "All three statements are textbook viscous rheology principles (Fossen).",
    "optionNotes": {
      "a": "Incorrect — omits true Statement 3.",
      "b": "Incorrect — omits true Statements 2 and 3.",
      "c": "Incorrect — omits true Statement 1.",
      "d": "Correct — Statements 1, 2, and 3 are all true."
    }
  },
  {
    "year": 2026,
    "no": 15,
    "type": "match",
    "tags": [
      "Lineation",
      "Fabrics"
    ],
    "q": "Match List-I (Type of linear fabric) with List-II (Characteristic) and select the correct answer using the code given below the lists:",
    "list1Title": "List-I (Linear Fabric)",
    "list2Title": "List-II (Characteristic)",
    "list1": {
      "A": "Surface lineation",
      "B": "Mineral lineation",
      "C": "Rodding",
      "D": "Crenulation lineation",
      "E": "Lineament"
    },
    "list2": {
      "1": "Linear structures on Earth's surface seen from satellite images",
      "2": "Numerous parallel hinges of millimeter-dimension folds",
      "3": "Elongated mineral aggregates easily distinguishable from the rest of the rock",
      "4": "Penetrative parallel arrangement of elongate minerals in a rock",
      "5": "Slickenlines"
    },
    "options": {
      "a": "A-1, B-5, C-2, D-3, E-4",
      "b": "A-2, B-3, C-4, D-1, E-5",
      "c": "A-5, B-2, C-4, D-3, E-1",
      "d": "A-5, B-4, C-3, D-2, E-1"
    },
    "ans": "d",
    "pairNotes": {
      "A": "Surface lineations occur strictly on discrete slip surfaces — classic example: slickenlines on fault planes (5).",
      "B": "Mineral lineation is the penetrative parallel alignment of elongate crystals like hornblende or sillimanite (4).",
      "C": "Rodding consists of distinct, elongated monomineralic rods/aggregates (commonly quartz) standing out from the host rock (3).",
      "D": "Crenulation lineation is defined by dense, parallel millimeter-scale microfold hinge lines on a foliation surface (2).",
      "E": "Lineaments are regional-scale linear topographic/geologic alignments visible on satellite imagery or aerial photos (1)."
    },
    "summary": "A-5 (Surface → Slickenlines), B-4 (Mineral), C-3 (Rodding), D-2 (Crenulation), E-1 (Lineament).",
    "optionNotes": {
      "a": "Incorrect — mismatches all five fabrics.",
      "b": "Incorrect — mismatches all five fabrics.",
      "c": "Incorrect — scrambles B, C, and D.",
      "d": "Correct — exact match A-5, B-4, C-3, D-2, E-1."
    }
  },
  {
    "year": 2026,
    "no": 16,
    "type": "statement",
    "tags": [
      "Boudinage",
      "Extension",
      "Competency"
    ],
    "q": "Consider the following statements regarding boudinage structure:",
    "statements": [
      "Boudinage structure always indicates layer-parallel shortening.",
      "Boudins are more or less regularly shaped and spaced fragments of competent layers or foliation.",
      "Shape of the boudins reflects the viscosity contrast at the time of deformation.",
      "Rectangular boudins imply higher competence contrast and more brittle deformation than barrel-shaped ones."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "1, 2 and 3",
      "b": "2, 3 and 4",
      "c": "3 and 4 only",
      "d": "1 and 4"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": false,
        "reason": "Boudinage indicates layer-parallel EXTENSION (stretching), NOT shortening (layer-parallel shortening produces folds!)."
      },
      {
        "truth": true,
        "reason": "Boudins are regularly spaced, sausage-like segments of a stretched competent layer surrounded by ductile matrix."
      },
      {
        "truth": true,
        "reason": "Boudin geometry (rectangular, barrel-shaped, fish-mouth, pinch-and-swell) directly reflects competence/viscosity contrast during stretching."
      },
      {
        "truth": true,
        "reason": "High viscosity contrast + brittle fracture produces sharp rectangular/blocky boudins; lower contrast + ductile necking yields barrel-shaped or pinch-and-swell boudins."
      }
    ],
    "summary": "Boudinage = layer-parallel EXTENSION (so 1 is false), while 2, 3, and 4 are classic Fossen boudin principles.",
    "optionNotes": {
      "a": "Incorrect — Statement 1 is false (boudinage = extension, not shortening).",
      "b": "Correct — Statements 2, 3, and 4 are all true.",
      "c": "Incorrect — omits true Statement 2.",
      "d": "Incorrect — includes false Statement 1."
    }
  },
  {
    "year": 2026,
    "no": 17,
    "type": "assertion",
    "tags": [
      "Folds",
      "Parasitic Folds",
      "Order of Folds"
    ],
    "q": "Consider the following statements regarding order of folds:",
    "statements": [
      "Parasitic folds are high-order folds.",
      "First-order folds are generally regional-scale features."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both statement I and statement II are true and statement II is the correct explanation of statement I",
      "b": "Both statement I and statement II are true and statement II is not the correct explanation of statement I",
      "c": "Statement I is true but statement II is false",
      "d": "Statement I is false but statement II is true"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "In fold hierarchy, the largest host structure is the 1st-order fold, while progressively smaller minor/parasitic folds (S, Z, M folds) on its limbs and hinge are 2nd-, 3rd-, and higher-order folds."
      },
      {
        "truth": true,
        "reason": "First-order folds are indeed major regional-scale structures (km-scale anticlinoria/synclinoria), though stating their regional scale does not explain why minor folds are called parasitic/high-order."
      }
    ],
    "summary": "Both statements are individually true (1st-order = regional host fold; higher orders = smaller parasitic folds), but Statement II does not causally explain Statement I.",
    "optionNotes": {
      "a": "Incorrect — Statement II describes the scale of 1st-order folds rather than explaining why parasitic folds are high-order.",
      "b": "Correct — both statements are individually true without a direct cause–effect explanation.",
      "c": "Incorrect — Statement II is true.",
      "d": "Incorrect — Statement I is true."
    }
  },
  {
    "year": 2026,
    "no": 18,
    "type": "assertion",
    "tags": [
      "Faults",
      "Ramps",
      "Step-Over"
    ],
    "q": "Consider the following statements regarding fault ramps:",
    "statements": [
      "An individual fault surface generally is not a flat surface but may have ramps connecting different segments of the fault.",
      "If a fault is segmented but segments are not connected by a distinct ramp fracture, the structure is a step-over."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both statement I and statement II are true and statement II is the correct explanation of statement I",
      "b": "Both statement I and statement II are true and statement II is not the correct explanation of statement I",
      "c": "Statement I is true but statement II is false",
      "d": "Statement I is false but statement II is true"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Real faults are rarely perfectly planar; they commonly step across strata via ramps (frontal, lateral, oblique) linking flat segments."
      },
      {
        "truth": true,
        "reason": "When two en-echelon fault segments are offset without a connecting breach/ramp fracture, the overlapping relay zone is termed a step-over (soft-linked relay ramp)."
      }
    ],
    "summary": "Both statements are accurate fault-geometry definitions (Fossen), describing two distinct cases (hard-linked ramp vs. unlinked step-over), so Statement II is not the explanation of Statement I.",
    "optionNotes": {
      "a": "Incorrect — Statement II defines an unlinked step-over, which does not explain why individual faults have ramps (Statement I).",
      "b": "Correct — both statements are individually true, describing contrasting linkage geometries.",
      "c": "Incorrect — Statement II is true.",
      "d": "Incorrect — Statement I is true."
    }
  },
  {
    "year": 2026,
    "no": 19,
    "type": "mcq",
    "tags": [
      "Mohr Circle",
      "Stress",
      "Differential Stress"
    ],
    "q": "The diameter of a Mohr circle for stress equals:",
    "options": {
      "a": "The maximum principal stress ($\\sigma_1$)",
      "b": "The intermediate principal stress ($\\sigma_2$)",
      "c": "The minimum principal stress ($\\sigma_3$)",
      "d": "The difference of maximum and minimum principal stresses ($\\sigma_1 - \\sigma_3$)"
    },
    "ans": "d",
    "summary": "The Mohr circle spans from $\\sigma_3$ to $\\sigma_1$ along the normal-stress axis: center $= (\\sigma_1 + \\sigma_3)/2$, radius $= (\\sigma_1 - \\sigma_3)/2$ (= maximum shear stress $\\tau_{\\max}$), and DIAMETER $= \\sigma_1 - \\sigma_3$ (= differential stress).",
    "optionNotes": {
      "a": "Incorrect — diameter equals $\\sigma_1$ only in the special uniaxial case where $\\sigma_3 = 0$.",
      "b": "Incorrect — $\\sigma_2$ lies between $\\sigma_3$ and $\\sigma_1$ and does not determine the outer circle's diameter.",
      "c": "Incorrect — $\\sigma_3$ is simply the left-most intercept on the horizontal axis.",
      "d": "Correct — diameter $= \\sigma_1 - \\sigma_3$ (differential stress)."
    }
  },
  {
    "year": 2026,
    "no": 20,
    "type": "assertion",
    "tags": [
      "Shear Zones",
      "Mylonite",
      "S-C Fabric"
    ],
    "q": "Consider the following statements regarding shear bands in S–C mylonite:",
    "statements": [
      "A set of shear bands that commonly form parallel to the wall of the main shear zone are the C-surfaces.",
      "C-surfaces are small-scale shear zones that affect the foliation within the main shear zone."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both statement I and statement II are true and statement II is the correct explanation of statement I",
      "b": "Both statement I and statement II are true and statement II is not the correct explanation of statement I",
      "c": "Statement I is true but statement II is false",
      "d": "Statement I is false but statement II is true"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "In Lister & Snoke / Berthé S–C mylonites, C-planes ('cisaillement' = shear) are discrete shear bands oriented parallel to the walls/margins of the main shear zone."
      },
      {
        "truth": true,
        "reason": "C-surfaces act as miniature discrete shear zones that deflect and curve the oblique S-foliation ('schistosité') into sigmoidal shapes."
      }
    ],
    "summary": "Both statements are true textbook facts about C-surfaces in S–C mylonites (Statement II describes what C-surfaces do to S-foliation rather than explaining why they lie parallel to the shear-zone wall).",
    "optionNotes": {
      "a": "Incorrect — Statement II describes the effect of C-surfaces on S-foliation, not the reason C-surfaces align parallel to the shear zone wall.",
      "b": "Correct — both statements are individually true, complementary descriptions of C-surfaces.",
      "c": "Incorrect — Statement II is true.",
      "d": "Incorrect — Statement I is true."
    }
  },
  {
    "year": 2026,
    "no": 21,
    "type": "assertion",
    "tags": [
      "Shear Zones",
      "Mica Fish",
      "Kinematic Indicators"
    ],
    "q": "Consider the following statements regarding mica fish structure:",
    "statements": [
      "Mica fish can be regarded as a type of S–C structure.",
      "Mica fish are commonly seen to be confined by shear bands."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both statement I and statement II are true and statement II is the correct explanation of statement I",
      "b": "Both statement I and statement II are true and statement II is not the correct explanation of statement I",
      "c": "Statement I is true but statement II is false",
      "d": "Statement I is false but statement II is true"
    },
    "ans": "a",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Mica fish (lozenge/lenticular single mica porphyroclasts with tapered tails) are a classic microscale manifestation of S–C / C' fabric geometry in mylonites (Lister & Snoke Type II S–C mylonites)."
      },
      {
        "truth": true,
        "reason": "Because the oblique mica cleavage (S) is bounded top and bottom by synthetic C- or C'-shear bands along which dynamic recrystallization trails off, this confinement by shear bands directly explains why mica fish constitute a type of S–C structure."
      }
    ],
    "summary": "Mica fish are bounded by C/C' shear bands (Statement II), which directly gives them their S–C kinematic geometry (Statement I).",
    "optionNotes": {
      "a": "Correct — confinement of oblique mica grains between bounding shear bands directly makes mica fish an S–C structure.",
      "b": "Incorrect — Statement II is the direct structural reason for Statement I.",
      "c": "Incorrect — Statement II is true.",
      "d": "Incorrect — Statement I is true."
    }
  },
  {
    "year": 2026,
    "no": 22,
    "type": "statement",
    "tags": [
      "Geological Maps",
      "Rule of V",
      "Plunging Folds"
    ],
    "q": "Consider the following statements regarding V-rules of geological maps:",
    "statements": [
      "A plunging anticline whose axis plunges in the direction opposite to the slope of the valley floor will form a V upstream.",
      "If the axis of the anticline plunges in the same direction as the valley floor, the V points downstream, if the fold plunge is more than the valley slope.",
      "An asymmetric fold defines an asymmetric V in a valley.",
      "A unit defining a fold whose axis lies across the axis of a valley appears as two outcrop belts."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "1, 3 and 4 only",
      "c": "2, 3 and 4 only",
      "d": "1, 2, 3 and 4"
    },
    "ans": "d",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Just like an upstream-dipping bed, an anticline plunging upstream (opposite to valley slope) forms an upstream-pointing V across the valley."
      },
      {
        "truth": true,
        "reason": "When an anticline plunges downstream STEEPER than the valley floor slope, the closure V points downstream."
      },
      {
        "truth": true,
        "reason": "Because one limb dips steeper than the other, an asymmetric fold produces unequal V-arms (an asymmetric V) across a valley."
      },
      {
        "truth": true,
        "reason": "When a fold axis crosses a valley transversely, erosion cuts through the fold exposing the two limbs as two separate outcrop belts."
      }
    ],
    "summary": "All four statements accurately extend the Rule of V's from homoclinal beds to plunging and asymmetric folds.",
    "optionNotes": {
      "a": "Incorrect — omits true Statements 3 and 4.",
      "b": "Incorrect — omits true Statement 2.",
      "c": "Incorrect — omits true Statement 1.",
      "d": "Correct — all 1, 2, 3, and 4 are true map V-rules for folds."
    }
  },
  {
    "year": 2026,
    "no": 23,
    "type": "statement",
    "tags": [
      "Thrust Tectonics",
      "Klippe",
      "Window",
      "Geological Maps"
    ],
    "q": "On a geological map, closed outcrop patterns are bounded from all sides by thrusts. Which of the following interpretations of the outcrop patterns are correct?",
    "statements": [
      "It may represent a nappe.",
      "It may represent a klippe.",
      "It may represent a tectonic window.",
      "It may represent a diapiric fold/salt dome."
    ],
    "promptTail": "Select the answer using the code given below:",
    "options": {
      "a": "1 and 2 only",
      "b": "2 and 3 only",
      "c": "1, 2 and 3",
      "d": "1, 3 and 4"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": false,
        "reason": "A nappe is the entire regional allochthonous thrust sheet (open/connected to its root zone), not an isolated closed erosional ring."
      },
      {
        "truth": true,
        "reason": "A KLIPPE is an isolated erosional remnant of an overlying thrust sheet (older rocks inside, younger autochthon outside) completely surrounded by a closed thrust trace (teeth pointing inward)."
      },
      {
        "truth": true,
        "reason": "A TECTONIC WINDOW (fenster) is an erosional hole cut through a thrust sheet exposing underlying autochthon (younger inside, older outside), completely bounded by a closed thrust trace (teeth pointing outward)."
      },
      {
        "truth": false,
        "reason": "Salt domes/diapirs produce closed stratigraphic outcrop rings, NOT rings bounded on all sides by thrust faults."
      }
    ],
    "summary": "Closed outcrop rings bounded completely by a thrust fault represent either a KLIPPE (remnant of hanging wall) or a TECTONIC WINDOW (hole exposing footwall).",
    "optionNotes": {
      "a": "Incorrect — omits tectonic window (3) and includes regional nappe (1).",
      "b": "Correct — Statements 2 (klippe) and 3 (tectonic window) are the exact two closed thrust-bounded map patterns.",
      "c": "Incorrect — a nappe is the full sheet, not specifically an isolated closed thrust-bounded outlier.",
      "d": "Incorrect — salt domes are not bounded on all sides by thrusts."
    }
  },
  {
    "year": 2026,
    "no": 24,
    "type": "mcq",
    "tags": [
      "Stereonet",
      "Projections"
    ],
    "q": "Which one of the following statements is NOT true for stereographic projection of structural data?",
    "options": {
      "a": "The structural data are plotted on a stereonet overlay as the lower half of the projection sphere.",
      "b": "A plane is plotted as a line, and a line as a point on the stereonet.",
      "c": "A horizontal bed will be plotted as the large primitive circle and a dipping bed along the small circle girdle.",
      "d": "Anticline and syncline cannot be differentiated by plotting the dips of the fold limbs on the stereonet."
    },
    "ans": "c",
    "summary": "Every dipping plane passes through the center of the projection sphere, so it ALWAYS plots as a GREAT CIRCLE (cyclographic trace) on a stereonet—NEVER as a small circle!",
    "optionNotes": {
      "a": "True — structural geology universally uses lower-hemisphere equal-area (Schmidt) or equal-angle (Wulff) projections.",
      "b": "True — a plane plots as a great-circle arc (line) and a linear feature plots as a single point.",
      "c": "NOT true (Answer) — a dipping bed plots along a GREAT CIRCLE, NOT a small circle (small circles represent cones/rotations around an axis).",
      "d": "True — stereonets preserve only orientations (not spatial position or stratigraphic younging), so two opposing limb dips alone cannot distinguish an anticline from a syncline."
    }
  }
]);
