// ============================================================================
// UPSC GSI PRELIMS — PHYSICAL GEOLOGY (2020–2026 | 83 PYQs)
// Modular data file for GeoPYQ Studio
// ============================================================================

window.PYQ_DB.register('GSI', 'physical', [
  {
    "year": 2020,
    "no": 1,
    "type": "mcq",
    "tags": [
      "Stratigraphy",
      "Correlation",
      "Physical Continuity"
    ],
    "q": "The 'Correlation' determines the age relationship between rock units or geological events in separate areas, whereas 'Physical Continuity' is:",
    "options": {
      "a": "To trace physically the course/source of a rock unit between two different places",
      "b": "The correlation of two rock units according to the geological time scale",
      "c": "The lateral correlation of rocks which are exposed across a wide physical gap",
      "d": "The correlation of two rock units on the basis of their same physical and chemical character"
    },
    "ans": "a",
    "summary": "Physical continuity is the most direct method of stratigraphic correlation: walking out or tracing an uninterrupted rock bed continuously across the terrain between two localities.",
    "optionNotes": {
      "a": "Correct — physically tracing a continuous rock stratum from one outcrop to another establishes physical continuity directly.",
      "b": "Incorrect — correlating units by age on the geological time scale is chronostratigraphic / time correlation.",
      "c": "Incorrect — when a wide physical gap interrupts the outcrop, physical continuity is broken and you must rely on lithologic similarity or fossils instead.",
      "d": "Incorrect — matching units by similar composition/texture across gaps is lithologic correlation, not physical continuity."
    }
  },
  {
    "year": 2020,
    "no": 2,
    "type": "mcq",
    "tags": [
      "Geochronology",
      "Radiometric Dating",
      "Formulas"
    ],
    "q": "Consider the following regarding a rock sample: $T$ is the half-life of the radioactive substance, $N_p$ is the number of atoms of parent radioactive substance present today, and $N_d$ is the number of atoms of the daughter product. The age of a rock sample is determined by which one of the following equations?",
    "options": {
      "a": "$3.323 \\, T \\log_{10} \\left[1 - \\dfrac{N_d}{N_p}\\right]$",
      "b": "$3.323 \\, T \\log_{10} \\left[1 + \\dfrac{N_p}{N_d}\\right]$",
      "c": "$3.323 \\, T \\log_{10} \\left[1 - \\dfrac{N_p}{N_d}\\right]$",
      "d": "$3.323 \\, T \\log_{10} \\left[1 + \\dfrac{N_d}{N_p}\\right]$"
    },
    "ans": "d",
    "summary": "From $t = \\frac{1}{\\lambda} \\ln\\left(1 + \\frac{N_d}{N_p}\\right)$ with $\\lambda = \\frac{\\ln 2}{T}$ and $\\ln x = 2.3026 \\log_{10} x$, we get $\\frac{2.3026}{0.69315} = 3.322 \\approx 3.323$, giving $t = 3.323 \\, T \\log_{10}\\left(1 + \\frac{N_d}{N_p}\\right)$.",
    "optionNotes": {
      "a": "Incorrect — uses a minus sign instead of plus; because $N_0 = N_p + N_d$, the ratio $N_0/N_p = 1 + N_d/N_p$ is always $>1$.",
      "b": "Incorrect — inverts the ratio to $N_p/N_d$ instead of daughter-to-parent $N_d/N_p$.",
      "c": "Incorrect — both inverts the ratio and uses a minus sign.",
      "d": "Correct — exact base-10 logarithmic form of the radioactive age equation ($2.3026 / 0.693 = 3.323$)."
    }
  },
  {
    "year": 2020,
    "no": 3,
    "type": "mcq",
    "tags": [
      "Soils",
      "Weathering",
      "Climate"
    ],
    "q": "In a 'humid temperate climate', rocks are weathered predominantly by a combination of both disintegration and decomposition, resulting in the formation of:",
    "options": {
      "a": "Black cotton soil",
      "b": "Lateritic soil",
      "c": "Podzol soil",
      "d": "Sandy soil"
    },
    "ans": "c",
    "summary": "Podzols (spodosols) are acidic, heavily leached ash-grey soils characteristic of cool, humid temperate climates (coniferous/mixed forests) where both physical disintegration and chemical leaching operate.",
    "optionNotes": {
      "a": "Incorrect — black cotton soil (vertisol/regur) forms on basaltic parent rocks in warm, semi-arid to sub-humid tropical climates.",
      "b": "Incorrect — lateritic soils (oxisols) form by intense chemical decomposition in hot, wet tropical/equatorial climates.",
      "c": "Correct — podzols are the classic zonal soil of humid temperate regions with acidic humus leaching.",
      "d": "Incorrect — sandy soil is a textural class (e.g., arid/coastal/quartz-rich parent), not the diagnostic zonal soil of humid temperate climates."
    }
  },
  {
    "year": 2020,
    "no": 4,
    "type": "mcq",
    "tags": [
      "Earth Evolution",
      "Atmosphere",
      "Volcanism"
    ],
    "q": "The molten spheroidal mass that the Earth originally was started cooling with the result that a solid crust was formed over a molten core. The process of gradual release of previously dissolved gases in molten magma is called:",
    "options": {
      "a": "Degassing",
      "b": "Diagenesis",
      "c": "Decomposition",
      "d": "Disintegration"
    },
    "ans": "a",
    "summary": "Volcanic degassing (outgassing) released volatiles ($\\text{H}_2\\text{O}, \\text{CO}_2, \\text{N}_2, \\text{SO}_2$) trapped inside the early Earth's interior, creating the secondary atmosphere and oceans.",
    "optionNotes": {
      "a": "Correct — degassing (outgassing) is the exsolution and escape of dissolved volatile gases from cooling/rising magma.",
      "b": "Incorrect — diagenesis is the low-temperature/low-pressure physical and chemical alteration of sediments into sedimentary rock.",
      "c": "Incorrect — decomposition refers to chemical weathering/breakdown of minerals at Earth's surface.",
      "d": "Incorrect — disintegration refers to physical/mechanical fragmentation of rocks."
    }
  },
  {
    "year": 2020,
    "no": 5,
    "type": "mcq",
    "tags": [
      "Volcanism",
      "Plate Tectonics",
      "Flood Basalts"
    ],
    "q": "The volcanism of island arcs and continental-margin orogens is associated with plate convergence. More extensive vast sheets of basaltic lavas which have formed on the continents at various times in the past are referred to as:",
    "options": {
      "a": "Continental flood basalts",
      "b": "Mid-oceanic lava flow",
      "c": "Andesitic lava flow",
      "d": "Rhyolitic lava flow"
    },
    "ans": "a",
    "summary": "Continental flood basalts (traps / Large Igneous Provinces, e.g., Deccan Traps, Siberian Traps, Columbia River Basalts) are colossal, low-viscosity fissure-erupted basaltic sheets covering hundreds of thousands of $\\text{km}^2$ on continents.",
    "optionNotes": {
      "a": "Correct — vast subaerial basaltic plateaus erupted through continental fissures (typically linked to mantle plumes/rifting).",
      "b": "Incorrect — mid-oceanic lava flows (pillow basalts) erupt submarine along divergent oceanic ridges, not on continents.",
      "c": "Incorrect — andesitic lavas are intermediate, viscous, and build steep stratovolcanoes at subduction arcs rather than vast flat sheets.",
      "d": "Incorrect — rhyolitic lavas are highly viscous felsic magmas forming domes or explosive ignimbrites, not basaltic sheets."
    }
  },
  {
    "year": 2020,
    "no": 6,
    "type": "mcq",
    "tags": [
      "Isostasy",
      "Crust",
      "Mantle"
    ],
    "q": "Isostatic adjustment is:",
    "options": {
      "a": "The horizontal movement of crustal rock tending to rise or sink gradually until they are balanced by the weight of displaced mantle rocks",
      "b": "The vertical movement of crustal rock tending to rise and sink gradually until they are balanced by the weight of displaced mantle rocks",
      "c": "Shrinking of crust rock during the process of convergent plate boundary movement which is equal to applied stress",
      "d": "Rearrangement of morphological features at the surface of Earth after removal of applied pressure"
    },
    "ans": "b",
    "summary": "Isostasy is the gravitational buoyancy equilibrium of rigid lithosphere floating on the ductile asthenosphere; loading (ice/sediment) causes vertical subsidence and unloading (erosion/deglaciation) causes vertical uplift.",
    "optionNotes": {
      "a": "Incorrect — isostatic adjustment is strictly VERTICAL (buoyancy-driven rising/sinking), not horizontal movement.",
      "b": "Correct — gradual vertical uplift or subsidence of crustal blocks until Archimedes buoyancy equilibrium is restored with the displaced mantle.",
      "c": "Incorrect — horizontal crustal shortening/thickening at convergent boundaries is tectonic deformation, not isostatic adjustment itself.",
      "d": "Incorrect — vague surface rearrangement; isostasy specifically involves vertical crustal-mantle buoyancy balance."
    }
  },
  {
    "year": 2020,
    "no": 7,
    "type": "mcq",
    "tags": [
      "Glacial Landforms",
      "Erosion"
    ],
    "q": "The 'truncated spurs' are erosional landscapes associated with valley glaciers; these are:",
    "options": {
      "a": "Sharp peaks that remain after cirques have cut back into a mountain on several sides",
      "b": "Frost wedging on the rocks exposed above the glacier, steepening and cutting back the side wall of the valley",
      "c": "Lower parts of ridges that have been carved into triangular facets by glacial erosion",
      "d": "Steep-sided, rounded hollow carved into a mountain at the head of a glacial valley"
    },
    "ans": "c",
    "summary": "As a valley glacier straightens and widens a former V-shaped river valley into a U-shaped glacial trough, it shears off the interlocking valley spurs, leaving steep triangular cliff facets called truncated spurs.",
    "optionNotes": {
      "a": "Incorrect — sharp pyramidal peaks carved by 3+ headward-eroding cirques are horns (e.g., Matterhorn).",
      "b": "Incorrect — describes frost shattering / bergschrund headwall steepening rather than truncated spurs.",
      "c": "Correct — interlocking ridge ends sliced off into blunt triangular facets along the walls of a U-shaped glacial trough.",
      "d": "Incorrect — steep-sided amphitheater hollow at the head of a glacial valley is a cirque (corrie)."
    }
  },
  {
    "year": 2020,
    "no": 8,
    "type": "mcq",
    "tags": [
      "Fluvial",
      "Hydrology",
      "Drainage Basin"
    ],
    "q": "The quantity of water which enters stream channels in a drainage basin over a specified period of time can be determined by a:",
    "options": {
      "a": "Channel steepness equation",
      "b": "Stream length gradient equation",
      "c": "Water-balance equation",
      "d": "Darcy equation"
    },
    "ans": "c",
    "summary": "The hydrologic water-balance equation ($P = Q + ET + \\Delta S$) quantifies runoff/streamflow ($Q$) entering channels over time from precipitation ($P$), evapotranspiration ($ET$), and storage change ($\\Delta S$).",
    "optionNotes": {
      "a": "Incorrect — channel steepness index ($k_s$) evaluates tectonic uplift vs bedrock incision, not water volume.",
      "b": "Incorrect — stream length-gradient index ($SL$) detects knickpoints and lithologic/tectonic perturbations along a river profile.",
      "c": "Correct — water-balance (water-budget) equation accounts for all inflows, outflows, and storage to calculate basin stream discharge.",
      "d": "Incorrect — Darcy's law ($Q = -KiA$) calculates groundwater flow through porous media, not total surface basin water yield."
    }
  },
  {
    "year": 2020,
    "no": 9,
    "type": "mcq",
    "tags": [
      "Glacial Landforms",
      "Glaciers",
      "Crevasses"
    ],
    "q": "Crevasses form along the:",
    "options": {
      "a": "Margins of glaciers in places where the path is curved",
      "b": "Bedrock, by the marking of boulders that are dragged at the base of an ice sheet",
      "c": "Grinding of rocks into a powder of fine fragments of silt and clay size",
      "d": "Marking on rock in the form of scratches by the sharp corner of rock fragments"
    },
    "ans": "a",
    "summary": "Crevasses are deep brittle tension fractures in the upper ~30–50 m rigid zone of a glacier caused by tensile/shear stresses where ice accelerates over steep slopes or bends around curved valley margins.",
    "optionNotes": {
      "a": "Correct — differential flow velocity along curved valley walls generates chevron/marginal crevasses in the brittle upper ice.",
      "b": "Incorrect — describes glacial grooves/striations carved into bedrock.",
      "c": "Incorrect — describes rock flour (glacial milk) produced by subglacial abrasion.",
      "d": "Incorrect — describes glacial striations scratched on bedrock."
    }
  },
  {
    "year": 2020,
    "no": 10,
    "type": "mcq",
    "tags": [
      "Fluvial",
      "Sediment Transport",
      "Hjulstrom"
    ],
    "q": "The threshold flow velocity at which a particle settles to a channel bed is known as:",
    "options": {
      "a": "Fall velocity",
      "b": "Increasing velocity",
      "c": "Decreasing velocity",
      "d": "Runoff velocity"
    },
    "ans": "a",
    "summary": "Fall velocity (settling velocity) is the terminal velocity of a grain settling through fluid—and on the Hjulström diagram, the deposition threshold velocity below which a transported particle drops onto the bed.",
    "optionNotes": {
      "a": "Correct — fall (settling) velocity marks the threshold below which turbulence can no longer suspend/transport a grain and deposition begins.",
      "b": "Incorrect — not a standard sediment-transport threshold term.",
      "c": "Incorrect — not a standard sediment-transport threshold term.",
      "d": "Incorrect — runoff velocity refers to overland/hillslope flow speed, not the particle settling threshold."
    }
  },
  {
    "year": 2020,
    "no": 11,
    "type": "mcq",
    "tags": [
      "Soils",
      "Pedalfer",
      "Weathering"
    ],
    "q": "Pedalfer is a type of soil in a wet climate; it is formed by:",
    "options": {
      "a": "An effective downward leaching due to high rainfall and acids produced by the decay of abundant humus",
      "b": "An upward movement of soil water beneath the land surface characterized by little leaching and scant humus",
      "c": "The cementation of clay particles, silica and iron compounds that have accumulated at the B horizon",
      "d": "An intense and deep weathering in tropical regions where silica disintegrates into clay and mica"
    },
    "ans": "a",
    "summary": "Pedalfer ('Ped-Al-Fe': aluminium + iron rich) develops in humid temperate/forest climates (>60 cm/yr rainfall) where downward-percolating acidic waters leach soluble $\\text{CaCO}_3$ completely out and concentrate Al/Fe oxides and clay in the B-horizon.",
    "optionNotes": {
      "a": "Correct — abundant rainfall and organic humic acids drive strong downward leaching of soluble bases, enriching Al and Fe.",
      "b": "Incorrect — describes Pedocal (arid/semi-arid soils where upward capillary evaporation precipitates caliche/$\\text{CaCO}_3$).",
      "c": "Incorrect — describes hardpan/duricrust cementation rather than the general genetic process of pedalfer formation.",
      "d": "Incorrect — describes tropical lateritization (and silica leaches out rather than disintegrating into mica)."
    }
  },
  {
    "year": 2020,
    "no": 12,
    "type": "mcq",
    "tags": [
      "Weathering",
      "Mechanical Weathering",
      "Abrasion"
    ],
    "q": "Abrasion is a process that can mechanically weather rock, and involves:",
    "options": {
      "a": "Solvent action of water which attacks the mineral structure for disintegration",
      "b": "Disintegration of rock masses by the process of frost wedging",
      "c": "Exposing fresh country rock to the surface due to the removal of overlying weathered material",
      "d": "Grinding away of rocks by friction and impact during transportation"
    },
    "ans": "d",
    "summary": "Abrasion is mechanical wearing, scouring, and grinding of rock surfaces by friction and collision of sediment particles carried by rivers, wind, waves, or glaciers.",
    "optionNotes": {
      "a": "Incorrect — describes chemical dissolution/hydrolysis, not mechanical abrasion.",
      "b": "Incorrect — describes freeze-thaw (frost wedging / gelifraction), not abrasion.",
      "c": "Incorrect — describes unloading/denudation (which triggers exfoliation/sheeting).",
      "d": "Correct — physical grinding, scraping, and impact by moving sediment clasts."
    }
  },
  {
    "year": 2021,
    "no": 1,
    "type": "mcq",
    "tags": [
      "Uniformitarianism",
      "Geologic Principles"
    ],
    "q": "The principle of uniformitarianism states that:",
    "options": {
      "a": "The same external and internal processes that we recognize today have been operating consistently throughout most of Earth's history",
      "b": "The rate of external and internal processes that we recognize today has been operating consistently throughout most of Earth's history",
      "c": "The rate of rock cycles has been constant throughout Earth's history",
      "d": "The rate of rock cycles has changed through the different periods of Earth's history"
    },
    "ans": "a",
    "summary": "Modern uniformitarianism (Hutton/Lyell: 'the present is the key to the past') holds that the same physical laws and geological PROCESSES operated throughout Earth's history—even though their RATES and intensities varied.",
    "optionNotes": {
      "a": "Correct — focuses on the continuity of geological PROCESSES (both exogenic and endogenic), not fixed rates.",
      "b": "Incorrect — classic exam trap: rates have NOT been constant (e.g., faster Archean mantle convection, episodic glaciations/impacts).",
      "c": "Incorrect — rock-cycle rates fluctuate over supercontinent cycles and Earth's thermal evolution.",
      "d": "Incorrect — while true in fact, this does not define the principle of uniformitarianism."
    }
  },
  {
    "year": 2021,
    "no": 2,
    "type": "mcq",
    "tags": [
      "Solar System",
      "Origin of Earth"
    ],
    "q": "Which one of the following is the most widely accepted model of the 'evolutionary theories of solar system'?",
    "options": {
      "a": "Nebular hypothesis",
      "b": "Planetesimal hypothesis",
      "c": "Gaseous tidal hypothesis",
      "d": "Gas dust cloud hypothesis"
    },
    "ans": "a",
    "summary": "The Solar Nebular Hypothesis (Kant 1755, Laplace 1796, modernized as the Solar Nebular Disk Model) is the universally accepted evolutionary model explaining how the Sun and planets condensed from a rotating cloud of interstellar gas and dust.",
    "optionNotes": {
      "a": "Correct — the nebular hypothesis (modernized) is the standard evolutionary consensus model of solar system origin.",
      "b": "Incorrect — Chamberlin-Moulton's planetesimal hypothesis is a catastrophic (near-collision with a passing star) theory, now rejected.",
      "c": "Incorrect — Jeans-Jeffreys' gaseous tidal hypothesis is also a discredited catastrophic encounter theory.",
      "d": "Incorrect — Otto Schmidt's gas-dust cloud hypothesis is a capture theory rather than the standard nebular consensus."
    }
  },
  {
    "year": 2021,
    "no": 3,
    "type": "mcq",
    "tags": [
      "Earth Interior",
      "Discontinuities"
    ],
    "q": "The boundary between the sial and sima is called:",
    "options": {
      "a": "Gutenberg discontinuity",
      "b": "Mohorovicic discontinuity",
      "c": "Conrad discontinuity",
      "d": "Gutenberg-Weichert discontinuity"
    },
    "ans": "c",
    "summary": "The Conrad discontinuity (~15–20 km depth inside continental crust) marks the seismic transition between the upper granitic crust (Sial) and the lower basaltic/mafic crust (Sima).",
    "optionNotes": {
      "a": "Incorrect — Gutenberg discontinuity (~2,900 km) separates the lower mantle from the liquid outer core.",
      "b": "Incorrect — Mohorovičić discontinuity (Moho) separates the entire crust from the underlying ultramafic mantle.",
      "c": "Correct — Conrad discontinuity separates upper continental crust (Sial) from lower continental crust (Sima).",
      "d": "Incorrect — Gutenberg-Wiechert is the full historical name for the core–mantle boundary (~2,900 km)."
    }
  },
  {
    "year": 2021,
    "no": 5,
    "type": "mcq",
    "tags": [
      "Earthquakes",
      "Plate Tectonics",
      "Subduction"
    ],
    "q": "Megathrust earthquakes are the most damaging and deadly of all earthquakes; these megathrusts are located:",
    "options": {
      "a": "At the continental rift and transform plate boundary",
      "b": "In the divergent plate boundary zone",
      "c": "Along the contact between the subducting plate and the overriding plate",
      "d": "Along the contact between mid-oceanic ridges and transform faults"
    },
    "ans": "c",
    "summary": "Megathrust earthquakes (M 8.5–9.5, e.g., 2004 Sumatra, 2011 Tohoku, 1960 Chile) rupture along the vast, gently dipping locked interplate thrust interface between a subducting oceanic slab and the overriding plate.",
    "optionNotes": {
      "a": "Incorrect — continental rifts and transforms produce normal/strike-slip quakes (rarely >M 8.0), not megathrusts.",
      "b": "Incorrect — divergent zones have thin, hot lithosphere producing shallow, low-to-moderate normal-fault quakes.",
      "c": "Correct — subduction-zone plate interfaces store massive elastic strain over huge fault areas, generating M9+ megathrusts and tsunamis.",
      "d": "Incorrect — ridge-transform intersections produce shallow strike-slip/normal earthquakes of moderate magnitude."
    }
  },
  {
    "year": 2021,
    "no": 6,
    "type": "mcq",
    "tags": [
      "Volcanism",
      "Volcanic Landforms"
    ],
    "q": "The term 'Somma' refers to:",
    "options": {
      "a": "The highly saturated chlorous volcanic compounds comprising sodium, potassium and iron",
      "b": "The rim of the semi-destroyed old volcanic crater, inside which another cone may rise by subsequent eruptions",
      "c": "The enlargement of craters of volcanoes by various eroding agents",
      "d": "The depression on the slopes of volcanic cones"
    },
    "ans": "b",
    "summary": "Named after Monte Somma surrounding Mount Vesuvius (Italy), a somma volcano is a caldera/crater rim remnant of an older volcano within which a newer central volcanic cone has grown.",
    "optionNotes": {
      "a": "Incorrect — unrelated; describes fumarolic salt encrustations, not a somma.",
      "b": "Correct — classic definition from Monte Somma–Vesuvius: an older breached caldera rim enclosing a younger nested cone.",
      "c": "Incorrect — describes an erosional caldera rather than a nested somma structure.",
      "d": "Incorrect — describes a flank vent/parasitic crater or collapse pit, not a somma."
    }
  },
  {
    "year": 2021,
    "no": 7,
    "type": "mcq",
    "tags": [
      "Mid-Ocean Ridge",
      "Hydrothermal Vents",
      "Plate Tectonics"
    ],
    "q": "Mid-ocean ridges contain 'black smokers' which are:",
    "options": {
      "a": "Volcanic smoke that contains mainly carbon in particulate form under the deep sea",
      "b": "Hydrothermal vents from where hot water laden with fine-grained sulfide minerals jets out into the cold sea water",
      "c": "Deep-seated vents that pour out magma continuously in small amounts",
      "d": "Deepest part of mid-oceanic ridges which are largely inactive"
    },
    "ans": "b",
    "summary": "Black smokers are high-temperature (~350–400 °C) hydrothermal chimneys along spreading ridges discharging superheated, metal-rich fluids; mixing with ~2 °C seawater precipitates dense black plumes of fine Fe-Cu-Zn sulfides (VMS deposits).",
    "optionNotes": {
      "a": "Incorrect — the dark 'smoke' is precipitated metallic sulfides (pyrite, chalcopyrite, pyrrhotite), NOT carbon soot.",
      "b": "Correct — superheated hydrothermal jets precipitating fine-grained metal sulfide minerals upon hitting frigid bottom seawater.",
      "c": "Incorrect — they discharge heated aqueous hydrothermal fluid, not molten magma.",
      "d": "Incorrect — they are intensely active hydrothermal zones along the axial rift of spreading ridges."
    }
  },
  {
    "year": 2021,
    "no": 8,
    "type": "mcq",
    "tags": [
      "Plate Tectonics",
      "Subduction",
      "Trench Rollback"
    ],
    "q": "Trench rollback is:",
    "options": {
      "a": "Subduction of a continental plate into the asthenosphere and bounce back by magmatic pressure",
      "b": "Spreading of an oceanic plate and subduction into another trench",
      "c": "Subduction of an oceanic plate into the asthenosphere and bending toward the island arc",
      "d": "Bending of the subducting oceanic plate away from the island arc at deeper levels"
    },
    "ans": "d",
    "summary": "In trench rollback (retrograde slab migration), dense, old subducting oceanic lithosphere sinks steeply under its own weight, migrating the hinge/trench seaward (away from the overriding plate/island arc) and inducing back-arc extension.",
    "optionNotes": {
      "a": "Incorrect — continental lithosphere is too buoyant to subduct deeply into the asthenosphere.",
      "b": "Incorrect — describes general seafloor spreading and subduction, not trench rollback.",
      "c": "Incorrect — bending *toward* the island arc would be trench advance; rollback retreats *away* from the arc.",
      "d": "Correct — steepening/retreat of the subducting slab hinge away from the island arc (driving back-arc basin opening)."
    }
  },
  {
    "year": 2021,
    "no": 9,
    "type": "mcq",
    "tags": [
      "Glacial Landforms",
      "Glacial Transport"
    ],
    "q": "In a glacier, the debris which is carried at the surface of ice is termed as:",
    "options": {
      "a": "Abrasion",
      "b": "Englacial transport",
      "c": "Supraglacial transport",
      "d": "Subglacial transport"
    },
    "ans": "c",
    "summary": "Glacial debris transport is divided by vertical position into three zones: Supraglacial (on top of the ice), Englacial (within the ice body), and Subglacial (at the base of the ice).",
    "optionNotes": {
      "a": "Incorrect — abrasion is a mechanical erosional process, not a debris transport position.",
      "b": "Incorrect — englacial debris is carried INSIDE the glacier ice.",
      "c": "Correct — 'supra-' = above/on the surface (e.g., lateral and medial moraines supplied by frost-shattered valley walls).",
      "d": "Incorrect — subglacial debris is dragged along the BASE of the glacier in contact with bedrock."
    }
  },
  {
    "year": 2021,
    "no": 10,
    "type": "mcq",
    "tags": [
      "Aeolian",
      "Weathering",
      "Attrition"
    ],
    "q": "During the process of sand transport by aeolian action, the mechanical wear and tear of the sand particles among themselves is known as:",
    "options": {
      "a": "Abrasion",
      "b": "Attrition",
      "c": "Sandblasting",
      "d": "Deflation"
    },
    "ans": "b",
    "summary": "Attrition is the mutual collision and rounding of transported clasts knocking against EACH OTHER during wind or water transport, reducing grain size and producing frosted, well-rounded aeolian sand grains.",
    "optionNotes": {
      "a": "Incorrect — abrasion is the wearing down of stationary bedrock/outcrops by moving sediment.",
      "b": "Correct — attrition specifically means particle-to-particle wear and tear among moving grains themselves.",
      "c": "Incorrect — sandblasting (corrasion) is wind-driven sand abrading rock surfaces (forming ventifacts/yardangs).",
      "d": "Incorrect — deflation is the lifting and blowing away of loose fine sediment by wind (leaving desert pavement/blowouts)."
    }
  },
  {
    "year": 2021,
    "no": 11,
    "type": "mcq",
    "tags": [
      "Fluvial",
      "Alluvial Fan"
    ],
    "q": "A stream emerging from a steep, narrow valley onto a broader lowland may build up a gently sloping conical deposit with an apex at the mouth of the narrow valley. Such a deposit is called:",
    "options": {
      "a": "Topset beds",
      "b": "Delta",
      "c": "Foreset beds",
      "d": "Alluvial fan"
    },
    "ans": "d",
    "summary": "When a confined mountain stream exits a steep canyon onto an open plain, the sudden drop in gradient and confinement causes velocity to plummet, depositing a fan-shaped cone of gravel/sand called an alluvial fan.",
    "optionNotes": {
      "a": "Incorrect — topset beds are the nearly horizontal subaerial upper layers of a Gilbert delta.",
      "b": "Incorrect — a delta forms where a stream enters a standing body of water (sea or lake), not a dry lowland plain.",
      "c": "Incorrect — foreset beds are the inclined middle layers of a subaqueous delta front.",
      "d": "Correct — conical subaerial deposit radiating from a mountain-front canyon apex onto a broad lowland."
    }
  },
  {
    "year": 2021,
    "no": 12,
    "type": "mcq",
    "tags": [
      "Weathering",
      "Goldich Series",
      "Bowen Series",
      "Quartz"
    ],
    "q": "Mineral quartz survives as sand grains in beaches, sand dunes, rivers and soil because:",
    "options": {
      "a": "It is the first mineral to crystallize in Bowen's reaction series, so it is an abundant mineral in the Earth's crust",
      "b": "It is resistant to chemical weathering as it crystallizes late according to Bowen's reaction series",
      "c": "It is resistant to chemical weathering as it allows easy substitution in its crystal structure",
      "d": "It is resistant to physical weathering, as it survives under frost wedging in low temperature conditions"
    },
    "ans": "b",
    "summary": "Goldich's (1938) weathering stability series mirrors Bowen's reaction series in reverse: quartz crystallizes LAST at the lowest magmatic T–P (closest to Earth-surface conditions) and has strong 3D covalent Si–O–Si bonds with no cleavage, making it ultra-resistant to chemical weathering.",
    "optionNotes": {
      "a": "Incorrect — olivine/Ca-plagioclase crystallize FIRST in Bowen's series (and weather fastest); quartz crystallizes LAST.",
      "b": "Correct — late crystallization = closest equilibrium with surface T–P = highest chemical stability (Goldich series).",
      "c": "Incorrect — quartz has almost ZERO ionic substitution (pure $\\text{SiO}_2$), which is why it resists chemical attack.",
      "d": "Incorrect — chemical stability (lack of cleavage + strong Si–O bonds + low-T formation), not frost-wedging immunity, is the primary reason quartz dominates mature sands."
    }
  },
  {
    "year": 2022,
    "no": 1,
    "type": "mcq",
    "tags": [
      "Uniformitarianism",
      "Actualism",
      "Geomorphology"
    ],
    "q": "A common mistake in the study of Earth processes is to equate uniformitarianism with:",
    "options": {
      "a": "Actualism",
      "b": "Catastrophism",
      "c": "Directionalism",
      "d": "Neocatastrophism"
    },
    "ans": "a",
    "summary": "From Huggett's *Fundamentals of Geomorphology*: Actualism assumes only that physical laws and processes have remained constant, whereas Lyell's strict uniformitarianism also assumed constant *rates* (gradualism) and a non-directional steady-state Earth.",
    "optionNotes": {
      "a": "Correct — actualism (uniformity of law/process) is often mistakenly used as an exact synonym for Lyellian uniformitarianism (which adds gradualism and steady-statism).",
      "b": "Incorrect — catastrophism is the opposite of uniformitarianism, so nobody confuses the two as equals.",
      "c": "Incorrect — directionalism holds that Earth evolves irreversibly in one direction, opposing Lyell's steady-state uniformitarianism.",
      "d": "Incorrect — neocatastrophism recognizes rare high-magnitude events (impacts, megafloods) alongside gradual processes."
    }
  },
  {
    "year": 2022,
    "no": 2,
    "type": "mcq",
    "tags": [
      "Earth Interior",
      "Differentiation",
      "Geochemistry"
    ],
    "q": "The process of differentiation explains the low concentration of which one of the following elements near the Earth's surface?",
    "options": {
      "a": "Iron",
      "b": "Manganese",
      "c": "Zinc",
      "d": "Chromium"
    },
    "ans": "a",
    "summary": "Although iron (Fe) is the most abundant element in the whole Earth (~32–35% by mass), planetary differentiation caused dense molten Fe–Ni metal to sink to the core, leaving the crust enriched in lighter Si, O, Al (~5% Fe).",
    "optionNotes": {
      "a": "Correct — core–mantle differentiation sequestered ~85–90% of Earth's iron into the core, dramatically depleting iron at the surface relative to bulk Earth.",
      "b": "Incorrect — manganese is a lithophile trace/minor element in the mantle/crust rather than the primary core-forming element.",
      "c": "Incorrect — zinc is a chalcophile/volatile trace element.",
      "d": "Incorrect — chromium is concentrated in mantle chromite/ultramafic rocks, not the primary driver of the classic core-differentiation iron depletion."
    }
  },
  {
    "year": 2022,
    "no": 3,
    "type": "mcq",
    "tags": [
      "Volcanism",
      "Volcanic Gases"
    ],
    "q": "Water vapour constitutes what percentage of all volcanic gases?",
    "options": {
      "a": "5%–10%",
      "b": "15%–25%",
      "c": "30%–50%",
      "d": "50%–80%"
    },
    "ans": "d",
    "summary": "Water vapour ($\\text{H}_2\\text{O}$) is overwhelmingly the most abundant volcanic gas, typically making up 50%–80% (often up to 90%) by volume, followed by $\\text{CO}_2$, $\\text{SO}_2$, $\\text{H}_2\\text{S}$, and $\\text{HCl}$.",
    "optionNotes": {
      "a": "Incorrect — 5%–10% is closer to the typical share of $\\text{CO}_2$ or sulfur gases.",
      "b": "Incorrect — far too low for volcanic water vapour.",
      "c": "Incorrect — underestimates the dominant share of $\\text{H}_2\\text{O}$ in magmatic volatiles.",
      "d": "Correct — $\\text{H}_2\\text{O}$ vapour normally comprises 50%–80% of volcanic gas emissions."
    }
  },
  {
    "year": 2022,
    "no": 4,
    "type": "mcq",
    "tags": [
      "Volcanic Landforms",
      "Plutonic Landforms",
      "Geomorphology"
    ],
    "q": "Which one of the following is not related to volcanic and plutonic landforms?",
    "options": {
      "a": "Lopolith",
      "b": "Coulee",
      "c": "Scoria cone",
      "d": "Flatiron"
    },
    "ans": "d",
    "summary": "A flatiron is a triangular, steeply dipping erosional facet carved into resistant tilted SEDIMENTARY strata (hogbacks/cuestas) by differential stream erosion—unrelated to igneous activity.",
    "optionNotes": {
      "a": "Incorrect (is plutonic) — a lopolith is a large, saucer-shaped concordant mafic/ultramafic plutonic intrusion.",
      "b": "Incorrect (is volcanic) — a volcanic coulee is a short, thick, steep-sided viscous lava flow (rhyolitic/dacitic) transitional between a lava dome and a lava flow.",
      "c": "Incorrect (is volcanic) — a scoria (cinder) cone is a steep conical hill of basaltic tephra/scoria built around a volcanic vent.",
      "d": "Correct (NOT igneous) — flatirons are triangular dip-slope erosional landforms cut into dipping sedimentary beds."
    }
  },
  {
    "year": 2022,
    "no": 5,
    "type": "mcq",
    "tags": [
      "Isostasy",
      "Glacial Rebound"
    ],
    "q": "Canada's Hudson Bay has gradually uplifted by $300\\text{ m}$ in the last $8000$ years due to:",
    "options": {
      "a": "Tectonic uplift",
      "b": "Isostatic adjustment",
      "c": "Orogenesis",
      "d": "Compression of the region"
    },
    "ans": "b",
    "summary": "Following the melting of the ~3 km thick Pleistocene Laurentide Ice Sheet, the depressed Canadian Shield around Hudson Bay has been rebounding vertically (~300 m so far) via glacio-isostatic adjustment.",
    "optionNotes": {
      "a": "Incorrect — Hudson Bay sits in the stable interior of the North American craton, far from active tectonic plate margins.",
      "b": "Correct — classic textbook example of post-glacial isostatic rebound after ice-sheet unloading.",
      "c": "Incorrect — orogenesis (mountain building) occurs at active convergent margins, not the stable Canadian Shield.",
      "d": "Incorrect — uplift is driven by vertical buoyancy recovery, not horizontal compression."
    }
  },
  {
    "year": 2022,
    "no": 6,
    "type": "statement",
    "tags": [
      "Paleomagnetism",
      "Plate Tectonics",
      "Mid-Ocean Ridge"
    ],
    "q": "Consider the following statements regarding palaeomagnetic variations across the mid-oceanic ridges:",
    "statements": [
      "Symmetrical magnetic intensity pattern is recorded in the ocean floor rocks across the ridges.",
      "The alternating magnetic stripes mirrored on opposite sides of the ridge axis are created by basaltic magma during times of normal and reversed polarities.",
      "Reversals of the magnetic field have occurred many times during the geological past and are simultaneous worldwide events."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "2 and 3 only",
      "c": "1 and 3 only",
      "d": "1, 2 and 3"
    },
    "ans": "d",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Vine-Matthews-Morley (1963) zebra-stripe magnetic anomalies are mirror-symmetrical across spreading ridge crests."
      },
      {
        "truth": true,
        "reason": "New basaltic crust cooling below the Curie point locks in the prevailing normal or reversed geomagnetic field as plates spread equally in both directions."
      },
      {
        "truth": true,
        "reason": "Geomagnetic polarity reversals are global, synchronous dipole events occurring hundreds of times through geologic history (basis of magnetostratigraphy)."
      }
    ],
    "summary": "All three statements represent the Vine–Matthews–Morley paleomagnetic proof of seafloor spreading.",
    "optionNotes": {
      "a": "Incorrect — omits true Statement 3 (geomagnetic reversals are synchronous global events).",
      "b": "Incorrect — omits true Statement 1 (symmetrical magnetic anomaly pattern).",
      "c": "Incorrect — omits true Statement 2 (basaltic magma locking normal/reversed polarities).",
      "d": "Correct — Statements 1, 2, and 3 are all accurate."
    }
  },
  {
    "year": 2022,
    "no": 7,
    "type": "mcq",
    "tags": [
      "Karst",
      "Groundwater",
      "Geomorphology"
    ],
    "q": "Which one of the following is the correct idealized sequence of stages in the evolution of a karst topography in temperate regions?",
    "options": {
      "a": "Nearly flat surface $\\rightarrow$ Maximum relief $\\rightarrow$ Low, conical knolls",
      "b": "Nearly flat surface $\\rightarrow$ Low, conical knolls $\\rightarrow$ Maximum relief",
      "c": "Maximum relief $\\rightarrow$ Low, conical knolls $\\rightarrow$ Nearly flat surface",
      "d": "Low, conical knolls $\\rightarrow$ Nearly flat surface $\\rightarrow$ Maximum relief"
    },
    "ans": "a",
    "summary": "Classic Davisian / Cvijic temperate karst cycle: Youth (nearly flat limestone surface with incipient sinkholes) → Maturity (maximum relief with deep dolines, uvalas, poljes, caverns) → Old age (dissolution down to base level leaving a karst plain dotted with residual low conical knolls / hums).",
    "optionNotes": {
      "a": "Correct — Youth (nearly flat surface) → Maturity (maximum relief) → Old age (low, conical residual knolls/hums).",
      "b": "Incorrect — low conical knolls (hums) are late/old-age remnants, not an intermediate stage before maximum relief.",
      "c": "Incorrect — starts at mature maximum relief instead of initial flat limestone surface.",
      "d": "Incorrect — starts with old-age residual knolls."
    }
  },
  {
    "year": 2022,
    "no": 8,
    "type": "statement",
    "tags": [
      "Fluvial",
      "Morphometry",
      "Drainage Basin"
    ],
    "q": "Consider the following statements regarding morphometric properties of stream networks and drainage basins:",
    "statements": [
      "Drainage density is the mean length of stream channels per unit area.",
      "Stream frequency is the number of stream segments per unit area.",
      "Basin relief is the mean upslope distance from channels to watershed."
    ],
    "promptTail": "Which of the statements given above is/are correct?",
    "options": {
      "a": "1 and 2",
      "b": "1 and 3",
      "c": "2 and 3",
      "d": "2 only"
    },
    "ans": "a",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Horton's drainage density $D_d = \\sum L / A$ (total/mean stream channel length per unit basin area, in $\\text{km}^{-1}$)."
      },
      {
        "truth": true,
        "reason": "Horton's stream frequency $F_s = \\sum N / A$ (total number of stream segments per unit basin area, in $\\text{km}^{-2}$)."
      },
      {
        "truth": false,
        "reason": "Basin relief ($H$) is the vertical elevation difference between the highest point on the watershed and the basin outlet; mean upslope distance from channels to divide is the Length of Overland Flow ($L_g \\approx 1 / 2D_d$)."
      }
    ],
    "summary": "Drainage density ($\\sum L/A$) and stream frequency ($\\sum N/A$) are correctly defined; Statement 3 confuses Basin Relief with Length of Overland Flow.",
    "optionNotes": {
      "a": "Correct — Statements 1 and 2 are accurate; Statement 3 defines length of overland flow, not basin relief.",
      "b": "Incorrect — includes false Statement 3 and omits true Statement 2.",
      "c": "Incorrect — includes false Statement 3 and omits true Statement 1.",
      "d": "Incorrect — omits true Statement 1."
    }
  },
  {
    "year": 2022,
    "no": 9,
    "type": "mcq",
    "tags": [
      "Aeolian",
      "Dunes"
    ],
    "q": "The type of dune having characteristics intermediate between a transverse dune and a star dune is known as:",
    "options": {
      "a": "Barchanoid",
      "b": "Linear",
      "c": "Parabolic",
      "d": "Reversing"
    },
    "ans": "d",
    "summary": "Reversing dunes develop under opposing bidirectional winds, forming tall ridges with reversing slipfaces that bridge simple unidirectional transverse dunes and complex multidirectional star dunes (McKee / Huggett).",
    "optionNotes": {
      "a": "Incorrect — barchanoid ridges are coalesced crescentic barchans formed by unidirectional wind, intermediate between barchans and transverse dunes.",
      "b": "Incorrect — linear (seif) dunes are elongated ridges parallel to the resultant of two oblique winds.",
      "c": "Incorrect — parabolic dunes are U-shaped blowout dunes with vegetated arms pointing upwind.",
      "d": "Correct — reversing dunes sit directly between transverse dunes (1 wind direction) and star dunes (3+ wind directions)."
    }
  },
  {
    "year": 2022,
    "no": 10,
    "type": "mcq",
    "tags": [
      "Glacial Landforms",
      "Glaciers"
    ],
    "q": "Which one of the following pairs regarding type of glacier and its common characteristic is not correctly matched?",
    "options": {
      "a": "Cirque : Bowl-shaped depression",
      "b": "Fjord : Submerged coastal valley",
      "c": "Ice shelf : Coastal embayment",
      "d": "Ice field : Domal shape"
    },
    "ans": "d",
    "summary": "An ice CAP has a smooth, convex domal shape unconstrained by underlying rock topography, whereas an ice FIELD is an interconnected mass of upland ice constrained by mountain ridges and lacks a domal profile.",
    "optionNotes": {
      "a": "Correctly matched — cirques are armchair/bowl-shaped glacial erosional hollows.",
      "b": "Correctly matched — fjords are deep, U-shaped glacial valleys flooded by the sea.",
      "c": "Correctly matched — ice shelves are thick floating extensions of ice sheets occupying coastal embayments (e.g., Ross Ice Shelf).",
      "d": "NOT correctly matched (Answer) — domal shape characterizes an ICE CAP, whereas an ice field conforms to underlying topography."
    }
  },
  {
    "year": 2022,
    "no": 11,
    "type": "match",
    "tags": [
      "Weathering",
      "Duricrusts",
      "Climate"
    ],
    "q": "Match List-I (Term) with List-II (Region) and select the correct answer using the code given below the Lists:",
    "list1Title": "List-I (Term)",
    "list2Title": "List-II (Region)",
    "list1": {
      "A": "Alcrete",
      "B": "Calcrete",
      "C": "Gypcrete",
      "D": "Silcrete"
    },
    "list2": {
      "1": "Humid to sub-humid tropical",
      "2": "Very arid",
      "3": "Semi-arid",
      "4": "Humid and arid tropical"
    },
    "options": {
      "a": "A-1, B-2, C-3, D-4",
      "b": "A-1, B-3, C-2, D-4",
      "c": "A-4, B-3, C-2, D-1",
      "d": "A-4, B-2, C-3, D-1"
    },
    "ans": "b",
    "pairNotes": {
      "A": "Alcrete (bauxitic duricrust) forms by intense leaching in humid to sub-humid tropical climates (1).",
      "B": "Calcrete (caliche/$\\text{CaCO}_3$ crust) forms characteristically in semi-arid climates (3).",
      "C": "Gypcrete (gypsum crust) requires hyper-arid / very arid evaporation (2).",
      "D": "Silcrete (silica-cemented duricrust) forms across both humid and arid tropical environments (4)."
    },
    "summary": "Duricrust climate ladder (Huggett): Alcrete/Ferricrete (humid tropical) → Calcrete (semi-arid) → Gypcrete (very arid); Silcrete spans humid and arid tropical zones.",
    "optionNotes": {
      "a": "Incorrect — swaps calcrete (semi-arid) and gypcrete (very arid).",
      "b": "Correct — exact climatic pairing A-1, B-3, C-2, D-4.",
      "c": "Incorrect — swaps alcrete and silcrete.",
      "d": "Incorrect — mismatches all four duricrust regions."
    }
  },
  {
    "year": 2022,
    "no": 12,
    "type": "mcq",
    "tags": [
      "Weathering",
      "Chelation"
    ],
    "q": "Which one of the following terms best describes the process of removal of metal ions from solids by binding with organic acids to form soluble organic matter–metal complexes?",
    "options": {
      "a": "Hydration",
      "b": "Hydrolysis",
      "c": "Dissolution",
      "d": "Chelation"
    },
    "ans": "d",
    "summary": "Chelation is biochemical weathering where organic acids/ligands bind metallic cations (Fe, Al) into soluble ring-shaped organometallic chelates, mobilizing them out of mineral lattices.",
    "optionNotes": {
      "a": "Incorrect — hydration is the incorporation of water molecules into a crystal structure (e.g., anhydrite → gypsum).",
      "b": "Incorrect — hydrolysis replaces mineral cations with $\\text{H}^+$ ions from water, without organic-acid chelate rings.",
      "c": "Incorrect — simple dissolution breaks ionic bonds directly in water (e.g., halite/calcite) without organometallic complexation.",
      "d": "Correct — binding of metal ions by organic acids into soluble metal-organic complexes = chelation."
    }
  },
  {
    "year": 2023,
    "no": 1,
    "type": "mcq",
    "tags": [
      "Uniformitarianism",
      "Catastrophism",
      "Geomorphology"
    ],
    "q": "The main difference between gradualism and catastrophism is based on which one of the following geomorphic attributes?",
    "options": {
      "a": "Geomorphic rate",
      "b": "Geomorphic process",
      "c": "Geomorphic law",
      "d": "Geomorphic state"
    },
    "ans": "a",
    "summary": "Gradualism vs. catastrophism is fundamentally a debate over RATE (speed and magnitude of change): slow, steady, incremental rates vs. sudden, short-lived, high-energy paroxysms.",
    "optionNotes": {
      "a": "Correct — gradualism invokes slow, continuous geomorphic rates; catastrophism invokes sudden, rapid rates.",
      "b": "Incorrect — uniformity of process is *actualism*, not the distinction between gradualism and catastrophism.",
      "c": "Incorrect — uniformity of physical law is assumed across all modern geology.",
      "d": "Incorrect — geomorphic state distinguishes steady-statism from directionalism."
    }
  },
  {
    "year": 2023,
    "no": 2,
    "type": "mcq",
    "tags": [
      "Atmosphere",
      "Earth Evolution",
      "Oxygen"
    ],
    "q": "Which process most dominantly defined the present-day oxygen concentration during the atmosphere's evolutionary stages?",
    "options": {
      "a": "Release of water vapour during volcanic eruption",
      "b": "Water vapour decomposition because of solar radiation",
      "c": "Photosynthesis",
      "d": "Oxidation of minerals"
    },
    "ans": "c",
    "summary": "Oxygenic photosynthesis by cyanobacteria (triggering the ~2.4 Ga Great Oxidation Event) and later land plants built Earth's ~21% free $\\text{O}_2$ atmosphere.",
    "optionNotes": {
      "a": "Incorrect — volcanic outgassing produces reducing/neutral gases ($\\text{H}_2\\text{O}, \\text{CO}_2, \\text{SO}_2$), virtually zero free $\\text{O}_2$.",
      "b": "Incorrect — UV photodissociation of $\\text{H}_2\\text{O}$ generated only trace abiotic $\\text{O}_2$ (<0.1% PAL), far too little to reach modern 21%.",
      "c": "Correct — biological photosynthesis ($6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\rightarrow \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$) paired with organic carbon burial is the dominant source of atmospheric $\\text{O}_2$.",
      "d": "Incorrect — mineral oxidation (e.g., BIFs, red beds) CONSUMES oxygen rather than producing it."
    }
  },
  {
    "year": 2023,
    "no": 3,
    "type": "mcq",
    "tags": [
      "Atmosphere",
      "Structure of Atmosphere"
    ],
    "q": "The zone marking the end of decrease in temperature with increase in altitude is known as:",
    "options": {
      "a": "Mesopause",
      "b": "Stratopause",
      "c": "Tropopause",
      "d": "Heliopause"
    },
    "ans": "c",
    "summary": "Temperature decreases upward through the troposphere (~6.5 °C/km) until the tropopause (~8–18 km), above which stratospheric ozone absorption reverses the gradient into a warming trend.",
    "optionNotes": {
      "a": "Incorrect — mesopause (~85 km) also ends a cooling layer, but the primary lower atmospheric boundary universally cited as ending the normal lapse rate is the tropopause.",
      "b": "Incorrect — stratopause (~50 km) marks the end of temperature INCREASE in the stratosphere.",
      "c": "Correct — tropopause caps the troposphere where the environmental lapse rate (cooling with altitude) terminates.",
      "d": "Incorrect — heliopause is the outer boundary of the Sun's solar wind in interstellar space."
    }
  },
  {
    "year": 2023,
    "no": 4,
    "type": "match",
    "tags": [
      "Plutonic Landforms",
      "Igneous Intrusions"
    ],
    "q": "Match List-I (Landform) with List-II (Landform characteristic) and select the correct answer using the code given below the Lists:",
    "list1Title": "List-I (Landform)",
    "list2Title": "List-II (Characteristic)",
    "list1": {
      "A": "Laccoliths",
      "B": "Phacoliths",
      "C": "Lopoliths",
      "D": "Stocks"
    },
    "list2": {
      "1": "Vast, saucer-shaped and layered intrusions of basic rocks",
      "2": "Sills that have thickened to produce domes",
      "3": "The largest intrusive bodies of basic rocks",
      "4": "Lens-shaped masses associated with folds"
    },
    "options": {
      "a": "A-3, B-1, C-4, D-2",
      "b": "A-2, B-1, C-4, D-3",
      "c": "A-3, B-4, C-1, D-2",
      "d": "A-2, B-4, C-1, D-3"
    },
    "ans": "d",
    "pairNotes": {
      "A": "Laccoliths are concordant mushroom/dome-shaped sills that arch overlying strata upward (2).",
      "B": "Phacoliths are concordant lens-shaped intrusions emplaced in the crests of anticlines or troughs of synclines (4).",
      "C": "Lopoliths are huge, downward-sagging saucer/funnel-shaped layered mafic intrusions (e.g., Bushveld, Sudbury) (1).",
      "D": "Stocks are large discordant plutonic bodies (<100 $\\text{km}^2$, paired here by elimination with 3)."
    },
    "summary": "A-2 (Laccolith → domed sill), B-4 (Phacolith → fold lens), C-1 (Lopolith → saucer-shaped layered basic intrusion), D-3 (Stocks).",
    "optionNotes": {
      "a": "Incorrect — mismatches all four intrusive forms.",
      "b": "Incorrect — swaps phacoliths and lopoliths.",
      "c": "Incorrect — swaps laccoliths and stocks.",
      "d": "Correct — uniquely matches A-2, B-4, and C-1 cleanly (D-3 by code)."
    }
  },
  {
    "year": 2023,
    "no": 5,
    "type": "statement",
    "tags": [
      "Earth Interior",
      "Lithosphere",
      "Plate Tectonics"
    ],
    "q": "Consider the following statements regarding continental lithosphere:",
    "statements": [
      "It consists of buoyant low-density crust and upper mantle.",
      "Part of the lithosphere takes part in the mantle convection process.",
      "Its average thickness is about $150\\text{ km}$."
    ],
    "promptTail": "Which of the statements given above is/are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "3 only",
      "c": "1 and 3 only",
      "d": "1, 2 and 3"
    },
    "ans": "c",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Continental lithosphere comprises buoyant felsic–intermediate continental crust (~2.7 $\\text{g/cm}^3$) welded to the rigid uppermost lithospheric mantle."
      },
      {
        "truth": false,
        "reason": "The lithosphere is the rigid, conductively cooling lid resting ABOVE the convecting ductile asthenosphere; continental lithosphere resists subduction and does not convect."
      },
      {
        "truth": true,
        "reason": "Continental lithosphere averages ~150 km thick (ranging from ~100 km in young belts to >200–250 km beneath Archean cratons)."
      }
    ],
    "summary": "Continental lithosphere is buoyant, ~150 km thick on average, and behaves as a rigid non-convecting plate above the asthenosphere.",
    "optionNotes": {
      "a": "Incorrect — Statement 2 is false and omits true Statement 3.",
      "b": "Incorrect — omits true Statement 1.",
      "c": "Correct — Statements 1 and 3 are true; Statement 2 is false.",
      "d": "Incorrect — includes false Statement 2."
    }
  },
  {
    "year": 2023,
    "no": 6,
    "type": "mcq",
    "tags": [
      "Paleomagnetism",
      "Curie Point"
    ],
    "q": "The critical temperature at which all magnetic materials become non-magnetic is known as:",
    "options": {
      "a": "Blocking temperature",
      "b": "Curie point",
      "c": "Phase transition",
      "d": "Secular variation"
    },
    "ans": "b",
    "summary": "Above the Curie point (Curie temperature: ~580 °C for magnetite, ~675 °C for hematite), thermal agitation destroys spontaneous ferromagnetic/ferrimagnetic alignment, turning the mineral paramagnetic (non-magnetic).",
    "optionNotes": {
      "a": "Incorrect — blocking temperature ($T_b < T_c$) is the slightly lower temperature where magnetic domains freeze in during cooling; spontaneous magnetization itself vanishes at the Curie point.",
      "b": "Correct — Curie point ($T_c$) is the exact critical temperature where ferromagnetic/ferrimagnetic order is lost.",
      "c": "Incorrect — generic thermodynamic term, not the specific magnetic threshold.",
      "d": "Incorrect — secular variation refers to slow drift/changes in Earth's magnetic field over decades to centuries."
    }
  },
  {
    "year": 2023,
    "no": 7,
    "type": "statement",
    "tags": [
      "Fluvial",
      "Graded River"
    ],
    "q": "Consider the following statements regarding a graded river:",
    "statements": [
      "It is characterized by necessary channel slope and shape to maintain minimum velocity required to transport sediment.",
      "It is characterized by sandy sediments.",
      "The graded river is considered as a channel in equilibrium condition.",
      "Such a river will not be affected by any external disturbance like faulting across the channel."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "1, 2 and 3 only",
      "c": "1 and 3 only",
      "d": "1, 2, 3 and 4"
    },
    "ans": "c",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Mackin's (1948) classic definition: a graded stream adjusts its slope and channel geometry to provide just the velocity needed to transport its supplied sediment load."
      },
      {
        "truth": false,
        "reason": "A graded stream can transport any grain size (gravel, sand, or silt)—it is defined by energy/load equilibrium, not by having sandy sediment."
      },
      {
        "truth": true,
        "reason": "A graded river represents dynamic equilibrium between erosion and deposition along its concave-up longitudinal profile."
      },
      {
        "truth": false,
        "reason": "Faulting, base-level drop, or damming IMMEDIATELY disturbs a graded river (creating knickpoints), forcing it to erode or aggrade to re-establish grade."
      }
    ],
    "summary": "Mackin's graded stream = dynamic equilibrium (3) with slope/channel adjusted to transport its load (1); it is NOT restricted to sand (2) and IS affected by external perturbations (4).",
    "optionNotes": {
      "a": "Incorrect — Statement 2 is false and omits true Statement 3.",
      "b": "Incorrect — includes false Statement 2.",
      "c": "Correct — Statements 1 and 3 match Mackin's exact definition of a graded river.",
      "d": "Incorrect — includes false Statements 2 and 4."
    }
  },
  {
    "year": 2023,
    "no": 8,
    "type": "mcq",
    "tags": [
      "Sabkha",
      "Evaporites",
      "Aeolian"
    ],
    "q": "Which one of the following is not associated with sabkhas?",
    "options": {
      "a": "Level of the groundwater table controls the land surface elevation",
      "b": "Tidal flat dominated by evaporites",
      "c": "Constant wind activity at the surface",
      "d": "Subtidal environment"
    },
    "ans": "d",
    "summary": "Sabkhas are flat, arid, evaporite-crusted SUPRATIDAL (or inland playa) deflation plains whose flat elevation is pegged to the capillary fringe of the groundwater table—they are never subtidal.",
    "optionNotes": {
      "a": "Associated — wind deflates dry sand strictly down to the damp capillary zone of the water table (Stokes surface), keeping sabkhas dead flat.",
      "b": "Associated — coastal sabkhas are supratidal evaporite flats (gypsum, anhydrite, halite, dolomite).",
      "c": "Associated — constant arid wind deflation removes dry loose sediment above the water table.",
      "d": "NOT associated (Answer) — sabkhas are SUPRATIDAL (above normal high tide), not subtidal."
    }
  },
  {
    "year": 2023,
    "no": 9,
    "type": "statement",
    "tags": [
      "Fluvial",
      "Incised Meander",
      "Rejuvenation"
    ],
    "q": "Consider the following statements regarding an incised meander:",
    "statements": [
      "It is a depositional feature.",
      "It represents a relative drop in base level.",
      "It generally flows in a steep, narrow bedrock valley.",
      "It is associated with floodplains."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "1 and 2 only",
      "b": "2 and 3 only",
      "c": "2, 3 and 4 only",
      "d": "1, 2, 3 and 4"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": false,
        "reason": "Incised meanders are strictly EROSIONAL landforms carved by renewed vertical downcutting (rejuvenation)."
      },
      {
        "truth": true,
        "reason": "Tectonic uplift or sea-level fall lowers base level, rejuvenating a meandering river to incise vertically into bedrock."
      },
      {
        "truth": true,
        "reason": "Vertical incision locks the meandering pattern into deep, steep-walled, narrow bedrock canyons (e.g., Goosenecks of the San Juan River)."
      },
      {
        "truth": false,
        "reason": "Unlike alluvial floodplain meanders, incised meanders are confined by bedrock canyon walls and lack broad floodplains."
      }
    ],
    "summary": "Incised meanders are erosional bedrock canyons (3) triggered by a drop in base level / tectonic uplift (2), lacking broad floodplains.",
    "optionNotes": {
      "a": "Incorrect — Statement 1 is false (erosional, not depositional).",
      "b": "Correct — Statements 2 and 3 accurately define incised meanders.",
      "c": "Incorrect — includes false Statement 4 (broad floodplains belong to unconfined alluvial meanders).",
      "d": "Incorrect — includes false Statements 1 and 4."
    }
  },
  {
    "year": 2023,
    "no": 10,
    "type": "match",
    "tags": [
      "Geomorphology",
      "Landforms",
      "Agents"
    ],
    "q": "Match List-I (Landform) with List-II (Geomorphic agent) and select the correct answer using the code given below the Lists:",
    "list1Title": "List-I (Landform)",
    "list2Title": "List-II (Geomorphic Agent)",
    "list1": {
      "A": "Blind valley",
      "B": "Hanging valley",
      "C": "Incised valley",
      "D": "Loess"
    },
    "list2": {
      "1": "River",
      "2": "Wind",
      "3": "Groundwater",
      "4": "Glacier"
    },
    "options": {
      "a": "A-3, B-1, C-4, D-2",
      "b": "A-3, B-4, C-1, D-2",
      "c": "A-2, B-1, C-4, D-3",
      "d": "A-2, B-4, C-1, D-3"
    },
    "ans": "b",
    "pairNotes": {
      "A": "Blind valleys terminate abruptly where a karst surface stream disappears underground into a sinkhole/swallow hole (Groundwater, 3).",
      "B": "Hanging valleys are tributary glacial valleys left perched high above a deeper main U-shaped glacial trough (Glacier, 4).",
      "C": "Incised valleys are cut downward into bedrock/coastal plains by rejuvenated rivers during base-level fall (River, 1).",
      "D": "Loess is a thick, unstratified blanket of windblown silt (Wind, 2)."
    },
    "summary": "A-3 (Blind valley → Groundwater), B-4 (Hanging valley → Glacier), C-1 (Incised valley → River), D-2 (Loess → Wind).",
    "optionNotes": {
      "a": "Incorrect — swaps hanging valley (glacier) and incised valley (river).",
      "b": "Correct — matches all four landforms to their exact geomorphic agents (3-4-1-2).",
      "c": "Incorrect — mismatches all four pairs.",
      "d": "Incorrect — swaps blind valley (groundwater) and loess (wind)."
    }
  },
  {
    "year": 2023,
    "no": 11,
    "type": "mcq",
    "tags": [
      "Weathering",
      "Mechanical Weathering",
      "Numerical"
    ],
    "q": "A cube-shaped rock piece having one dimension of $2\\text{ m}$ was broken into 8 cubes having one dimension of $1\\text{ m}$. What will be the change in surface area because of this mechanical weathering process?",
    "options": {
      "a": "No change",
      "b": "Surface area will change to one and half times",
      "c": "Surface area will be doubled",
      "d": "Surface area will increase to four times"
    },
    "ans": "c",
    "summary": "Initial surface area $= 6 \\times 2^2 = 24\\text{ m}^2$. After breaking into 8 cubes of side $1\\text{ m}$, total surface area $= 8 \\times (6 \\times 1^2) = 48\\text{ m}^2$ — exactly doubled ($2\\times$).",
    "optionNotes": {
      "a": "Incorrect — fracturing always exposes fresh internal faces, increasing total surface area.",
      "b": "Incorrect — $48 / 24 = 2.0$, not $1.5$.",
      "c": "Correct — halving linear edge length $L \\rightarrow L/2$ at constant volume always doubles total surface area ($24\\text{ m}^2 \\rightarrow 48\\text{ m}^2$).",
      "d": "Incorrect — $4\\times$ surface area would require cutting each edge into quarters ($0.5\\text{ m}$ cubes, 64 pieces)."
    }
  },
  {
    "year": 2023,
    "no": 12,
    "type": "mcq",
    "tags": [
      "Weathering",
      "Clay Minerals",
      "Climate"
    ],
    "q": "In a basaltic terrain, which one of the following clay minerals will be present in low mean annual rainfall?",
    "options": {
      "a": "Kaolinite",
      "b": "Bauxite",
      "c": "Smectite",
      "d": "Gibbsite"
    },
    "ans": "c",
    "summary": "On Ca-Mg-Fe-rich basalt under low rainfall (weak leaching, alkaline pore water), mobile cations ($\\text{Ca}^{2+}, \\text{Mg}^{2+}$) and silica remain in the soil, favoring 2:1 swelling clays of the smectite (montmorillonite) group (e.g., Deccan black cotton soils).",
    "optionNotes": {
      "a": "Incorrect — kaolinite (1:1 clay) requires moderate-to-high rainfall to leach away $\\text{Ca}^{2+}, \\text{Mg}^{2+}, \\text{Na}^+$.",
      "b": "Incorrect — bauxite (Al-hydroxide ore) requires extreme tropical rainfall and complete desilication.",
      "c": "Correct — low rainfall retains cations and silica from weathering basalt, forming 2:1 smectite/montmorillonite.",
      "d": "Incorrect — gibbsite ($\\text{Al(OH)}_3$) is the ultimate high-rainfall tropical leaching end-product."
    }
  },
  {
    "year": 2024,
    "no": 1,
    "type": "mcq",
    "tags": [
      "Catastrophism",
      "Uniformitarianism",
      "Geologic Principles"
    ],
    "q": "The idea that many of the features of the landscape were to be explained by rapidly occurring events is given by the principle of:",
    "options": {
      "a": "Uniformitarianism",
      "b": "Catastrophism",
      "c": "Unconformities",
      "d": "Gradualism"
    },
    "ans": "b",
    "summary": "Catastrophism (championed by Georges Cuvier) proposed that Earth's major landscapes, mountain chains, and extinctions were sculpted by sudden, short-lived, violent global catastrophes.",
    "optionNotes": {
      "a": "Incorrect — uniformitarianism holds that the same natural processes observable today shaped Earth over vast spans of geologic time.",
      "b": "Correct — catastrophism attributes landscape features to sudden, rapid, high-magnitude events.",
      "c": "Incorrect — unconformities are erosional/non-depositional time gaps in the rock record, not a landscape-rate doctrine.",
      "d": "Incorrect — gradualism posits slow, incremental, continuous geological change—the opposite of rapid catastrophic events."
    }
  },
  {
    "year": 2024,
    "no": 2,
    "type": "mcq",
    "tags": [
      "Solar System",
      "Meteorites",
      "Chondrules"
    ],
    "q": "The inclusions in meteorites considered to be droplets that have condensed from the original solar nebula from which the solar system derives are known as:",
    "options": {
      "a": "Chondrules",
      "b": "Chondrites",
      "c": "Achondrite",
      "d": "Eucrite"
    },
    "ans": "a",
    "summary": "Chondrules are millimeter-sized spherical silicate droplets (olivine + pyroxene) flash-melted and quenched in the early solar nebula ~4.56 Ga; stony meteorites containing them are called chondrites.",
    "optionNotes": {
      "a": "Correct — chondrules are the millimeter-scale quenched spherical silicate droplets inside primitive stony meteorites.",
      "b": "Incorrect — chondrites are the whole *meteorites* that host chondrules, not the droplet inclusions themselves.",
      "c": "Incorrect — achondrites are differentiated stony meteorites that LACK chondrules.",
      "d": "Incorrect — eucrites are basaltic achondrites (from asteroid 4 Vesta) containing no chondrules."
    }
  },
  {
    "year": 2024,
    "no": 3,
    "type": "mcq",
    "tags": [
      "Atmosphere",
      "Climate",
      "Albedo"
    ],
    "q": "What is the average albedo of the whole Earth?",
    "options": {
      "a": "0.5",
      "b": "0.1",
      "c": "0.3",
      "d": "0.7"
    },
    "ans": "c",
    "summary": "Earth's planetary (Bond) albedo averages ~0.30 (30%), meaning roughly 30% of incoming solar radiation is reflected back to space by clouds, snow/ice, and bright surfaces while ~70% is absorbed.",
    "optionNotes": {
      "a": "Incorrect — 0.50 (50%) is too high for Earth's global average (closer to thick cloud decks or dirty snow).",
      "b": "Incorrect — 0.10 (10%) is typical of dark ocean water or forests, not the cloud-and-ice-covered planet.",
      "c": "Correct — Earth's average planetary albedo is ~0.30 (30%).",
      "d": "Incorrect — 0.70–0.85 is typical of Venus's sulfuric-acid cloud blanket or fresh snow, not Earth."
    }
  },
  {
    "year": 2024,
    "no": 4,
    "type": "match",
    "tags": [
      "Volcanism",
      "Lava Flows",
      "Magma"
    ],
    "q": "Match List-I (Type of magma/lava/external form) with List-II (Volcanic features) and select the correct answer using the code given below the lists:",
    "list1Title": "List-I (Type)",
    "list2Title": "List-II (Volcanic Feature)",
    "list1": {
      "P": "Pahoehoe lava flow",
      "Q": "Aa lava flow",
      "R": "Mafic magma",
      "S": "Felsic magma"
    },
    "list2": {
      "1": "Explosive eruption",
      "2": "Smooth surface",
      "3": "Quiet eruption",
      "4": "Form blocks and rough surface"
    },
    "options": {
      "a": "P-1, Q-4, R-3, S-2",
      "b": "P-2, Q-4, R-3, S-1",
      "c": "P-1, Q-3, R-4, S-2",
      "d": "P-2, Q-3, R-4, S-1"
    },
    "ans": "b",
    "pairNotes": {
      "P": "Pahoehoe is hot, fluid basaltic lava that cools into a smooth, billowy, or ropy surface (2).",
      "Q": "Aa is cooler, more viscous basaltic lava that breaks into jagged, clinkery blocks and a rough rubbly surface (4).",
      "R": "Mafic (basaltic) magma has low silica, low viscosity, and easy gas escape, producing quiet effusive eruptions (3).",
      "S": "Felsic (rhyolitic) magma has high silica, high viscosity, and trapped volatiles, producing violent explosive eruptions (1)."
    },
    "summary": "P-2 (Pahoehoe → Smooth), Q-4 (Aa → Rough/blocky), R-3 (Mafic → Quiet), S-1 (Felsic → Explosive).",
    "optionNotes": {
      "a": "Incorrect — swaps pahoehoe (smooth) and felsic magma (explosive).",
      "b": "Correct — exact match P-2, Q-4, R-3, S-1.",
      "c": "Incorrect — mismatches all four pairs.",
      "d": "Incorrect — swaps aa lava flow and mafic magma."
    }
  },
  {
    "year": 2024,
    "no": 5,
    "type": "mcq",
    "tags": [
      "Plate Tectonics",
      "Subduction",
      "Accretionary Prism"
    ],
    "q": "In some cases, the sediments on the downgoing plate are added to the accretionary prism when the basal thrust of the prism propagates into the downgoing sediments, forming a duplex structure and adding the sediments to the bottom of the accretionary prism. This process is called:",
    "options": {
      "a": "Obduction",
      "b": "Subduction",
      "c": "Underplating",
      "d": "Accretion"
    },
    "ans": "c",
    "summary": "Accretionary prisms grow by two mechanisms: frontal accretion (offscraping at the trench toe) and tectonic UNDERPLATING (stepping down of the basal décollement into downgoing sediments, transferring duplex horses to the BASE of the prism).",
    "optionNotes": {
      "a": "Incorrect — obduction is the overthrusting of oceanic lithosphere (ophiolites) onto continental crust.",
      "b": "Incorrect — subduction is the overall sinking of oceanic lithosphere into the mantle.",
      "c": "Correct — tectonic underplating adds duplexed sediment slices to the bottom of the accretionary wedge when the basal thrust steps down.",
      "d": "Incorrect — accretion is the broad umbrella term (which includes frontal offscraping); the specific basal duplex addition described here is underplating."
    }
  },
  {
    "year": 2024,
    "no": 6,
    "type": "mcq",
    "tags": [
      "Geomorphology",
      "Passive Margins",
      "Tectonics"
    ],
    "q": "Widespread asymmetrical bulges along continental edges that fall directly into the sea with a steeper slope towards the coast are called:",
    "options": {
      "a": "Great escarpment",
      "b": "Marginal swells",
      "c": "Fall line",
      "d": "Outlying plateau"
    },
    "ans": "b",
    "summary": "From Ollier & Pain / Huggett: Marginal swells (passive-margin rim uplifts, e.g., Western Ghats, Drakensberg, Eastern Highlands of Australia) are broad asymmetric coastal bulges sloping steeply seaward and gently inland.",
    "optionNotes": {
      "a": "Incorrect — a great escarpment is the steep erosional cliff face carved *into* a marginal swell, not the entire asymmetrical bulge itself.",
      "b": "Correct — marginal swells are the broad asymmetrical tectonic bulges along passive continental edges with steeper seaward flanks.",
      "c": "Incorrect — a fall line is the geomorphic boundary where rivers drop from hard crystalline uplands onto soft coastal-plain sediments (forming waterfalls).",
      "d": "Incorrect — an outlying plateau (mesa/tableland) is an isolated erosional remnant, not a continental-edge swell."
    }
  },
  {
    "year": 2024,
    "no": 7,
    "type": "mcq",
    "tags": [
      "Glacial Landforms",
      "Glacial Drift"
    ],
    "q": "Glacial drift represents:",
    "options": {
      "a": "Glacial sediments transported from accumulation zone",
      "b": "Coarse grained sediments transported by glacier",
      "c": "Sediment eroded by glaciers and transported by meltwater",
      "d": "All types of glacier transported sediments"
    },
    "ans": "d",
    "summary": "Glacial drift is the comprehensive umbrella term for ALL sediment of glacial origin—both unstratified, unsorted till deposited directly by ice AND stratified drift (outwash, eskers, kames, varves) deposited by glacial meltwater.",
    "optionNotes": {
      "a": "Incorrect — overly narrow; drift includes material eroded anywhere along the glacier's path.",
      "b": "Incorrect — drift spans all grain sizes from clay-sized rock flour to house-sized erratics.",
      "c": "Incorrect — sediment reworked by meltwater is specifically *stratified drift* (glaciofluvial), which is only one half of glacial drift.",
      "d": "Correct — encompasses ALL sediments transported and deposited by glaciers and their meltwaters (till + stratified drift)."
    }
  },
  {
    "year": 2024,
    "no": 8,
    "type": "mcq",
    "tags": [
      "Fluvial",
      "Delta",
      "Gilbert Delta"
    ],
    "q": "In a delta, the thick layer consisting of coarse particles that drop soon after entering the water body is called:",
    "options": {
      "a": "Foreset layer",
      "b": "Bottomset layer",
      "c": "Topset layer",
      "d": "None of the above"
    },
    "ans": "a",
    "summary": "In a classic Gilbert delta: coarse bedload sand/gravel dumped immediately as river velocity collapses avalanches down the delta front to build the thick, inclined FORESET beds; fine silt/clay settles farther out as bottomset beds, and alluvial plain sediments cap them as topset beds.",
    "optionNotes": {
      "a": "Correct — foreset beds form the main thick, seaward-dipping body of coarse sediment dropped right at the delta front.",
      "b": "Incorrect — bottomset beds are thin, nearly horizontal layers of fine silt and clay carried farthest offshore in suspension.",
      "c": "Incorrect — topset beds are nearly horizontal subaerial fluvial/floodplain layers deposited on top of the foresets as the delta progrades.",
      "d": "Incorrect — foreset layer directly matches the textbook definition."
    }
  },
  {
    "year": 2024,
    "no": 9,
    "type": "mcq",
    "tags": [
      "Fluvial",
      "Delta",
      "Coastal Processes"
    ],
    "q": "Which one of the following is not correctly matched?",
    "options": {
      "a": "Mississippi River delta : River-dominated delta",
      "b": "Ganges-Brahmaputra delta : River-dominated delta",
      "c": "Nile River delta : Wave-dominated delta",
      "d": "Fly River delta : Tide-dominated delta"
    },
    "ans": "b",
    "summary": "In Galloway's (1975) tripartite delta classification: Mississippi = River-dominated (bird's-foot), Nile/São Francisco = Wave-dominated (arcuate/cuspate), and Ganges–Brahmaputra & Fly River = TIDE-dominated (funnel-shaped estuaries & tidal islands).",
    "optionNotes": {
      "a": "Correctly matched — the Mississippi bird's-foot delta is the archetype of a river-dominated delta.",
      "b": "NOT correctly matched (Answer) — the Ganges–Brahmaputra (Sundarbans) is a classic TIDE-dominated delta, not river-dominated.",
      "c": "Correctly matched — the arcuate Nile delta is a classic wave-dominated delta.",
      "d": "Correctly matched — Papua New Guinea's Fly River delta is a textbook tide-dominated delta."
    }
  },
  {
    "year": 2024,
    "no": 10,
    "type": "mcq",
    "tags": [
      "Coastal Landforms",
      "Beach Profile"
    ],
    "q": "A nearly horizontal or landward-sloping bench developed due to deposition of sediments by ocean waves is called:",
    "options": {
      "a": "Wave-cut bench",
      "b": "Berm",
      "c": "Beach",
      "d": "Marine platform"
    },
    "ans": "b",
    "summary": "A berm is a nearly horizontal or gently landward-sloping depositional terrace of sand/shingle built in the backshore by wave swash during normal and storm tides.",
    "optionNotes": {
      "a": "Incorrect — a wave-cut bench (abrasion platform) is an EROSIONAL bedrock surface carved by wave cliff retreat, not depositional.",
      "b": "Correct — depositional backshore terrace with a flat or gently landward-sloping top built by waves.",
      "c": "Incorrect — beach refers to the entire unconsolidated coastal zone (backshore + foreshore/beach face).",
      "d": "Incorrect — marine platform (wave-cut platform) is an erosional rocky feature."
    }
  },
  {
    "year": 2024,
    "no": 11,
    "type": "mcq",
    "tags": [
      "Weathering",
      "Clay Minerals",
      "Hydrolysis"
    ],
    "q": "Kaolinite is generally a weathering product of which one of the following minerals?",
    "options": {
      "a": "Feldspar",
      "b": "Muscovite",
      "c": "Biotite",
      "d": "Carbonates"
    },
    "ans": "a",
    "summary": "Acidic hydrolysis of potassium/plagioclase feldspars is the single most common chemical weathering pathway producing kaolinite: $2\\text{KAlSi}_3\\text{O}_8 + 2\\text{H}^+ + 9\\text{H}_2\\text{O} \\rightarrow \\text{Al}_2\\text{Si}_2\\text{O}_5(\\text{OH})_4 + 2\\text{K}^+ + 4\\text{H}_4\\text{SiO}_4$.",
    "optionNotes": {
      "a": "Correct — feldspars (orthoclase/plagioclase) are the primary parent minerals that hydrolyze directly into kaolinite.",
      "b": "Incorrect — muscovite is very resistant and alters slowly via illite/vermiculite rather than being the primary textbook source of kaolinite.",
      "c": "Incorrect — biotite (Fe-Mg mica) typically weathers first to vermiculite, chlorite, smectite, and Fe-oxides.",
      "d": "Incorrect — carbonates ($\\text{CaCO}_3$) dissolve congruently in carbonic acid, leaving no aluminosilicate clay behind."
    }
  },
  {
    "year": 2024,
    "no": 12,
    "type": "statement",
    "tags": [
      "Soils",
      "Pedogenesis",
      "Climate"
    ],
    "q": "Consider the following statements regarding soil formation:",
    "statements": [
      "Similar soils can develop from different parent materials.",
      "Time is not an important component.",
      "Climate is more important than other factors in the formation of soils."
    ],
    "promptTail": "Which of the statement(s) given above is/are correct?",
    "options": {
      "a": "1 and 2",
      "b": "1 and 3",
      "c": "2 and 3",
      "d": "2 only"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Given enough time under the same climate and vegetation, different parent rocks (e.g., granite vs basalt) converge toward similar mature zonal soils (e.g., laterites in the wet tropics)."
      },
      {
        "truth": false,
        "reason": "Time is one of Jenny's 5 core soil-forming factors ($S = f(cl, o, r, p, t)$), controlling horizon maturity and thickness."
      },
      {
        "truth": true,
        "reason": "Climate (temperature + precipitation) is the single most influential active factor controlling weathering rate, leaching, and biological activity."
      }
    ],
    "summary": "Jenny's CLORPT equation: Climate is the dominant active factor (3), enabling different parent rocks to converge into similar soils (1), while Time is essential (2 is false).",
    "optionNotes": {
      "a": "Incorrect — Statement 2 is false (time is crucial for horizon development).",
      "b": "Correct — Statements 1 and 3 are true.",
      "c": "Incorrect — includes false Statement 2 and omits true Statement 1.",
      "d": "Incorrect — Statement 2 is false."
    }
  },
  {
    "year": 2025,
    "no": 1,
    "type": "match",
    "tags": [
      "Soils",
      "USDA Soil Orders"
    ],
    "q": "Match List-I (Soil type) with List-II (Description) and select the correct answer using the code given below the lists:",
    "list1Title": "List-I (Soil Type)",
    "list2Title": "List-II (Description)",
    "list1": {
      "A": "Histosols",
      "B": "Oxisols",
      "C": "Ultisols",
      "D": "Vertisols"
    },
    "list2": {
      "1": "Soils with a subsurface horizon of clay accumulation, highly leached; commonly found in humid tropical and subtropical climates.",
      "2": "Soils with a thick upper layer very rich in organic matter and containing relatively little mineral material.",
      "3": "Very old, highly leached soils with subsurface accumulation of iron and aluminium oxides, commonly found in tropical environments.",
      "4": "Soils that develop deep, wide cracks when dry (shrink and swell) due to high clay content and are not highly leached."
    },
    "options": {
      "a": "A-4, B-3, C-1, D-2",
      "b": "A-2, B-1, C-3, D-4",
      "c": "A-2, B-3, C-1, D-4",
      "d": "A-4, B-1, C-3, D-2"
    },
    "ans": "c",
    "pairNotes": {
      "A": "Histosols ('histos' = tissue) are organic peat/muck wetland soils rich in undecomposed organic matter (2).",
      "B": "Oxisols are deeply weathered, ancient tropical soils dominated by residual Fe and Al oxides (laterites) (3).",
      "C": "Ultisols are strongly leached acidic soils with an argillic (subsurface clay) horizon in humid subtropical/tropical zones (1).",
      "D": "Vertisols ('verto' = turn) are smectite-rich shrink-swell clay soils (e.g., Deccan black cotton soils) that form deep desiccation cracks (4)."
    },
    "summary": "A-2 (Histosols → organic), B-3 (Oxisols → Fe/Al oxides), C-1 (Ultisols → leached clay horizon), D-4 (Vertisols → shrink-swell cracks).",
    "optionNotes": {
      "a": "Incorrect — swaps Histosols and Vertisols.",
      "b": "Incorrect — swaps Oxisols and Ultisols.",
      "c": "Correct — exact USDA Soil Taxonomy match A-2, B-3, C-1, D-4.",
      "d": "Incorrect — mismatches all four soil orders."
    }
  },
  {
    "year": 2025,
    "no": 2,
    "type": "assertion",
    "tags": [
      "Earthquakes",
      "Seismic Waves",
      "Earth Interior"
    ],
    "q": "Consider the following statements regarding seismic waves:",
    "statements": [
      "The seismic waves follow curved paths.",
      "The velocity of seismic waves generally increases with depth — the result of increasing pressure that squeezes the rock into a more compact, rigid material."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both statement 1 and statement 2 are true and statement 2 is the correct explanation of statement 1.",
      "b": "Both statement 1 and statement 2 are true and statement 2 is not the correct explanation of statement 1.",
      "c": "Statement 1 is true but statement 2 is false.",
      "d": "Statement 1 is false but statement 2 is true."
    },
    "ans": "a",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Seismic body waves travel along concave-up curved ray paths through the mantle rather than straight chords."
      },
      {
        "truth": true,
        "reason": "Rising confining pressure increases elastic moduli ($K, \\mu$) faster than density, steadily raising wave velocity with depth; by Snell's Law, continuous refraction into faster layers bends the rays upward into curved paths."
      }
    ],
    "summary": "Continuous velocity increase with depth (Statement 2) causes continuous Snell's Law refraction, bending seismic rays into curved paths (Statement 1).",
    "optionNotes": {
      "a": "Correct — both statements are true and velocity increase with depth directly causes the ray curvature.",
      "b": "Incorrect — Statement 2 is the exact physical cause of Statement 1.",
      "c": "Incorrect — Statement 2 is true.",
      "d": "Incorrect — Statement 1 is true."
    }
  },
  {
    "year": 2025,
    "no": 3,
    "type": "assertion",
    "tags": [
      "Geochemistry",
      "Atmosphere",
      "Oceans",
      "Residence Time"
    ],
    "q": "Consider the following statements:",
    "statements": [
      "Residence times of chemicals in the atmosphere are usually longer than those in the oceans.",
      "In terms of total mass, the atmosphere is a smaller reservoir than the oceans, and fluxes into and out of the atmosphere can be larger."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both statement 1 and statement 2 are true and statement 2 is the correct explanation of statement 1.",
      "b": "Both statement 1 and statement 2 are true and statement 2 is not the correct explanation of statement 1.",
      "c": "Statement 1 is true but statement 2 is false.",
      "d": "Statement 1 is false but statement 2 is true."
    },
    "ans": "d",
    "statementNotes": [
      {
        "truth": false,
        "reason": "Residence time $\\tau = \\text{Reservoir Mass} / \\text{Flux}$. Because the atmosphere has MUCH smaller mass and faster fluxes than the oceans, atmospheric residence times (days to decades) are MUCH SHORTER than oceanic residence times (thousands to millions of years)."
      },
      {
        "truth": true,
        "reason": "Ocean mass ($\\sim 1.4 \\times 10^{21}\\text{ kg}$) dwarfs atmospheric mass ($\\sim 5.1 \\times 10^{18}\\text{ kg}$), and atmospheric exchange fluxes are rapid."
      }
    ],
    "summary": "Since $\\tau = \\text{Mass}/\\text{Flux}$, a smaller reservoir with larger fluxes (Statement 2) guarantees SHORTER residence times in the atmosphere—making Statement 1 false.",
    "optionNotes": {
      "a": "Incorrect — Statement 1 is false (atmospheric residence times are shorter, not longer).",
      "b": "Incorrect — Statement 1 is false.",
      "c": "Incorrect — reverses the truth values of both statements.",
      "d": "Correct — Statement 1 is false and Statement 2 is true."
    }
  },
  {
    "year": 2025,
    "no": 4,
    "type": "mcq",
    "tags": [
      "Volcanism",
      "Volcanic Landforms"
    ],
    "q": "Which one of the following pairs is not correctly matched?",
    "options": {
      "a": "Cinder Cones : A bowl-shaped pit found at the summit of most volcanic mountains, surrounding the central vent",
      "b": "Stratovolcanoes : Mount Fuji in Japan is an example",
      "c": "Calderas : Large steep-walled, basin-shaped depression much larger than a crater",
      "d": "Diatremes : Kimberlite pipes are perhaps the most exotic diatremes"
    },
    "ans": "a",
    "summary": "A bowl-shaped pit at the summit of a volcano surrounding the central vent is a volcanic CRATER—whereas a cinder (scoria) cone is a steep conical hill built of ejected basaltic tephra/cinders.",
    "optionNotes": {
      "a": "NOT correctly matched (Answer) — the description defines a CRATER, not a cinder cone.",
      "b": "Correctly matched — Mount Fuji is an iconic symmetrical composite/stratovolcano.",
      "c": "Correctly matched — calderas are large (>1–2 km) collapse depressions vastly exceeding ordinary vent craters.",
      "d": "Correctly matched — diamond-bearing kimberlite pipes are classic gas-charged breccia-filled volcanic pipes (diatremes)."
    }
  },
  {
    "year": 2025,
    "no": 5,
    "type": "mcq",
    "tags": [
      "Isostasy",
      "Airy Model",
      "Numerical"
    ],
    "q": "Considering that there is no erosion and the thickness of the crust is doubled, the change of elevation because of isostasy would be roughly:",
    "options": {
      "a": "50%",
      "b": "40%",
      "c": "20%",
      "d": "10%"
    },
    "ans": "c",
    "summary": "By Airy isostasy, the fraction of added crustal thickness $\\Delta T$ expressed as surface elevation gain is $\\Delta h / \\Delta T = (\\rho_m - \\rho_c)/\\rho_m \\approx (3.3 - 2.7)/3.3 \\approx 18\\%\\text{–}20\\%$ (while the remaining ~80% sinks down to form a crustal root, tested in 2026 Q#5!).",
    "optionNotes": {
      "a": "Incorrect — 50% would require crustal density to be half of mantle density ($1.65\\text{ g/cm}^3$).",
      "b": "Incorrect — overestimates surface uplift by a factor of two.",
      "c": "Correct — $\\frac{\\rho_m - \\rho_c}{\\rho_m} = \\frac{3.3 - 2.7}{3.3} \\approx 0.182 \\approx 20\\%$ of the added crustal thickness becomes surface elevation.",
      "d": "Incorrect — 10% is too low (matches iceberg in seawater, not granite/continental crust in peridotite mantle)."
    }
  },
  {
    "year": 2025,
    "no": 6,
    "type": "assertion",
    "tags": [
      "Plate Tectonics",
      "Hot Spot",
      "Mantle Plume"
    ],
    "q": "Consider the following statements regarding a Hot spot:",
    "statements": [
      "A hot spot is an area of volcanism, high heat flow and crustal uplifting.",
      "A hot spot is the surface manifestation of a mantle plume and partial melting."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both statement 1 and statement 2 are true and statement 2 is the correct explanation of statement 1.",
      "b": "Both statement 1 and statement 2 are true and statement 2 is not the correct explanation of statement 1.",
      "c": "Statement 1 is true but statement 2 is false.",
      "d": "Statement 1 is false but statement 2 is true."
    },
    "ans": "a",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Hot spots (e.g., Hawaii, Yellowstone) exhibit localized intraplate volcanism, elevated geothermal heat flow, and broad topographic doming/swells."
      },
      {
        "truth": true,
        "reason": "A buoyant, anomalously hot rising mantle plume thermally domes the lithosphere, elevates heat flow, and undergoes decompression partial melting to feed volcanism—directly explaining Statement 1."
      }
    ],
    "summary": "Both statements are true, and mantle-plume upwelling + decompression melting (Statement 2) directly drives the volcanism, heat flow, and doming of a hot spot (Statement 1).",
    "optionNotes": {
      "a": "Correct — Statement 2 is the direct geodynamic explanation of Statement 1.",
      "b": "Incorrect — Statement 2 directly causes the surface features listed in Statement 1.",
      "c": "Incorrect — Statement 2 is true.",
      "d": "Incorrect — Statement 1 is true."
    }
  },
  {
    "year": 2025,
    "no": 7,
    "type": "mcq",
    "tags": [
      "Sea Level",
      "Isostasy",
      "Eustasy",
      "Glaciers"
    ],
    "q": "At any one location, sea-level change during deglaciation reflects:",
    "options": {
      "a": "Eustatic and tectonic components only",
      "b": "Eustatic and isostatic components only",
      "c": "Tectonic and isostatic components only",
      "d": "Eustatic, isostatic and tectonic components"
    },
    "ans": "d",
    "summary": "Relative sea-level (RSL) change measured at any specific coastline is always the algebraic sum of three factors: global ocean-volume rise (eustasy), local glacio-/hydro-isostatic vertical rebound or subsidence (isostasy), and local crustal uplift/subsidence (tectonics).",
    "optionNotes": {
      "a": "Incorrect — omits glacio-isostatic rebound, which is huge during deglaciation.",
      "b": "Incorrect — omits local tectonic uplift/subsidence, which still operates at any given coastal location.",
      "c": "Incorrect — omits eustatic sea-level rise from melting ice sheets (~120 m since LGM).",
      "d": "Correct — local relative sea-level change integrates all three: eustatic + isostatic + tectonic components."
    }
  },
  {
    "year": 2025,
    "no": 8,
    "type": "mcq",
    "tags": [
      "Coastal Processes",
      "Wave Refraction"
    ],
    "q": "Which one of the following processes is responsible for distribution of energy, degree of erosion, sediment transport and deposition along the shore?",
    "options": {
      "a": "Beach drift",
      "b": "Wave refraction",
      "c": "Longshore current",
      "d": "Rip currents"
    },
    "ans": "b",
    "summary": "As waves enter shallow water at an angle, wave refraction bends wave crests parallel to bottom contours—focusing wave energy (intense erosion) onto protruding headlands and dispersing energy (deposition) into sheltered bays, while driving oblique longshore transport.",
    "optionNotes": {
      "a": "Incorrect — beach drift is the zig-zag swash/backwash movement of sand on the foreshore; it does not redistribute wave energy between headlands and bays.",
      "b": "Correct — wave refraction directly governs the spatial distribution of wave energy, headland erosion, bay deposition, and coastal straightening.",
      "c": "Incorrect — longshore currents transport sediment parallel to shore as a *consequence* of oblique wave breaking/refraction.",
      "d": "Incorrect — rip currents are localized seaward return jets through the surf zone."
    }
  },
  {
    "year": 2025,
    "no": 9,
    "type": "statement",
    "tags": [
      "Glacial Landforms",
      "Eskers",
      "Moraines"
    ],
    "q": "Consider the following statements regarding depositional glacial landforms:",
    "statements": [
      "Eskers are deposited by a subglacial fluvial system.",
      "The larger terminal moraines are generated by a fast-retreating glacier.",
      "Medial moraines typically display a rounded crest and relatively straight limbs."
    ],
    "promptTail": "Which of the statement(s) given above is/are correct?",
    "options": {
      "a": "1 and 2",
      "b": "1 only",
      "c": "2 and 3",
      "d": "1 and 3"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Eskers are long, sinuous ridges of stratified sand and gravel laid down by meltwater streams flowing inside subglacial (or englacial) ice tunnels."
      },
      {
        "truth": false,
        "reason": "Large terminal moraines require a STATIONARY (balanced) ice front where the glacier conveyor belt dumps debris in one place for centuries—fast retreat leaves thin ground moraine."
      },
      {
        "truth": false,
        "reason": "Medial moraines are sharp, linear supraglacial debris stripes down the center of coalesced valley glaciers (rarely preserved as broad rounded-crest ridges with straight limbs)."
      }
    ],
    "summary": "Only Statement 1 is correct: eskers are subglacial glaciofluvial ridges, while large terminal moraines require a stationary—not fast-retreating—ice margin.",
    "optionNotes": {
      "a": "Incorrect — Statement 2 is false (fast retreat prevents large terminal moraine buildup).",
      "b": "Correct — only Statement 1 is accurate.",
      "c": "Incorrect — both Statements 2 and 3 are false.",
      "d": "Incorrect — includes false Statement 3."
    }
  },
  {
    "year": 2025,
    "no": 10,
    "type": "statement",
    "tags": [
      "Glacial Landforms",
      "Drumlins"
    ],
    "q": "Consider the following statements regarding drumlins:",
    "statements": [
      "These are characterized by smooth, elongated, parallel hills.",
      "These are depositional features.",
      "Its gentler longer slope points towards the upstream direction from which the ice advances.",
      "Mostly found as an isolated landform."
    ],
    "promptTail": "Which of the statements given above are correct?",
    "options": {
      "a": "1 and 2",
      "b": "2 and 3",
      "c": "1, 3 and 4",
      "d": "3 and 4"
    },
    "ans": "a",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Drumlins are streamlined, inverted-spoon/teardrop-shaped parallel hills aligned with ice-flow direction."
      },
      {
        "truth": true,
        "reason": "Classified as subglacial depositional landforms composed predominantly of streamlined lodgement till."
      },
      {
        "truth": false,
        "reason": "Classic exam trap: the STEEP, blunt stoss end faces UPSTREAM (toward advancing ice), while the GENTLER, tapered lee tail points DOWNSTREAM (direction of ice movement)."
      },
      {
        "truth": false,
        "reason": "Drumlins almost always occur in dense clusters/swarms ('basket of eggs' topography), rarely as isolated hills."
      }
    ],
    "summary": "Drumlins = streamlined parallel till hills (1, 2) occurring in swarms (not isolated), with blunt steep stoss UPSTREAM and gentle tapered tail DOWNSTREAM.",
    "optionNotes": {
      "a": "Correct — Statements 1 and 2 are true; Statements 3 and 4 are classic traps.",
      "b": "Incorrect — Statement 3 reverses the stoss/lee orientation.",
      "c": "Incorrect — includes false Statements 3 and 4.",
      "d": "Incorrect — both Statements 3 and 4 are false."
    }
  },
  {
    "year": 2025,
    "no": 11,
    "type": "statement",
    "tags": [
      "Weathering",
      "Mechanical Weathering",
      "Unloading"
    ],
    "q": "Consider the following statements regarding mechanical weathering:",
    "statements": [
      "Removal of surface material results in easing of confining pressure on the underlying rocks.",
      "Under natural conditions, dilation of a rock takes place at right angles to an erosional surface.",
      "The dilation results in cracks running at right angles to the surface."
    ],
    "promptTail": "Which of the statement(s) given above is/are correct?",
    "options": {
      "a": "1 and 2",
      "b": "1 and 3",
      "c": "2 and 3",
      "d": "3 only"
    },
    "ans": "a",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Erosion of overlying overburden (unloading/denudation) reduces vertical confining stress on deep plutonic rocks."
      },
      {
        "truth": true,
        "reason": "Elastic expansion (dilation) occurs perpendicular (at right angles) to the free erosional surface because that is the direction of minimum principal stress ($\\sigma_3$)."
      },
      {
        "truth": false,
        "reason": "Expansion perpendicular to the surface opens tensile sheeting/exfoliation joints running PARALLEL to the erosional surface—NOT at right angles to it."
      }
    ],
    "summary": "Unloading causes upward dilation normal to the surface (1, 2), which produces exfoliation/sheeting fractures PARALLEL to the surface (so 3 is false).",
    "optionNotes": {
      "a": "Correct — Statements 1 and 2 are true; Statement 3 is false.",
      "b": "Incorrect — Statement 3 is false (sheeting joints run parallel to topography).",
      "c": "Incorrect — includes false Statement 3 and omits true Statement 1.",
      "d": "Incorrect — Statement 3 is false."
    }
  },
  {
    "year": 2025,
    "no": 12,
    "type": "mcq",
    "tags": [
      "Weathering",
      "Chemical Weathering",
      "Dissolution"
    ],
    "q": "Which one of the following statements is not correct?",
    "options": {
      "a": "Incongruent dissolution occurs when all the constituents of an individual molecule are separated and remain in solution.",
      "b": "During incongruent dissolution, some of the released ions recombine to create new compounds and secondary minerals.",
      "c": "In hydrolysis reactions, mineral cations are released into solution and replaced by hydrogen, producing a new mineral.",
      "d": "Conversion of anhydrite to gypsum is an example of hydration."
    },
    "ans": "a",
    "summary": "When a mineral dissolves completely so ALL constituents stay in solution (e.g., halite, calcite), it is CONGRUENT dissolution; INCONGRUENT dissolution leaves behind a solid secondary mineral (e.g., feldspar → kaolinite).",
    "optionNotes": {
      "a": "NOT correct (Answer) — defines CONGRUENT dissolution, not incongruent dissolution (and directly contradicts option b).",
      "b": "Correct statement — incongruent dissolution produces a secondary solid phase (e.g., clay mineral) alongside dissolved ions.",
      "c": "Correct statement — standard definition of silicate hydrolysis.",
      "d": "Correct statement — $\\text{CaSO}_4 + 2\\text{H}_2\\text{O} \\rightarrow \\text{CaSO}_4\\cdot 2\\text{H}_2\\text{O}$ is the textbook example of hydration."
    }
  },
  {
    "year": 2026,
    "no": 1,
    "type": "mcq",
    "tags": [
      "Uniformitarianism",
      "Catastrophism",
      "Geologic Principles"
    ],
    "q": "The diametric opposite of Lyell's principle of uniformitarianism is:",
    "options": {
      "a": "Cycle of erosion",
      "b": "Gradualism",
      "c": "Catastrophism",
      "d": "Steady-statism"
    },
    "ans": "c",
    "summary": "Charles Lyell's *Principles of Geology* (1830) championed uniformitarianism (slow, continuous, steady-state change) in direct opposition to Cuvier's catastrophism (sudden, violent global upheavals).",
    "optionNotes": {
      "a": "Incorrect — Davis's cycle of erosion is a sequential landscape-evolution model, not the opposite of uniformitarianism.",
      "b": "Incorrect — gradualism is a core pillar *within* Lyell's uniformitarianism, not its opposite.",
      "c": "Correct — catastrophism is the historical and conceptual opposite of Lyellian uniformitarianism.",
      "d": "Incorrect — steady-statism (non-directional Earth) was also part of Lyell's uniformitarianism."
    }
  },
  {
    "year": 2026,
    "no": 2,
    "type": "mcq",
    "tags": [
      "Earth Interior",
      "Crust",
      "Mantle",
      "Core"
    ],
    "q": "Which one of the following statements related to Earth is NOT correct?",
    "options": {
      "a": "The core occupies about 16% of total Earth's volume",
      "b": "The mantle occupies about 83% of total Earth's volume",
      "c": "Average density of continental crust is $3.0\\text{ g/cm}^3$",
      "d": "The mantle is largely composed of peridotite"
    },
    "ans": "c",
    "summary": "Earth's interior volumes: Core ≈ 16%, Mantle ≈ 83%, Crust ≈ 1%. Average density of granitic continental crust is $\\sim 2.7\\text{ g/cm}^3$, whereas $3.0\\text{ g/cm}^3$ is the density of basaltic OCEANIC crust.",
    "optionNotes": {
      "a": "Correct statement — the core accounts for ~16% of Earth's volume (and ~32% of its mass).",
      "b": "Correct statement — the mantle accounts for ~83–84% of Earth's volume (and ~67% of its mass).",
      "c": "NOT correct (Answer) — average continental crust density is $\\sim 2.7\\text{ g/cm}^3$ (granitic/andesitic); $3.0\\text{ g/cm}^3$ is oceanic crust (basalt/gabbro).",
      "d": "Correct statement — the upper/bulk mantle is ultramafic peridotite (olivine + orthopyroxene + clinopyroxene + Al-phase)."
    }
  },
  {
    "year": 2026,
    "no": 3,
    "type": "mcq",
    "tags": [
      "Atmosphere",
      "Hadley Cell",
      "Climate"
    ],
    "q": "The sinking flow of the top limb of the Hadley cells promotes:",
    "options": {
      "a": "Drying and warming of the air",
      "b": "Evaporation of the oceanic water",
      "c": "Katabatic winds",
      "d": "Condensation of the moisture"
    },
    "ans": "a",
    "summary": "Air rising at the equator rains out its moisture and travels poleward aloft; around ~30° N/S (the subtropical high-pressure belts), this dry air descends, undergoes adiabatic compression, and warms/dries—creating Earth's major subtropical deserts (Sahara, Arabian, Australian).",
    "optionNotes": {
      "a": "Correct — descending air compresses adiabatically, warming up and drastically lowering relative humidity (suppressing clouds and rain).",
      "b": "Incorrect — while warm dry air can later pick up moisture over oceans, the direct thermodynamic effect of Hadley subsidence itself is adiabatic warming and drying.",
      "c": "Incorrect — katabatic winds are localized downslope gravity winds draining cold dense air off glaciers/plateaus.",
      "d": "Incorrect — condensation occurs in RISING, cooling air (e.g., the equatorial ITCZ), the opposite of sinking Hadley limbs."
    }
  },
  {
    "year": 2026,
    "no": 4,
    "type": "mcq",
    "tags": [
      "Earthquakes",
      "Richter Scale"
    ],
    "q": "The basis of calculation of Richter magnitude in an earthquake is:",
    "options": {
      "a": "Distance from the focus",
      "b": "Amplitude of the largest seismic wave",
      "c": "Amount of ground shaking",
      "d": "Severity of destruction"
    },
    "ans": "b",
    "summary": "Charles Richter's local magnitude ($M_L = \\log_{10} A - \\log_{10} A_0$) is calculated directly from the base-10 logarithm of the maximum trace AMPLITUDE of the largest seismic wave recorded on a standard Wood–Anderson seismograph (normalized to 100 km distance).",
    "optionNotes": {
      "a": "Incorrect — epicentral distance is only a correction term ($A_0$), not the primary measured basis of magnitude.",
      "b": "Correct — peak amplitude of the largest recorded seismic wave on a standard seismogram.",
      "c": "Incorrect — peak ground acceleration/shaking is a local ground-motion parameter, not the Richter formula basis.",
      "d": "Incorrect — severity of structural damage/destruction is measured by the Modified Mercalli INTENSITY scale (I–XII), not Richter magnitude."
    }
  },
  {
    "year": 2026,
    "no": 5,
    "type": "mcq",
    "tags": [
      "Isostasy",
      "Airy Model",
      "Numerical"
    ],
    "q": "Consider there is no erosion; how much percentage of crust would be used to lower the Moho boundary because of isostasy if the crust thickness is doubled?",
    "options": {
      "a": "100%",
      "b": "80%",
      "c": "60%",
      "d": "50%"
    },
    "ans": "b",
    "summary": "Direct companion to 2025 Q#5! In Airy isostasy, when crustal thickness increases by $\\Delta T$, the fraction pushed downward to deepen the Moho (root) is $r / \\Delta T = \\rho_c / \\rho_m \\approx 2.7 / 3.3 \\approx 81.8\\% \\approx 80\\%$ (while ~20% elevates the surface).",
    "optionNotes": {
      "a": "Incorrect — 100% would mean zero surface uplift ($\\rho_c = \\rho_m$).",
      "b": "Correct — $\\rho_c / \\rho_m \\approx 2.7 / 3.3 \\approx 80\\%$ of the added thickness goes downward to depress the Moho.",
      "c": "Incorrect — underestimates the deep root ratio (crust is ~80% as dense as mantle).",
      "d": "Incorrect — 50% would require mantle density to be twice crustal density."
    }
  },
  {
    "year": 2026,
    "no": 6,
    "type": "mcq",
    "tags": [
      "Plate Tectonics",
      "Orogenesis",
      "Andean Margin"
    ],
    "q": "Which one of the following is NOT related to Andean-type mountain building?",
    "options": {
      "a": "Emplacement of Batholiths",
      "b": "Development of Accretionary Wedge",
      "c": "Gravitational collapse",
      "d": "Building of Volcanic Arcs"
    },
    "ans": "c",
    "summary": "Andean-type (ocean–continent subduction) orogens are classically defined by three core components: trench + accretionary wedge, continental volcanic arc, and underlying granitoid batholiths. Large-scale extensional gravitational collapse is the classic post-collisional hallmark of overthickened Himalayan/Alpine-type continent–continent collision belts.",
    "optionNotes": {
      "a": "Related — massive calc-alkaline plutonic batholiths (e.g., Coastal Batholith of Peru, Sierra Nevada) form the core of Andean arcs.",
      "b": "Related — offscraped trench sediments build an accretionary wedge in the forearc.",
      "c": "NOT related (Answer) — classic textbook distinction (Tarbuck & Lutgens / Marshak): Andean-type subduction orogeny features accretionary wedges, volcanic arcs, and batholiths, whereas gravitational collapse is highlighted in post-collisional Himalayan/Basin-and-Range stages.",
      "d": "Related — flux melting of the mantle wedge builds a continental volcanic arc (Andes)."
    }
  },
  {
    "year": 2026,
    "no": 7,
    "type": "assertion",
    "tags": [
      "Glaciers",
      "Mass Balance"
    ],
    "q": "Consider the following statements regarding glaciers:",
    "statements": [
      "To the first order, at higher altitudes the mass balance always has a positive gradient with elevation.",
      "Where the mass balance is positive, it has snowed more than it melts in a year and vice versa."
    ],
    "promptTail": "Which one of the following is correct in respect of the above statements?",
    "options": {
      "a": "Both the statements are individually true and Statement II is the correct explanation of Statement I",
      "b": "Both the statements are individually true but Statement II is not the correct explanation of Statement I",
      "c": "Statement I is true but Statement II is false",
      "d": "Statement I is false but Statement II is true"
    },
    "ans": "b",
    "statementNotes": [
      {
        "truth": true,
        "reason": "Because air temperature drops with altitude (lapse rate) and orographic snowfall rises, glacial mass balance increases with elevation (positive elevation gradient $db/dz > 0$)."
      },
      {
        "truth": true,
        "reason": "By definition, positive net mass balance means annual accumulation (snowfall) exceeds ablation (melting), and negative mass balance means melting exceeds snowfall—however, this *defines* mass balance rather than explaining *why* it increases with altitude."
      }
    ],
    "summary": "Both statements are true, but Statement II merely defines positive/negative mass balance instead of explaining the atmospheric lapse-rate/precipitation reason for Statement I's elevation gradient.",
    "optionNotes": {
      "a": "Incorrect — Statement II defines mass balance; it does not explain why altitude creates a positive gradient (lapse rate + orographic precipitation explain Statement I).",
      "b": "Correct — both statements are individually true, with Statement II being a definition rather than the causal explanation of Statement I.",
      "c": "Incorrect — Statement II is completely true.",
      "d": "Incorrect — Statement I is true."
    }
  },
  {
    "year": 2026,
    "no": 8,
    "type": "match",
    "tags": [
      "Aeolian",
      "Dunes",
      "Geomorphology"
    ],
    "q": "Match List-I (Dune type) with List-II (Form and position) and select the correct answer using the code given below the lists:",
    "list1Title": "List-I (Dune Type)",
    "list2Title": "List-II (Form & Position)",
    "list1": {
      "A": "Lee dune",
      "B": "Fore dune",
      "C": "Lunette",
      "D": "Climbing dune"
    },
    "list2": {
      "1": "Irregular accumulation rising up windward side of large topographic obstruction",
      "2": "Crescent-shaped opening upwind",
      "3": "Elongated down-wind from topographic obstruction",
      "4": "Roughly arcuate with arms extending down-wind either side of obstruction"
    },
    "options": {
      "a": "A-1, B-4, C-2, D-3",
      "b": "A-1, B-2, C-4, D-3",
      "c": "A-3, B-2, C-4, D-1",
      "d": "A-3, B-4, C-2, D-1"
    },
    "ans": "d",
    "pairNotes": {
      "A": "Lee dunes (shadow dunes) form elongated sand tails trailing downwind behind a topographic obstacle (3).",
      "B": "Fore dunes (echo/obstacle foredunes) form roughly arcuate ridges upwind of an obstacle with arms wrapping downwind on either side (4).",
      "C": "Lunettes are crescent-shaped clay/sand dunes fringing the downwind edge of desert playas, opening upwind toward the pan (2).",
      "D": "Climbing dunes are irregular sand ramps driven up the windward slope of a steep cliff or mountain obstruction (1)."
    },
    "summary": "Huggett topographic-obstacle dune table: A-3 (Lee), B-4 (Fore), C-2 (Lunette), D-1 (Climbing).",
    "optionNotes": {
      "a": "Incorrect — swaps lee dune and climbing dune.",
      "b": "Incorrect — mismatches all four dune types.",
      "c": "Incorrect — swaps fore dune and lunette.",
      "d": "Correct — exact match A-3, B-4, C-2, D-1."
    }
  },
  {
    "year": 2026,
    "no": 9,
    "type": "mcq",
    "tags": [
      "Fluvial",
      "Waterfalls",
      "Erosion"
    ],
    "q": "Which one of the following landforms is commonly found at the base of waterfalls?",
    "options": {
      "a": "Potholes",
      "b": "Plunge pools",
      "c": "Rapids",
      "d": "Arroyos"
    },
    "ans": "b",
    "summary": "The concentrated hydraulic impact and swirling gravel abrasion of falling water excavate a deep, circular bedrock depression directly at the foot of a waterfall called a plunge pool.",
    "optionNotes": {
      "a": "Incorrect — potholes are smaller cylindrical bedrock holes drilled by swirling pebbles in turbulent stream beds/rapids generally.",
      "b": "Correct — deep erosional basins scoured directly at the base of waterfalls.",
      "c": "Incorrect — rapids are steep, turbulent, white-water channel reaches over irregular bedrock ledges, not base-of-waterfall basins.",
      "d": "Incorrect — arroyos are steep-walled, flat-floored ephemeral desert gullies/wadis."
    }
  },
  {
    "year": 2026,
    "no": 10,
    "type": "statement",
    "tags": [
      "Glacial Landforms",
      "Glaciofluvial",
      "Eskers",
      "Kames"
    ],
    "q": "Consider the following statements regarding fluvio-glacial deposition:",
    "statements": [
      "Meltwater can deposit sediment on, in, under and along the margins of glaciers.",
      "Eskers are sinuous, sometimes discontinuous, ridges formed of sand, gravel or boulders and range up to 200 m in height, 3 km in width and 100 km or more in length.",
      "Kame terraces are formed by the lateral or frontal accumulation of fluvio-glacial deposits along the ice margin."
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
        "reason": "Glaciofluvial streams operate supraglacially (on), englacially (in), subglacially (under), and ice-marginally (along margins)."
      },
      {
        "truth": true,
        "reason": "Verbatim Huggett dimensions: major Pleistocene eskers (e.g., Canadian Shield, Fennoscandia) reach up to ~200 m high, ~3 km wide, and >100 km long."
      },
      {
        "truth": true,
        "reason": "Kame terraces are flat-topped stratified sand/gravel benches laid down by meltwater streams trapped between the valley wall and the glacier margin."
      }
    ],
    "summary": "All three statements are textbook glaciofluvial deposition facts (Huggett).",
    "optionNotes": {
      "a": "Incorrect — omits true Statement 3 (kame terraces).",
      "b": "Incorrect — omits true Statements 2 and 3.",
      "c": "Incorrect — omits true Statement 1.",
      "d": "Correct — Statements 1, 2, and 3 are all accurate."
    }
  },
  {
    "year": 2026,
    "no": 11,
    "type": "mcq",
    "tags": [
      "Clay Minerals",
      "Weathering",
      "Swelling Clay"
    ],
    "q": "Which one of the following clay minerals has maximum expansion?",
    "options": {
      "a": "Kaolinite",
      "b": "Illite",
      "c": "Chlorite",
      "d": "Montmorillonite"
    },
    "ans": "d",
    "summary": "Montmorillonite (smectite group) is a 2:1 layer silicate with weak interlayer bonds allowing variable water molecules and exchangeable cations ($\\text{Na}^+, \\text{Ca}^{2+}$) to enter between T–O–T sheets—giving it enormous shrink–swell expansion.",
    "optionNotes": {
      "a": "Incorrect — kaolinite (1:1 clay) is tightly held by hydrogen bonds between layers, making it completely non-expanding.",
      "b": "Incorrect — illite (2:1 clay) is locked tightly by interlayer $\\text{K}^+$ ions, preventing significant swelling.",
      "c": "Incorrect — chlorite (2:1:1 clay) has a strongly bonded brucite/gibbsite hydroxide interlayer sheet, making it non-swelling.",
      "d": "Correct — montmorillonite (smectite) exhibits maximum water absorption and lattice expansion (causing vertisol cracks and landslide instability)."
    }
  },
  {
    "year": 2026,
    "no": 12,
    "type": "match",
    "tags": [
      "Weathering",
      "Duricrusts",
      "Climate"
    ],
    "q": "Match List-I (Product) with List-II (Occurrence) and select the correct answer using the code given below the lists:",
    "list1Title": "List-I (Product)",
    "list2Title": "List-II (Occurrence)",
    "list1": {
      "A": "Ferricrete",
      "B": "Silcrete",
      "C": "Gypcrete",
      "D": "Calcrete"
    },
    "list2": {
      "1": "Humid to sub-humid tropical environments",
      "2": "Very arid regions",
      "3": "Semi-arid environment",
      "4": "Humid and arid tropical environments"
    },
    "options": {
      "a": "A-1, B-4, C-2, D-3",
      "b": "A-1, B-2, C-4, D-3",
      "c": "A-3, B-2, C-4, D-1",
      "d": "A-3, B-4, C-2, D-1"
    },
    "ans": "a",
    "pairNotes": {
      "A": "Ferricrete (iron-rich lateritic duricrust) forms in humid to sub-humid tropical climates (1).",
      "B": "Silcrete (silica-cemented duricrust) occurs across both humid and arid tropical environments (4).",
      "C": "Gypcrete (gypsum duricrust) forms in very arid / hyper-arid regions (2).",
      "D": "Calcrete (calcium carbonate duricrust) characterizes semi-arid environments (3)."
    },
    "summary": "Direct concept repeat of 2022 Q#11 (with Ferricrete replacing Alcrete): A-1, B-4, C-2, D-3.",
    "optionNotes": {
      "a": "Correct — exact climatic match A-1, B-4, C-2, D-3.",
      "b": "Incorrect — swaps silcrete and gypcrete.",
      "c": "Incorrect — mismatches all four pairs.",
      "d": "Incorrect — swaps ferricrete and calcrete."
    }
  }
]);
