window.PYQ_DB.register('GSI', 'hydrogeology', [
{
  year: 2020, no: 105, type: "mcq",
  tags: ["groundwater storage", "specific yield", "specific retention"],
  q: "In an area of $100\\text{ ha}$, the water table dropped by $4.5\\text{ m}$, the porosity is $30\\%$ and specific retention is $10\\%$. The change in groundwater storage will be:",
  options: { a: "$3 \\times 10^5\\text{ m}^3$", b: "$6 \\times 10^5\\text{ m}^3$", c: "$9 \\times 10^5\\text{ m}^3$", d: "$12 \\times 10^5\\text{ m}^3$" },
  optionNotes: { a: "Too low; Sy = 0.30 - 0.10 = 0.20 and storage = area × drop × Sy.", b: "Too low; check Sy and area conversion.", c: "Correct: $100\\text{ ha}=10^6\\text{ m}^2$; $\\Delta S=10^6\\times4.5\\times0.20=9\\times10^5\\text{ m}^3$.", d: "Too high; this would require a larger specific yield." },
  ans: "c",
  summary: "Change in unconfined storage = area × water-table drop × specific yield."
},
{
  year: 2020, no: 106, type: "mcq",
  tags: ["porosity", "sedimentary rocks", "grain packing"],
  q: "Which one of the following types of rocks are relatively high porous because there is a great variation in degree of packing on the one hand and in size, shape and arrangement of the grains on the other hand?",
  options: { a: "Igneous", b: "Metamorphic", c: "Sedimentary", d: "Crystalline rocks" },
  optionNotes: { a: "Igneous rocks are generally crystalline and low porosity.", b: "Metamorphic rocks are generally compact and low porosity.", c: "Correct: sedimentary rocks show wide variation in packing, grain size, shape and arrangement, giving high porosity.", d: "Crystalline rocks are generally low porosity." },
  ans: "c",
  summary: "Sedimentary rocks are generally more porous due to variable packing and grain characteristics."
},
{
  year: 2020, no: 107, type: "mcq",
  tags: ["return period", "flood risk", "drain design"],
  q: "In designing a critical underpass drain to accept a $10\\%$ risk that flooding will occur in the next $5\\text{ years}$. The return period for a highway engineer use will be nearly:",
  options: { a: "$58\\text{ years}$", b: "$52\\text{ years}$", c: "$48\\text{ years}$", d: "$42\\text{ years}$" },
  optionNotes: { a: "Too high; solve $1-(1-1/T)^5=0.10$.", b: "Too high.", c: "Correct: $(1-1/T)^5=0.90$ gives $T\\approx48\\text{ years}$.", d: "Too low." },
  ans: "c",
  summary: "Risk = $1-(1-1/T)^n$; for 10% risk in 5 years, $T\\approx48$ years."
},
{
  year: 2020, no: 108, type: "mcq",
  tags: ["Darcy's law", "hydraulic gradient", "flux velocity"],
  q: "Consider the following regarding Darcy's law: $L$ is the length of the column, $K$ is the hydraulic conductivity, $(h_1 - h_2)$ is the difference in hydraulic head. Which one of the following is the correct rate of flow or flux velocity of groundwater $V$ through a column of saturated sand in accordance with the Darcy's law?",
  options: { a: "$\\dfrac{L(h_{1}-h_{2})}{K}$", b: "$\\dfrac{K(h_{1}-h_{2})}{L}$", c: "$\\dfrac{KL}{(h_{1}-h_{2})}$", d: "$\\dfrac{(h_{1}-h_{2})}{KL}$" },
  optionNotes: { a: "Inverted; Darcy flux is proportional to head difference and inversely to length.", b: "Correct: $V=K\\dfrac{(h_1-h_2)}{L}$.", c: "Wrong arrangement of terms.", d: "Missing K and wrong arrangement." },
  ans: "b",
  summary: "Darcy flux $V=K\\,i=K(h_1-h_2)/L$."
},
{
  year: 2020, no: 109, type: "mcq",
  tags: ["water chemistry", "SAR", "sodium adsorption ratio"],
  q: "The Sodium adsorption ratio ($SAR$) is:",
  options: { a: "$\\dfrac{Ca}{\\sqrt{(Na-Mg)/2}}$", b: "$\\dfrac{Na}{\\sqrt{(Ca+Mg)/2}}$", c: "$\\dfrac{Mg}{\\sqrt{(Ca+Na)/2}}$", d: "$\\dfrac{Mg}{\\sqrt{(Ca-Na)/2}}$" },
  optionNotes: { a: "Wrong numerator and denominator; SAR is based on Na and Ca+Mg.", b: "Correct: $SAR=\\dfrac{Na}{\\sqrt{(Ca+Mg)/2}}$.", c: "Wrong numerator; SAR uses Na.", d: "Wrong numerator and uses a minus sign." },
  ans: "b",
  summary: "SAR = Na / sqrt((Ca+Mg)/2)."
},
{
  year: 2020, no: 110, type: "mcq",
  tags: ["groundwater age", "isotopes", "tritium", "carbon-14"],
  q: "Which of the following isotopes will be used for an age determination of groundwater?",
  options: { a: "Hydrogen - 3 (Tritium)", b: "Uranium", c: "Hydrogen - 3 (Tritium) and Uranium", d: "Hydrogen - 3 (Tritium) and Carbon - 14" },
  optionNotes: { a: "Tritium alone is useful for young groundwater, but C-14 is also used.", b: "Uranium is not the standard groundwater-age pair here.", c: "Uranium is not the usual groundwater-age isotope in this context.", d: "Correct: tritium and carbon-14 are commonly used for groundwater age." },
  ans: "d",
  summary: "Tritium and carbon-14 are standard isotopes for groundwater age determination."
},
{
  year: 2020, no: 111, type: "mcq",
  tags: ["hydraulic conductivity", "recharge", "hydraulic gradient"],
  q: "Lateral reduction in hydraulic conductivity of aquifer below the recharge area causes a higher hydraulic gradient underneath the recharge basin, adequate to cause:",
  options: { a: "An entire volume of recharged ground water to flow towards the domain boundary", b: "The hydraulic conductivity of the function to reduce at the centre of aquifer", c: "The value of groundwater head to remain constant for a section in plain surface", d: "The ground water head value to a lower level at margin" },
  optionNotes: { a: "Not the standard consequence described.", b: "K reduction is the cause, not the resulting head condition.", c: "Head does not simply remain constant across a section.", d: "Correct: reduced lateral K below recharge causes a higher gradient and lower head at the margin." },
  ans: "d",
  summary: "Lateral K reduction below a recharge area can steepen the gradient and lower head at the margin."
},
{
  year: 2020, no: 112, type: "mcq",
  tags: ["surface depression storage", "rainfall excess", "runoff"],
  q: "Consider the following regarding surface depressions: $S_d$ is the maximum storage capacity of the depressions, $P_e$ is the rainfall excess, $k$ is constant. Which one of the following is the correct volume $V$ of water stored by surface depressions at any given time?",
  options: { a: "$S_d(1 + e^{kP_e})$", b: "$S_d(1 + e^{-kP_e})$", c: "$S_d(1 - e^{kP_e})$", d: "$S_d(1 - e^{-kP_e})$" },
  optionNotes: { a: "Wrong sign; storage approaches $S_d$ asymptotically.", b: "Wrong sign; this exceeds $S_d$.", c: "Wrong sign in exponent.", d: "Correct: $V=S_d(1-e^{-kP_e})$." },
  ans: "d",
  summary: "Depression storage follows $V=S_d(1-e^{-kP_e})$."
},
{
  year: 2020, no: 113, type: "mcq",
  tags: ["unconfined aquifer", "storage change", "specific yield"],
  q: "Consider the following regarding an unconfined aquifer: $S_y$ is the average specific yield of the aquifer, $\\Delta V$ is the volume of the aquifer lying between the original water table and the water table at some later specific time. Which one of the following is the correct change in storage volume $\\Delta S$ in an unconfined aquifer?",
  options: { a: "$S_y + \\Delta V$", b: "$S_y - \\Delta V$", c: "$\\dfrac{S_{y}}{\\Delta V}$", d: "$S_y \\Delta V$" },
  optionNotes: { a: "Storage change is multiplicative, not additive.", b: "Wrong operation.", c: "Wrong operation.", d: "Correct: $\\Delta S=S_y\\Delta V$." },
  ans: "d",
  summary: "Unconfined storage change is specific yield times the dewatered aquifer volume."
},
{
  year: 2020, no: 114, type: "mcq",
  tags: ["storage coefficient", "confined aquifer", "compressibility"],
  q: "Consider the following regarding storage coefficient of the aquifer: $\\gamma_w$ is the specific weight of water, $n$ is the porosity of soil (decimal), $b$ is the thickness of the confined aquifer, $K_w$ is the bulk modulus of elasticity of water, $E_s$ is the modulus of compressibility (elasticity) of the soil grains of the aquifer. Which one of the following is the correct storage coefficient of the aquifer $S$?",
  options: { a: "$\\gamma_w n b \\left( \\dfrac{1}{K_w} + \\dfrac{1}{E_s} \\right)$", b: "$\\gamma_w n b \\left( \\dfrac{1}{K_w} + \\dfrac{1}{n E_s} \\right)$", c: "$\\gamma_w n b \\left( \\dfrac{1}{K_w} - \\dfrac{1}{E_s} \\right)$", d: "$\\gamma_w n b \\left( \\dfrac{1}{K_w} - \\dfrac{1}{n E_s} \\right)$" },
  optionNotes: { a: "Correct form among the options: compressibility terms add.", b: "Wrong placement of n in the second term.", c: "Compressibilities add, not subtract.", d: "Wrong sign and placement of n." },
  ans: "a",
  summary: "Confined storage coefficient uses additive water and skeleton compressibility terms."
},
{
  year: 2021, no: 109, type: "mcq",
  tags: ["precipitation", "coalescence", "cloud droplets"],
  q: "Coalescence process is one by which:",
  options: { a: "Nucleation of raindrops develops around the organic or dust particles", b: "The small cloud droplets increase their size due to contact with other droplets through collision", c: "Sea water brought into the environment during the evaporation", d: "The tiny rain drops are held in the environment just before the precipitation" },
  optionNotes: { a: "That describes nucleation/condensation nuclei, not coalescence.", b: "Correct: coalescence is droplet growth by collision and merging.", c: "Not the definition of coalescence.", d: "Not the definition." },
  ans: "b",
  summary: "Coalescence is droplet growth by collision and merging."
},
{
  year: 2021, no: 110, type: "mcq",
  tags: ["porosity", "rock volume", "water absorption"],
  q: "Which one of the following is the correct equation for the calculation of the volume of water absorbed in a rock? (where, $n = \\text{porosity}$, $w_S = \\text{saturated weight}$, $w_D = \\text{dry weight}$, $V = \\text{volume}$, $D = \\text{density}$)",
  options: { a: "$n = \\dfrac{100 \\times w_S + w_D \\times D}{V}$", b: "$n = \\dfrac{100 \\times w_S - w_D \\times D}{V}$", c: "$n = \\dfrac{100 \\times w_D - w_S \\times D}{V}$", d: "$n = \\dfrac{100 \\times w_D + w_S \\times D}{V}$" },
  optionNotes: { a: "Wrong sign; water absorbed is saturated minus dry weight.", b: "Correct intended form: uses $w_S-w_D$ and density to get porosity.", c: "Reversed weight difference.", d: "Wrong sign and reversed weights." },
  ans: "b",
  summary: "Porosity from water absorption uses saturated minus dry weight."
},
{
  year: 2021, no: 111, type: "mcq",
  tags: ["barometric efficiency", "confined aquifer", "Jacob"],
  q: "The barometric efficiency (BE) of a confined aquifer derived by Jacob is expressed as: (where, $\\alpha$ = bulk modulus of compression of the solid skeleton of the aquifer, $\\beta$ = bulk modulus of compression of water, $\\theta$ = porosity of the aquifer)",
  options: { a: "$\\text{BE} = \\dfrac{1}{1 + \\alpha/\\theta\\beta}$", b: "$\\text{BE} = \\dfrac{1}{\\alpha/\\theta\\beta}$", c: "$\\text{BE} = \\dfrac{1}{1 + \\alpha\\theta/\\beta}$", d: "$\\text{BE} = \\dfrac{1 + \\alpha}{\\theta\\beta}$" },
  optionNotes: { a: "Correct Jacob form: $BE=1/(1+\\alpha/\\theta\\beta)$.", b: "Missing the 1 + term.", c: "Wrong placement of theta.", d: "Wrong structure." },
  ans: "a",
  summary: "Jacob’s barometric efficiency is $1/(1+\\alpha/\\theta\\beta)$."
},
{
  year: 2021, no: 112, type: "mcq",
  tags: ["secondary porosity", "fractures", "tectonic activity"],
  q: "Which one of the following is called the secondary porosity?",
  options: { a: "The fractures in the igneous and metamorphic rocks developed due to tectonic activity", b: "The primary pore spaces present in both unconsolidated and semi-consolidated sediment", c: "The permeability of the rock which is directly proportional to the pore spaces and size of pore", d: "The pore spaces that develops at the time of formation of a rock or sediment" },
  optionNotes: { a: "Correct: tectonic fractures are secondary porosity.", b: "Primary pore spaces are primary porosity.", c: "This describes permeability, not secondary porosity.", d: "This describes primary porosity." },
  ans: "a",
  summary: "Secondary porosity forms after rock formation, e.g. tectonic fractures."
},
{
  year: 2021, no: 113, type: "mcq",
  tags: ["transmissivity", "hydraulic conductivity", "aquifer thickness"],
  q: "The coefficient of transmissivity (T) can be expressed as:",
  options: { a: "$\\text{T} = \\dfrac{1}{\\text{K} \\times \\text{b}}$", b: "$\\text{T} = \\text{cd}^2$", c: "$\\text{T} = \\sqrt{\\text{K} \\times \\text{b}}$", d: "$\\text{T} = \\text{K} \\times \\text{b}$" },
  optionNotes: { a: "Inverted; T is K times thickness.", b: "Not the standard transmissivity expression.", c: "Wrong operation.", d: "Correct: $T=Kb$." },
  ans: "d",
  summary: "Transmissivity $T=Kb$."
},
{
  year: 2021, no: 114, type: "mcq",
  tags: ["Darcy's law", "discharge", "hydraulic gradient"],
  q: "The quantity of water (Q) moving per unit of time, as stated by Darcy's law is expressed as: (where, P = coefficient of permeability, I = hydraulic gradient, A = cross-sectional area through which water moves)",
  options: { a: "$Q = PIA$", b: "$Q = \\dfrac{1}{PIA}$", c: "$Q = \\sqrt{PIA}$", d: "$Q = \\dfrac{1}{\\sqrt{PIA}}$" },
  optionNotes: { a: "Correct: $Q=PIA$.", b: "Inverted.", c: "Wrong operation.", d: "Wrong operation." },
  ans: "a",
  summary: "Darcy discharge $Q=PIA$."
},
{
  year: 2021, no: 115, type: "mcq",
  tags: ["Darcy's law", "hydraulic head", "flow rate"],
  q: "According to Darcy's law, the rate of flow of water through a porous media is:",
  options: { a: "Inversely proportional to the difference in hydraulic head between the two ends of the porous media", b: "Proportional to the difference in hydraulic head between the two ends of the porous media", c: "Proportional to the length of the flow path", d: "Inversely proportional to the area of cross section of the aquifer" },
  optionNotes: { a: "Flow is directly, not inversely, proportional to head difference.", b: "Correct: flow rate is proportional to head difference.", c: "Flow is inversely proportional to flow path length.", d: "Flow is proportional to cross-sectional area." },
  ans: "b",
  summary: "Darcy flow rate is proportional to hydraulic-head difference."
},
{
  year: 2021, no: 116, type: "mcq",
  tags: ["Bernoulli equation", "total head", "pressure head"],
  q: "The total mechanical energy per unit weight (h) as expressed by Bernoulli equation is: (where, P = pressure, $\\gamma$ = specific weight of water per unit volume, V = velocity of flow of water, $\\rho$ = density of water, g = acceleration due to gravity, Z = elevation head measured from a datum or sea level)",
  options: { a: "$h = \\dfrac{P}{\\rho g} + \\dfrac{V^2}{g} + Z$", b: "$h = \\dfrac{P}{\\rho g} + \\dfrac{V^2}{2g} - Z$", c: "$h = \\dfrac{P}{\\rho g} + \\dfrac{V^2}{2g} + Z$", d: "$h = \\dfrac{P}{\\rho g} + \\dfrac{V^2}{g} - Z$" },
  optionNotes: { a: "Velocity head must have 2g in denominator.", b: "Elevation head is added, not subtracted.", c: "Correct: $h=P/(\\rho g)+V^2/(2g)+Z$.", d: "Wrong velocity head and sign." },
  ans: "c",
  summary: "Bernoulli total head = pressure head + velocity head + elevation head."
},
{
  year: 2021, no: 117, type: "mcq",
  tags: ["Reynolds number", "fluid flow", "viscosity"],
  q: "Which one of the following is the correct expression for determining the Reynold's number (R)?",
  options: { a: "$R = \\dfrac{\\rho v d}{\\mu}$", b: "$R = \\dfrac{\\rho d}{\\mu v}$", c: "$R = \\dfrac{\\rho v}{\\mu d}$", d: "$R = \\dfrac{\\rho d \\mu}{v}$" },
  optionNotes: { a: "Correct: $Re=\\rho v d/\\mu$.", b: "Missing v in numerator.", c: "Missing d in numerator.", d: "Wrong arrangement." },
  ans: "a",
  summary: "Reynolds number $Re=\\rho v d/\\mu$."
},
{
  year: 2021, no: 118, type: "mcq",
  tags: ["water chemistry", "sodium salts", "plagioclase weathering"],
  q: "Sodium salts are highly soluble in water and are released in solution during:",
  options: { a: "Dissolution action of limestone", b: "Decay of quartz by chemical replacement", c: "Weathering of plagioclase feldspar", d: "Weathering of olivine minerals" },
  optionNotes: { a: "Limestone dissolution releases Ca/Mg bicarbonate, not mainly Na salts.", b: "Quartz is very resistant and not a Na source.", c: "Correct: plagioclase weathering releases sodium.", d: "Olivine weathering releases Mg/Fe, not mainly Na." },
  ans: "c",
  summary: "Na salts are released mainly by weathering of plagioclase feldspar."
},
{
  year: 2021, no: 119, type: "mcq",
  tags: ["artificial recharge", "contour trenches", "runoff"],
  q: "The contour trenches with bunds which are constructed for the artificial recharge of ground water are:",
  options: { a: "Parallel to topographic contour with plantation to check rapid runoff", b: "Perpendicular to rivulets where permeable formation are present", c: "Parallel to rivulets where permeable formation are present", d: "Perpendicular to topographic contour with plantation to check rapid runoff" },
  optionNotes: { a: "Correct: contour trenches run parallel to contours and are planted to check runoff.", b: "Not the standard orientation.", c: "Not the standard orientation.", d: "Perpendicular to contours would not be contour trenches." },
  ans: "a",
  summary: "Contour trenches run parallel to topographic contours with plantation to slow runoff."
},
{
  year: 2021, no: 120, type: "mcq",
  tags: ["induced recharge", "artificial recharge", "surface water"],
  q: "Induced recharge is an indirect method of artificial recharge involving:",
  options: { a: "The pumping from an aquifer which is hydraulically connected with surface water bodies", b: "A method in which pumping lowers the ground water level and cone of recharge is formed", c: "A method where stream bed is connected to aquifer by clayey formation", d: "A method in which there is build up of ground water storage" },
  optionNotes: { a: "Correct: induced recharge pumps an aquifer hydraulically connected to surface water.", b: "This describes the mechanism but not the full definition as well as option a.", c: "Clayey formation would impede connection.", d: "Induced recharge is not simply storage build-up." },
  ans: "a",
  summary: "Induced recharge pumps an aquifer hydraulically connected to surface water."
},
{
  year: 2022, no: 109, type: "mcq",
  tags: ["drawdown", "specific yield", "pumping"],
  q: "What is the average drawdown over $150\\text{ sq. km}$ area where $30\\text{ million cubic metre}$ of water is pumped through a number of uniformly distributed wells? (The specific yield of the unconfined aquifer is $25\\%$)",
  options: { a: "$0.8\\text{ m}$", b: "$0.67\\text{ m}$", c: "$5.0\\text{ m}$", d: "$0.2\\text{ m}$" },
  optionNotes: { a: "Correct: $150\\text{ km}^2=150\\times10^6\\text{ m}^2$; drawdown $=30\\times10^6/(150\\times10^6\\times0.25)=0.8\\text{ m}$.", b: "Too low.", c: "Too high.", d: "Too low." },
  ans: "a",
  summary: "Average drawdown = pumped volume/(area × specific yield)."
},
{
  year: 2022, no: 110, type: "mcq",
  tags: ["capillary zone", "pore size", "soil water"],
  q: "Which one of the following statements is correct about thickness of the capillary zone?",
  options: { a: "Thickness of the capillary zone varies directly with the pore size of soil.", b: "Thickness of the capillary zone varies inversely with the pore size of soil.", c: "Thickness of the capillary zone varies directly with the square root of pore size of soil.", d: "Thickness of the capillary zone has no relationship with the pore size of soil." },
  optionNotes: { a: "Direct relationship is wrong; finer pores give greater capillary rise.", b: "Correct: capillary-zone thickness varies inversely with pore size.", c: "Square-root relation is not the standard rule.", d: "There is a clear relationship." },
  ans: "b",
  summary: "Capillary-zone thickness varies inversely with pore size."
},
{
  year: 2022, no: 111, type: "mcq",
  tags: ["porosity", "bulk density", "mineral density"],
  q: "If $\\rho_m$ is the density of mineral particles and $\\rho_d$ is the bulk density, then the porosity ($\\alpha$) of rock can be expressed as",
  options: { a: "$\\alpha = \\dfrac{\\rho_m + \\rho_d}{\\rho_m}$", b: "$\\alpha = \\dfrac{\\rho_m}{\\rho_m + \\rho_d}$", c: "$\\alpha = \\dfrac{\\rho_m}{\\rho_m - \\rho_d}$", d: "$\\alpha = \\dfrac{\\rho_m - \\rho_d}{\\rho_m}$" },
  optionNotes: { a: "Wrong operation; porosity uses density difference.", b: "Wrong denominator.", c: "Wrong denominator; should be $\\rho_m$.", d: "Correct: $\\alpha=(\\rho_m-\\rho_d)/\\rho_m$." },
  ans: "d",
  summary: "Porosity from densities: $(\\rho_m-\\rho_d)/\\rho_m$."
},
{
  year: 2022, no: 112, type: "mcq",
  tags: ["transmissivity", "units", "aquifer"],
  q: "Which one of the following is the unit of transmissivity?",
  options: { a: "$\\text{m/day}$", b: "$\\text{m}^2\\text{/day}$", c: "$\\text{m}^3\\text{/day}$", d: "$\\text{m} \\times \\text{day}$" },
  optionNotes: { a: "That is the unit of hydraulic conductivity.", b: "Correct: transmissivity has units of $L^2/T$, e.g. $\\text{m}^2\\text{/day}$.", c: "That is a discharge unit.", d: "Wrong dimensions." },
  ans: "b",
  summary: "Transmissivity unit is $\\text{m}^2\\text{/day}$."
},
{
  year: 2022, no: 113, type: "mcq",
  tags: ["Darcy's law", "laminar flow", "saturated medium"],
  q: "Which one of the following statements is correct regarding applicability of Darcy's law?",
  options: { a: "Darcy's law is applicable for turbulent flow in any medium.", b: "Darcy's law is applicable for laminar flow in a saturated porous medium.", c: "Darcy's law is applicable for both turbulent and laminar flows in any medium.", d: "Darcy's law is applicable for any type of flow in any medium." },
  optionNotes: { a: "Darcy's law is not for turbulent flow.", b: "Correct: it applies to laminar flow in saturated porous media.", c: "Not both flow regimes.", d: "Not any flow type." },
  ans: "b",
  summary: "Darcy's law applies to laminar flow in saturated porous media."
},
{
  year: 2022, no: 114, type: "mcq",
  tags: ["hydraulic conductivity", "grain size", "sorting"],
  q: "If grains in an aquifer material have same sorting, packing and fabric, then which one of the following relationships is correct about expected hydraulic conductivity of the aquifer material?",
  options: { a: "Gravel > Sand > Silt", b: "Gravel > Sand < Silt", c: "Gravel = Sand = Silt", d: "Gravel < Sand < Silt" },
  optionNotes: { a: "Correct: coarser material has higher hydraulic conductivity.", b: "Sand should be greater than silt.", c: "Grain size affects K.", d: "Order is reversed." },
  ans: "a",
  summary: "With same sorting/packing, hydraulic conductivity follows gravel > sand > silt."
},
{
  year: 2022, no: 115, type: "mcq",
  tags: ["Reynolds number", "velocity", "diameter"],
  q: "The Reynolds number of a fluid in a conduit is $12$. If the velocity of flow is increased twice and the diameter of the conduit is reduced to one-third, what will be the new Reynolds number?",
  options: { a: "12", b: "72", c: "8", d: "4" },
  optionNotes: { a: "No change is wrong.", b: "This would be $12\\times2\\times3$, not $1/3$.", c: "Correct: $Re\\propto vd$; new $=12\\times2\\times(1/3)=8$.", d: "Too low." },
  ans: "c",
  summary: "Reynolds number scales with velocity times diameter."
},
{
  year: 2022, no: 116, type: "mcq",
  tags: ["water hardness", "calcium", "magnesium"],
  q: "In a groundwater sample, the concentrations of Ca and Mg are $100\\text{ ppm}$ and $50\\text{ ppm}$ respectively. What is the total hardness of this groundwater sample?",
  options: { a: "$150\\text{ ppm}$", b: "$250\\text{ ppm}$", c: "$435\\text{ ppm}$", d: "$455\\text{ ppm}$" },
  optionNotes: { a: "This is just Ca+Mg ppm, not CaCO3-equivalent hardness.", b: "Too low.", c: "Close but slightly low; CaCO3 equivalent is about 455 ppm.", d: "Correct: Ca hardness $250$ + Mg hardness about $205$ = about $455\\text{ ppm}$ as CaCO3." },
  ans: "d",
  summary: "Total hardness as CaCO3 ≈ 2.5×Ca + 4.1×Mg ppm."
},
{
  year: 2022, no: 117, type: "mcq",
  tags: ["SAR", "water chemistry", "sodium adsorption ratio"],
  q: "In a groundwater sample, the concentrations of Na, Ca and Mg are $15$, $12$ and $6$ equivalent per million (epm) respectively. What is the sodium adsorption ratio (SAR) value of this groundwater sample?",
  options: { a: "33", b: "5", c: "21", d: "−3" },
  optionNotes: { a: "Too high.", b: "Correct: $SAR=15/\\sqrt{(12+6)/2}=15/3=5$.", c: "Too high.", d: "Negative SAR is not physical here." },
  ans: "b",
  summary: "SAR = Na / sqrt((Ca+Mg)/2) = 5."
},
{
  year: 2022, no: 118, type: "mcq",
  tags: ["water quality", "nitrate", "methemoglobinemia"],
  q: "The disease 'methemoglobinemia' in infants is caused due to excessive concentration of which one of the following constituents in water?",
  options: { a: "Chloride", b: "Iron", c: "Fluoride", d: "Nitrate" },
  optionNotes: { a: "Chloride is not the cause.", b: "Iron is not the cause.", c: "Fluoride causes fluorosis, not methemoglobinemia.", d: "Correct: excess nitrate causes methemoglobinemia in infants." },
  ans: "d",
  summary: "Methemoglobinemia in infants is caused by excess nitrate in water."
},
{
  year: 2022, no: 119, type: "mcq",
  tags: ["artificial recharge", "pits and shafts", "permeable formation"],
  q: "Artificial recharging of groundwater is generally done by digging pits or shafts in areas where the previous formations are",
  options: { a: "at shallow depth", b: "impermeable at all depths", c: "at greater depth", d: "absent" },
  optionNotes: { a: "Correct: pits/shafts work where permeable formations are at shallow depth.", b: "Impermeable at all depths would prevent recharge.", c: "Greater depth makes pits/shafts ineffective.", d: "Absent permeable formation is not suitable." },
  ans: "a",
  summary: "Pits/shafts for recharge are used where permeable formations are shallow."
},
{
  year: 2022, no: 120, type: "mcq",
  tags: ["artificial recharge", "ditch and furrow", "width"],
  q: "The general range of widths of ditch in ditch and furrow method of artificial recharge of groundwater is",
  options: { a: "$5\\text{ m to }10\\text{ m}$", b: "$0.3\\text{ m to }1.8\\text{ m}$", c: "$15\\text{ m to }20\\text{ m}$", d: "$30\\text{ m to }40\\text{ m}$" },
  optionNotes: { a: "Too wide for standard ditches.", b: "Correct: ditch widths are generally $0.3$–$1.8\\text{ m}$.", c: "Too wide.", d: "Too wide." },
  ans: "b",
  summary: "Ditch-and-furrow recharge ditches are generally 0.3–1.8 m wide."
},
{
  year: 2023, no: 109, type: "mcq",
  tags: ["unconfined aquifer", "pore water pressure", "water table"],
  q: "The pore water pressure at the water table in an unconfined aquifer is",
  options: { a: "equal to the atmospheric pressure", b: "much greater than the atmospheric pressure", c: "much less than the atmospheric pressure", d: "not dependent on the atmospheric pressure" },
  optionNotes: { a: "Correct: at the water table, pore water pressure equals atmospheric pressure.", b: "Pressure increases below the water table, not at it.", c: "Not less than atmospheric at the water table.", d: "It is referenced to atmospheric." },
  ans: "a",
  summary: "At the unconfined water table, pore water pressure equals atmospheric pressure."
},
{
  year: 2023, no: 110, type: "mcq",
  tags: ["soil water", "field capacity", "drainage"],
  q: "The amount of water held in soil after wetting and subsequent drainage has become negligibly small, is called",
  options: { a: "available water", b: "wilting point", c: "field capacity", d: "gravitational water" },
  optionNotes: { a: "Available water is between field capacity and wilting point.", b: "Wilting point is where plants cannot extract more water.", c: "Correct: field capacity is water retained after excess drainage becomes negligible.", d: "Gravitational water drains away." },
  ans: "c",
  summary: "Field capacity is soil water retained after gravity drainage becomes negligible."
},
{
  year: 2023, no: 111, type: "statement",
  tags: ["effective porosity", "pore connectivity"],
  q: "Consider the following statements regarding effective porosity of rocks:",
  statements: ["Effective porosity is the porosity available for fluid flow.", "Effective porosity arises due to interconnected pore spaces.", "For unconsolidated porous media, porosity and effective porosity always have different values."],
  promptTail: "Which of the statements given above are correct?",
  options: { a: "1 and 2 only", b: "1 and 3 only", c: "2 and 3 only", d: "1, 2 and 3" },
  optionNotes: { a: "Correct: 1 and 2 are true; 3 is false because they need not always differ.", b: "3 is false.", c: "3 is false.", d: "3 is false." },
  statementNotes: [ { truth: true, reason: "Effective porosity is the interconnected porosity available for flow." }, { truth: true, reason: "It depends on interconnected pore spaces." }, { truth: false, reason: "Porosity and effective porosity can be equal in some unconsolidated media." } ],
  ans: "a",
  summary: "Effective porosity is interconnected porosity available for flow; it need not always differ from total porosity."
},
{
  year: 2023, no: 112, type: "statement",
  tags: ["hydraulic conductivity", "intrinsic permeability", "fluid properties"],
  q: "Consider the following statements regarding aquifer property:",
  statements: ["Hydraulic conductivity is a function of the properties of the porous media and the fluid passing through it.", "Intrinsic permeability is a function of the fluid passing through the porous media only.", "Intrinsic permeability is a function of the properties of the porous media only."],
  promptTail: "Which of the statements given above is/are correct?",
  options: { a: "2 only", b: "1 and 2", c: "3 only", d: "1 and 3" },
  optionNotes: { a: "2 is false; intrinsic permeability depends on media, not fluid only.", b: "2 is false.", c: "1 is also true.", d: "Correct: 1 and 3 are true." },
  statementNotes: [ { truth: true, reason: "Hydraulic conductivity depends on both porous media and fluid properties." }, { truth: false, reason: "Intrinsic permeability is not a function of fluid only." }, { truth: true, reason: "Intrinsic permeability depends on the porous media geometry." } ],
  ans: "d",
  summary: "Hydraulic conductivity depends on media + fluid; intrinsic permeability depends on media only."
},
{
  year: 2023, no: 113, type: "match",
  tags: ["aquifer properties", "dimensions", "transmissivity"],
  q: "Match List-I with List-II and select the correct answer using the code given below the Lists:",
  list1Title: "List-I (Aquifer property)",
  list2Title: "List-II (Dimension)",
  list1: { A: "Porosity", B: "Hydraulic conductivity", C: "Specific storage", D: "Transmissivity" },
  list2: { "1": "$LT^{-1}$", "2": "Dimensionless", "3": "$L^{2}T^{-1}$", "4": "$L^{-1}$" },
  options: { a: "A-3, B-4, C-1, D-2", b: "A-2, B-1, C-4, D-3", c: "A-2, B-4, C-1, D-3", d: "A-3, B-1, C-4, D-2" },
  optionNotes: { a: "Wrong: porosity is dimensionless; hydraulic conductivity is $LT^{-1}$.", b: "Correct: porosity–dimensionless; K–$LT^{-1}$; specific storage–$L^{-1}$; transmissivity–$L^2T^{-1}$.", c: "Wrong: hydraulic conductivity is $LT^{-1}$, not $L^{-1}$.", d: "Wrong: porosity is dimensionless." },
  ans: "b",
  pairNotes: { A: "Porosity is dimensionless → 2.", B: "Hydraulic conductivity has $LT^{-1}$ → 1.", C: "Specific storage has $L^{-1}$ → 4.", D: "Transmissivity has $L^2T^{-1}$ → 3." },
  summary: "Porosity dimensionless; K $LT^{-1}$; specific storage $L^{-1}$; transmissivity $L^2T^{-1}$."
},
{
  year: 2023, no: 114, type: "mcq",
  tags: ["interstitial velocity", "effective porosity", "Darcy velocity"],
  q: "The average interstitial velocity of sand with effective porosity of $25\\%$ is equal to",
  options: { a: "three times of the Darcy velocity", b: "four times of the Darcy velocity", c: "one-fourth of the Darcy velocity", d: "two and half times of the Darcy velocity" },
  optionNotes: { a: "Wrong; divide by 0.25.", b: "Correct: $V_i=v/n_e=v/0.25=4v$.", c: "Inverted.", d: "Wrong factor." },
  ans: "b",
  summary: "Interstitial velocity = Darcy velocity / effective porosity."
},
{
  year: 2023, no: 115, type: "mcq",
  tags: ["Darcy's law", "hydraulic gradient", "Darcy velocity"],
  q: "Which one of the following statements regarding Darcy's law is correct?",
  options: { a: "Darcy velocity is proportional to square of the hydraulic gradient.", b: "Darcy velocity is proportional to square root of the hydraulic gradient.", c: "Darcy velocity is directly proportional to the hydraulic gradient.", d: "Darcy velocity is inversely proportional to the hydraulic gradient." },
  optionNotes: { a: "Not square; linear.", b: "Not square root; linear.", c: "Correct: Darcy velocity is directly proportional to hydraulic gradient.", d: "Not inversely proportional." },
  ans: "c",
  summary: "Darcy velocity is directly proportional to hydraulic gradient."
},
{
  year: 2023, no: 116, type: "mcq",
  tags: ["Reynolds number", "inertial force", "viscous force"],
  q: "The Reynolds number ($N_{\\text{R}}$) is expressed as",
  options: { a: "$N_{\\text{R}} = \\text{Inertial force} \\times \\text{Viscous force}$", b: "$N_{\\text{R}} = \\dfrac{\\text{Inertial force}}{(\\text{Viscous force})^2}$", c: "$N_{\\text{R}} = \\dfrac{\\text{Viscous force}}{\\text{Inertial force}}$", d: "$N_{\\text{R}} = \\dfrac{\\text{Inertial force}}{\\text{Viscous force}}$" },
  optionNotes: { a: "Product is wrong.", b: "Wrong denominator power.", c: "Inverted.", d: "Correct: $Re=$ inertial force/viscous force." },
  ans: "d",
  summary: "Reynolds number = inertial force / viscous force."
},
{
  year: 2023, no: 117, type: "mcq",
  tags: ["hardness", "alkalinity", "non-carbonate hardness"],
  q: "Which one of the following is correct about Non-Carbonate Hardness (NCH)?",
  options: { a: "$\\text{NCH} = \\text{Total hardness} - \\text{Alkalinity}$", b: "$\\text{NCH} = \\text{Alkalinity} - \\text{Total hardness}$", c: "$\\text{NCH} = \\text{Total hardness} + \\text{Alkalinity}$", d: "$\\text{NCH} = \\dfrac{\\text{Total hardness}}{\\text{Alkalinity}}$" },
  optionNotes: { a: "Correct: NCH = total hardness − alkalinity when alkalinity is less than total hardness.", b: "Reversed.", c: "Addition is wrong.", d: "Ratio is wrong." },
  ans: "a",
  summary: "Non-carbonate hardness = total hardness − alkalinity."
},
{
  year: 2023, no: 118, type: "mcq",
  tags: ["stable isotopes", "fractionation", "per mil"],
  q: "In application of the stable isotopes for groundwater study, the estimated relative fractionation is expressed as",
  options: { a: "deviation in parts per ten thousand", b: "deviation in parts per hundred", c: "deviation in parts per ten", d: "deviation in parts per thousand" },
  optionNotes: { a: "Not standard; isotope delta is per mil.", b: "Percent is not the standard delta unit.", c: "Per ten is not standard.", d: "Correct: stable-isotope fractionation is expressed in parts per thousand (‰)." },
  ans: "d",
  summary: "Stable-isotope fractionation is expressed in parts per thousand (‰)."
},
{
  year: 2023, no: 119, type: "mcq",
  tags: ["artificial recharge", "spreading methods", "excess pumping"],
  q: "Which one of the following does not come under spreading methods of artificial recharge to groundwater?",
  options: { a: "Basin method", b: "Stream-channel method", c: "Excess pumping method", d: "Ditch and furrow method" },
  optionNotes: { a: "Basin method is a spreading method.", b: "Stream-channel method is a spreading method.", c: "Correct: excess pumping is not a spreading method; it is a pumping/induced-recharge method.", d: "Ditch-and-furrow is a spreading method." },
  ans: "c",
  summary: "Excess pumping is not a spreading method of artificial recharge."
},
{
  year: 2023, no: 120, type: "statement",
  tags: ["artificial recharge", "saline intrusion", "groundwater level"],
  q: "Which of the following statements regarding artificial recharge of the groundwater system is/are correct?",
  statements: ["It neither maintains nor augments the groundwater resources.", "It combats saline water intrusion in the coastal areas.", "It combats adverse condition like progressive lowering of the ground-water level."],
  promptTail: "Select the correct answer using the code given below.",
  options: { a: "1 only", b: "1 and 2", c: "1 and 3", d: "2 and 3" },
  optionNotes: { a: "1 is false.", b: "1 is false.", c: "1 is false.", d: "Correct: 2 and 3 are true; 1 is false." },
  statementNotes: [ { truth: false, reason: "Artificial recharge maintains/augments groundwater; it does not fail to do so." }, { truth: true, reason: "It combats saline water intrusion in coastal areas." }, { truth: true, reason: "It combats progressive lowering of groundwater levels." } ],
  ans: "d",
  summary: "Artificial recharge combats saline intrusion and groundwater-level decline."
},
{
  year: 2024, no: 109, type: "statement",
  tags: ["storage coefficient", "pumping test", "specific yield"],
  q: "Consider the following statements regarding storage coefficient:",
  statements: ["Storage coefficient can best be determined from pumping tests of wells.", "Storage coefficient for an unconfined aquifer corresponds to its specific yield."],
  promptTail: "Which of the statement(s) given above is/are correct?",
  options: { a: "1 only", b: "2 only", c: "Both 1 and 2", d: "Neither 1 nor 2" },
  optionNotes: { a: "2 is also true.", b: "1 is also true.", c: "Correct: both statements are true.", d: "Both are true." },
  statementNotes: [ { truth: true, reason: "Storage coefficient is commonly determined from pumping tests." }, { truth: true, reason: "For an unconfined aquifer, storage coefficient approximates specific yield." } ],
  ans: "c",
  summary: "Storage coefficient is obtained from pumping tests and equals specific yield in unconfined aquifers."
},
{
  year: 2024, no: 110, type: "mcq",
  tags: ["confining layers", "aquitard", "aquifuge", "permeability"],
  q: "The correct order of decreasing permeability of confining layers is:",
  options: { a: "Aquitards, Aquifuges, Aquicludes", b: "Aquitards, Aquicludes, Aquifuges", c: "Aquifuges, Aquicludes, Aquitards", d: "Aquifuges, Aquitards, Aquicludes" },
  optionNotes: { a: "Aquifuge is less permeable than aquiclude.", b: "Correct: decreasing permeability is aquitard > aquiclude > aquifuge.", c: "Reversed.", d: "Wrong order." },
  ans: "b",
  summary: "Decreasing permeability: aquitard > aquiclude > aquifuge."
},
{
  year: 2024, no: 111, type: "mcq",
  tags: ["Darcy's law", "confined aquifer", "discharge"],
  q: "A ten-meter thick confined aquifer has hydraulic conductivity of $10\\text{ m/day}$. The groundwater discharge through one meter saturated width of the aquifer under influence of the hydraulic gradient of $0.01$ would be:",
  options: { a: "$10\\text{ m}^3/\\text{day}$", b: "$100\\text{ m}^3/\\text{day}$", c: "$1\\text{ m}^3/\\text{day}$", d: "$0.1\\text{ m}^3/\\text{day}$" },
  optionNotes: { a: "Too high; area = $10\\times1$ m².", b: "Too high.", c: "Correct: $Q=K i A=10\\times0.01\\times(10\\times1)=1\\text{ m}^3/\\text{day}$.", d: "Too low." },
  ans: "c",
  summary: "Q = K × gradient × cross-sectional area."
},
{
  year: 2024, no: 112, type: "statement",
  tags: ["secondary porosity", "fractures", "solution openings"],
  q: "Which of the following are examples of secondary porosity?",
  statements: ["Fractures", "Solution openings", "Bedding planes", "Openings formed by plants"],
  promptTail: "Select the correct answer using the code given below:",
  options: { a: "1 and 3 only", b: "2 and 3 only", c: "1, 2 and 4 only", d: "1, 2, 3 and 4" },
  optionNotes: { a: "Bedding planes are generally primary; 4 is also secondary.", b: "1 and 4 are also secondary.", c: "Correct: fractures, solution openings and plant-formed openings are secondary; bedding planes are generally primary.", d: "Bedding planes are not secondary here." },
  statementNotes: [ { truth: true, reason: "Fractures are secondary porosity." }, { truth: true, reason: "Solution openings are secondary porosity." }, { truth: false, reason: "Bedding planes are generally primary depositional features." }, { truth: true, reason: "Plant-formed openings are secondary." } ],
  ans: "c",
  summary: "Secondary porosity includes fractures, solution openings and plant-formed openings."
},
{
  year: 2024, no: 113, type: "match",
  tags: ["hydrologic parameters", "units", "transmissivity"],
  q: "Match List-I with List-II and select the correct answer using the code given below the lists:",
  list1Title: "List-I (Hydrologic parameter)",
  list2Title: "List-II (Unit)",
  list1: { P: "Porosity", Q: "Hydraulic conductivity", R: "Transmissivity", S: "Head loss" },
  list2: { "1": "$\\text{m}^2/\\text{s}$", "2": "$\\text{m/s}$", "3": "$\\text{m}$", "4": "Unit less" },
  options: { a: "3, 1, 2, 4", b: "4, 2, 1, 3", c: "4, 1, 2, 3", d: "3, 2, 1, 4" },
  optionNotes: { a: "Wrong: porosity is unitless.", b: "Correct: porosity–unitless; K–m/s; transmissivity–m²/s; head loss–m.", c: "Wrong: hydraulic conductivity is m/s, not m²/s.", d: "Wrong: porosity is unitless." },
  ans: "b",
  pairNotes: { P: "Porosity is unitless → 4.", Q: "Hydraulic conductivity is m/s → 2.", R: "Transmissivity is m²/s → 1.", S: "Head loss is m → 3." },
  summary: "Porosity unitless; K m/s; transmissivity m²/s; head loss m."
},
{
  year: 2024, no: 114, type: "mcq",
  tags: ["homogeneous aquifer", "transmissivity", "spatial variation"],
  q: "In a homogeneous aquifer:",
  options: { a: "There is a spatial variation in the value of Transmissivity.", b: "There is directional variation in the value of Transmissivity and it varies in space.", c: "There is no directional variation in the value of Transmissivity and it is different at different locations.", d: "There is no spatial variation in the value of Transmissivity and it is same at all locations." },
  optionNotes: { a: "Homogeneous means no spatial variation.", b: "That would be heterogeneous/anisotropic.", c: "Homogeneous means same at all locations.", d: "Correct: homogeneous aquifer has no spatial variation in transmissivity." },
  ans: "d",
  summary: "A homogeneous aquifer has uniform transmissivity at all locations."
},
{
  year: 2024, no: 115, type: "statement",
  tags: ["Darcy's law", "head loss", "flow path length"],
  q: "Consider the following statements regarding Darcy's law:",
  statements: ["Rate of flow through porous media is proportional to the head loss.", "Rate of flow through porous media is inversely proportional to the head loss.", "Rate of flow through porous media is proportional to the length of flow path.", "Rate of flow through porous media is inversely proportional to the length of flow path."],
  promptTail: "Which of the statements given above are correct?",
  options: { a: "1 and 3", b: "2 and 3", c: "2 and 4", d: "1 and 4" },
  optionNotes: { a: "3 is false; flow is inversely proportional to length.", b: "2 is false and 3 is false.", c: "2 is false.", d: "Correct: 1 and 4 are true." },
  statementNotes: [ { truth: true, reason: "Darcy flow is proportional to head loss." }, { truth: false, reason: "It is not inversely proportional to head loss." }, { truth: false, reason: "It is not proportional to flow-path length." }, { truth: true, reason: "It is inversely proportional to flow-path length." } ],
  ans: "d",
  summary: "Darcy flow ∝ head loss and inversely ∝ flow-path length."
},
{
  year: 2024, no: 116, type: "mcq",
  tags: ["Reynolds number", "fluid density", "viscosity"],
  q: "Which one of the following is the correct expression for Reynolds number ($N_{\\text{R}}$)? (given $\\rho$ = fluid density, $v$ = velocity of fluid, $D$ = diameter of fluid pathway, $\\mu$ = dynamic viscosity of fluid)",
  options: { a: "$N_{\\text{R}} = \\dfrac{\\rho \\mu D}{v}$", b: "$N_{\\text{R}} = \\dfrac{\\rho D}{v \\mu}$", c: "$N_{\\text{R}} = \\dfrac{\\mu v D}{\\rho}$", d: "$N_{\\text{R}} = \\dfrac{\\rho v D}{\\mu}$" },
  optionNotes: { a: "Wrong placement of viscosity/velocity.", b: "Missing v in numerator.", c: "Inverted density/viscosity.", d: "Correct: $Re=\\rho vD/\\mu$." },
  ans: "d",
  summary: "Reynolds number $Re=\\rho vD/\\mu$."
},
{
  year: 2024, no: 117, type: "mcq",
  tags: ["SAR", "water chemistry", "sodium adsorption ratio"],
  q: "A groundwater sample contains $16\\text{ meq/L}$, $80\\text{ meq/L}$ and $48\\text{ meq/L}$ of $\\text{Na}^{+}$, $\\text{Ca}^{2+}$ and $\\text{Mg}^{2+}$ respectively. What will be the Sodium Adsorption Ratio (SAR) of the groundwater sample?",
  options: { a: "5", b: "1", c: "2", d: "3" },
  optionNotes: { a: "Too high.", b: "Too low.", c: "Correct: $SAR=16/\\sqrt{(80+48)/2}=16/8=2$.", d: "Too high." },
  ans: "c",
  summary: "SAR = 16 / sqrt((80+48)/2) = 2."
},
{
  year: 2024, no: 118, type: "mcq",
  tags: ["stable isotopes", "precipitation", "temperature"],
  q: "Precipitation in areas with lower temperature or at higher latitudes will tend to have:",
  options: { a: "Lower $\\delta\\,^2\\text{H}$ and lower $\\delta\\,^{18}\\text{O}$ values", b: "Lower $\\delta\\,^2\\text{H}$ and higher $\\delta\\,^{18}\\text{O}$ values", c: "Higher $\\delta\\,^2\\text{H}$ and lower $\\delta\\,^{18}\\text{O}$ values", d: "Higher $\\delta\\,^2\\text{H}$ and higher $\\delta\\,^{18}\\text{O}$ values" },
  optionNotes: { a: "Correct: colder/higher-latitude precipitation is isotopically lighter in both H and O.", b: "O should also be lower.", c: "H should be lower.", d: "Both should be lower." },
  ans: "a",
  summary: "Colder/high-latitude precipitation has lower δ²H and lower δ¹⁸O."
},
{
  year: 2024, no: 119, type: "mcq",
  tags: ["soil aquifer treatment", "artificial recharge", "water quality"],
  q: "Soil Aquifer Treatment (SAT) involves:",
  options: { a: "Treatment of soil for better fertility", b: "Infiltration of untreated sewage effluent to the aquifer through recharge basins", c: "Infiltration of appropriately treated sewage effluent to the aquifer through recharge basins for improvement in water quality", d: "Injection of saline water into soil and aquifer" },
  optionNotes: { a: "SAT is not soil fertility treatment.", b: "Untreated effluent is not the standard SAT input.", c: "Correct: SAT infiltrates appropriately treated effluent through recharge basins for water-quality improvement.", d: "Saline-water injection is not SAT." },
  ans: "c",
  summary: "SAT infiltrates appropriately treated effluent through recharge basins to improve water quality."
},
{
  year: 2024, no: 120, type: "statement",
  tags: ["artificial recharge", "land subsidence", "energy storage"],
  q: "Consider the following statements regarding artificial recharge of groundwater projects:",
  statements: ["They are designed to maintain or augment the natural groundwater resource.", "They are designed to reduce or stop significant land subsidence.", "They are designed to conserve or extract energy in the form of hot or cold water."],
  promptTail: "Which of the statement(s) given above is/are correct?",
  options: { a: "$3$ only", b: "$1$ and $2$ only", c: "$1$ and $3$ only", d: "$1$, $2$ and $3$" },
  optionNotes: { a: "1 and 2 are also correct.", b: "3 is also correct.", c: "2 is also correct.", d: "Correct: all three are valid purposes of artificial recharge." },
  statementNotes: [ { truth: true, reason: "Artificial recharge maintains/augments groundwater." }, { truth: true, reason: "It can reduce or stop land subsidence." }, { truth: true, reason: "It can conserve or extract thermal energy." } ],
  ans: "d",
  summary: "Artificial recharge can maintain groundwater, reduce subsidence and store/ extract thermal energy."
},
{
  year: 2025, no: 109, type: "statement",
  tags: ["flowing well", "confined aquifer", "potentiometric surface"],
  q: "Which of the following conditions are required for a flowing well in a confined aquifer?",
  statements: ["Overlying impermeable layer", "Underlying impermeable layer", "Potentiometric surface above the ground surface", "Potentiometric surface below the ground surface"],
  promptTail: "Select the correct answer using the code given below:",
  options: { a: "2 and 3 only", b: "1 and 3 only", c: "1, 2 and 3", d: "1, 2 and 4" },
  optionNotes: { a: "Overlying impermeable layer is also needed.", b: "Underlying impermeable layer is also needed.", c: "Correct: confined aquifer needs overlying and underlying impermeable layers and potentiometric surface above ground.", d: "Potentiometric surface below ground would not flow." },
  statementNotes: [ { truth: true, reason: "Confined aquifer needs an overlying impermeable layer." }, { truth: true, reason: "It also needs an underlying impermeable layer." }, { truth: true, reason: "Flowing well requires potentiometric surface above ground." }, { truth: false, reason: "Below-ground potentiometric surface will not produce a flowing well." } ],
  ans: "c",
  summary: "Flowing well requires confined aquifer with both impermeable layers and potentiometric surface above ground."
},
{
  year: 2025, no: 110, type: "mcq",
  tags: ["groundwater storage", "specific yield", "water-table drop"],
  q: "In an area of $10,000\\text{ m}^2$, the water table dropped by $4\\text{ meters}$. Assuming the aquifer to be homogeneous and isotropic, if porosity of the aquifer is $30\\%$ and the specific retention is $10\\%$, the estimated change in the groundwater storage would be:",
  options: { a: "$4,000\\text{ m}^3$", b: "$12,000\\text{ m}^3$", c: "$8,000\\text{ m}^3$", d: "$16,000\\text{ m}^3$" },
  optionNotes: { a: "Too low; Sy = 0.20.", b: "Too high.", c: "Correct: $10,000\\times4\\times0.20=8,000\\text{ m}^3$.", d: "Too high." },
  ans: "c",
  summary: "Storage change = area × drop × (porosity − specific retention)."
},
{
  year: 2025, no: 111, type: "mcq",
  tags: ["specific yield", "specific retention", "porosity"],
  q: "If a rock has $55\\%$ porosity and $30\\%$ specific retention, its specific yield will be:",
  options: { a: "85%", b: "25%", c: "40%", d: "55%" },
  optionNotes: { a: "Addition is wrong.", b: "Correct: $S_y=55-30=25\\%$.", c: "Too high.", d: "That is porosity, not specific yield." },
  ans: "b",
  summary: "Specific yield = porosity − specific retention = 25%."
},
{
  year: 2025, no: 112, type: "statement",
  tags: ["hydraulic conductivity", "viscosity", "aquifer properties"],
  q: "Consider the following statements regarding hydraulic conductivity of an aquifer:",
  statements: ["It depends on dynamic viscosity of the fluid.", "It depends on aquifer properties.", "It does not depend on density of the fluid."],
  promptTail: "Which of the statement(s) given above is/are correct?",
  options: { a: "1 only", b: "1 and 2", c: "1 and 3", d: "2 and 3" },
  optionNotes: { a: "2 is also true.", b: "Correct: K depends on fluid viscosity and aquifer properties; it also depends on fluid density, so 3 is false.", c: "3 is false.", d: "1 is also true." },
  statementNotes: [ { truth: true, reason: "Hydraulic conductivity depends on dynamic viscosity." }, { truth: true, reason: "It depends on aquifer properties." }, { truth: false, reason: "It does depend on fluid density as well." } ],
  ans: "b",
  summary: "Hydraulic conductivity depends on fluid viscosity and aquifer properties; density also matters."
},
{
  year: 2025, no: 113, type: "statement",
  tags: ["permeability", "grain size", "sorting"],
  q: "Consider the following statements regarding permeability of sediments:",
  statements: ["Permeability increases with the increase in median grain size.", "Finer sediments show a greater decrease in permeability with an increase in standard deviation than coarser samples do.", "Unimodal (one dominant size) samples have a greater permeability than bimodal (two dominant sizes) samples."],
  promptTail: "Which of the statements given above are correct?",
  options: { a: "1 and 2 only", b: "2 and 3 only", c: "1 and 3 only", d: "1, 2 and 3" },
  optionNotes: { a: "3 is also correct.", b: "1 is also correct.", c: "2 is also correct.", d: "Correct: all three statements are valid." },
  statementNotes: [ { truth: true, reason: "Permeability increases with median grain size." }, { truth: true, reason: "Finer sediments are more sensitive to poor sorting." }, { truth: true, reason: "Unimodal sediments generally have higher permeability than bimodal ones." } ],
  ans: "d",
  summary: "Permeability increases with grain size, is reduced by poor sorting, and is higher in unimodal sediments."
},
{
  year: 2025, no: 114, type: "mcq",
  tags: ["interstitial velocity", "effective porosity", "Darcy velocity"],
  q: "What is the average interstitial velocity of groundwater through a sandstone having $40\\%$ effective porosity, if Darcy velocity is $25\\text{ m/day}$?",
  options: { a: "$62.5\\text{ m/day}$", b: "$10\\text{ m/day}$", c: "$100\\text{ m/day}$", d: "$1.6\\text{ m/day}$" },
  optionNotes: { a: "Correct: $V_i=25/0.40=62.5\\text{ m/day}$.", b: "Too low.", c: "Too high.", d: "This is $25\\times0.40/??$ wrong." },
  ans: "a",
  summary: "Interstitial velocity = Darcy velocity / effective porosity = 62.5 m/day."
},
{
  year: 2025, no: 115, type: "mcq",
  tags: ["groundwater flow direction", "hydraulic head", "water table"],
  q: "Consider the following diagram, where two places A and B are at altitudes of $800\\text{ m}$ and $300\\text{ m}$ above Mean Sea Level, respectively. The water table lies at a depth of $600\\text{ m}$ below A and at a depth of $100\\text{ m}$ below B. What will be the direction of groundwater movement?",
  options: { a: "From A to B", b: "From B to A", c: "Alternately between A and B", d: "No movement" },
  optionNotes: { a: "Wrong: heads are equal.", b: "Wrong: heads are equal.", c: "No alternating flow.", d: "Correct: head at A = $800-600=200\\text{ m}$; head at B = $300-100=200\\text{ m}$; no gradient, so no movement." },
  ans: "d",
  media: { src: "assets/gsi/2025_hydro_115.webp" },
  summary: "Equal hydraulic heads at A and B give no groundwater movement."
},
{
  year: 2025, no: 116, type: "mcq",
  tags: ["Bernoulli equation", "total head", "pressure head"],
  q: "As per Bernoulli's equation, the total head of groundwater at a given point in the aquifer includes:",
  options: { a: "Elevation head and velocity head only", b: "Elevation head and pressure head only", c: "Velocity head and pressure head only", d: "Elevation head, pressure head and velocity head" },
  optionNotes: { a: "Missing pressure head.", b: "Missing velocity head.", c: "Missing elevation head.", d: "Correct: total head includes elevation, pressure and velocity heads." },
  ans: "d",
  summary: "Bernoulli total head includes elevation, pressure and velocity heads."
},
{
  year: 2025, no: 117, type: "mcq",
  tags: ["water chemistry", "equivalents per million", "sodium"],
  q: "The concentration of $\\text{Na}^{+}$ in a water sample is $92\\text{ parts per million}$. What is the concentration of $\\text{Na}^{+}$ in equivalents per million in the water sample? (Atomic mass of Na = 23)",
  options: { a: "8", b: "2116", c: "4", d: "92" },
  optionNotes: { a: "Wrong; divide ppm by equivalent weight.", b: "Multiplication is wrong.", c: "Correct: $92/23=4\\text{ epm}$.", d: "That is ppm, not epm." },
  ans: "c",
  summary: "Na epm = ppm / atomic mass = 92/23 = 4 epm."
},
{
  year: 2025, no: 118, type: "mcq",
  tags: ["Piper diagram", "water chemistry", "trilinear diagram"],
  q: "The Piper (trilinear) diagram is commonly used in which one of the following studies?",
  options: { a: "Groundwater flow", b: "Soil moisture", c: "Water chemistry", d: "Pumping tests" },
  optionNotes: { a: "Piper diagram is not a flow-net tool.", b: "Not soil moisture.", c: "Correct: Piper/trilinear diagram is used for water chemistry classification.", d: "Not pumping-test analysis." },
  ans: "c",
  summary: "Piper/trilinear diagrams are used for water-chemistry classification."
},
{
  year: 2025, no: 119, type: "statement",
  tags: ["isotopes", "groundwater age", "radioactive isotopes"],
  q: "Consider the following statements regarding isotopes:",
  statements: ["Isotopes have the same atomic number and different atomic weights.", "Isotopes have the same atomic weight and different atomic numbers.", "Isotopes have varying number of neutrons in the nucleus.", "Radioactive isotopes can be used to determine the age of groundwater."],
  promptTail: "Which of the statements given above are correct?",
  options: { a: "1 and 2 only", b: "1, 2 and 3", c: "1, 3 and 4", d: "2, 3 and 4" },
  optionNotes: { a: "2 is false; 3 and 4 are true.", b: "2 is false.", c: "Correct: 1, 3 and 4 are true; 2 is false.", d: "2 is false." },
  statementNotes: [ { truth: true, reason: "Isotopes have same atomic number but different atomic weights." }, { truth: false, reason: "Isotopes do not have same atomic weight and different atomic numbers." }, { truth: true, reason: "Isotopes differ in neutron number." }, { truth: true, reason: "Radioactive isotopes are used for groundwater age." } ],
  ans: "c",
  summary: "Isotopes share atomic number, differ in neutrons/atomic weight; radioactive isotopes date groundwater."
},
{
  year: 2025, no: 120, type: "mcq",
  tags: ["artificial recharge", "stream-channel method", "influent streams"],
  q: "The stream channel method is generally applied for artificial recharge of groundwater from:",
  options: { a: "Influent streams", b: "Effluent streams", c: "Both influent and effluent streams", d: "Ephemeral streams" },
  optionNotes: { a: "Correct: stream-channel recharge is applied to influent streams.", b: "Effluent streams gain water from groundwater, not recharge it.", c: "Not both; effluent streams are not suitable.", d: "Ephemeral streams alone are not the general answer." },
  ans: "a",
  summary: "Stream-channel artificial recharge is generally applied to influent streams."
},
{
  year: 2026, no: 109, type: "statement",
  tags: ["capillary zone", "pore size", "capillary rise"],
  q: "Consider the following statements regarding subsurface water:",
  statements: ["The thickness of the capillary zone vary inversely with the pore size of soil or rock", "Expected capillary rise of water in silt is less than that of sand; with assumption that both formation have same porosity"],
  promptTail: "Which of the statement(s) given above is/are correct?",
  options: { a: "Both 1 and 2", b: "1 only", c: "2 only", d: "Neither 1 nor 2" },
  optionNotes: { a: "2 is false; silt has finer pores and greater capillary rise.", b: "Correct: statement 1 is true; statement 2 is false.", c: "2 is false.", d: "1 is true." },
  statementNotes: [ { truth: true, reason: "Capillary-zone thickness varies inversely with pore size." }, { truth: false, reason: "Silt has finer pores than sand, so capillary rise is greater, not less." } ],
  ans: "b",
  summary: "Capillary-zone thickness varies inversely with pore size; silt has greater capillary rise than sand."
},
{
  year: 2026, no: 110, type: "mcq",
  tags: ["groundwater storage", "specific yield", "water-table drop"],
  q: "In an area of $300\\text{ hectares (ha)}$, the water table dropped by $5\\text{ m}$. If the porosity is $40\\%$ and the specific retention is $20\\%$, what is the change in groundwater storage volume?",
  options: { a: "$1500\\text{ ha.m}$", b: "$900\\text{ ha.m}$", c: "$600\\text{ ha.m}$", d: "$300\\text{ ha.m}$" },
  optionNotes: { a: "This is area × drop without Sy.", b: "Too high.", c: "Too high.", d: "Correct: $Sy=0.40-0.20=0.20$; $300\\times5\\times0.20=300\\text{ ha.m}$." },
  ans: "d",
  summary: "Storage change = area × drop × specific yield = 300 ha.m."
},
{
  year: 2026, no: 111, type: "mcq",
  tags: ["transmissivity", "hydraulic conductivity", "aquifer thickness"],
  q: "A confined aquifer has hydraulic conductivity value of $30\\text{ m/day}$. What is its transmissivity if the saturated thickness of the aquifer is $6\\text{ m}$?",
  options: { a: "$5\\text{ m}^2\\text{/day}$", b: "$5400\\text{ m}^3\\text{/day}$", c: "$180\\text{ m}^2\\text{/day}$", d: "$1080\\text{ m}^3\\text{/day}$" },
  optionNotes: { a: "Wrong operation.", b: "Wrong units/operation.", c: "Correct: $T=Kb=30\\times6=180\\text{ m}^2\\text{/day}$.", d: "Wrong operation." },
  ans: "c",
  summary: "Transmissivity T = K × saturated thickness = 180 m²/day."
},
{
  year: 2026, no: 112, type: "mcq",
  tags: ["groundwater storage", "specific yield", "unconfined aquifer"],
  q: "How much water can be produced by lowering the water table of an unconfined aquifer by $4\\text{ meters}$ over an area of one square kilometre? (aquifer porosity = $0.4$ and specific retention = $0.15$)",
  options: { a: "$10^4\\text{ m}^3$", b: "$10^5\\text{ m}^3$", c: "$10^6\\text{ m}^3$", d: "$10^7\\text{ m}^3$" },
  optionNotes: { a: "Too low.", b: "Too low.", c: "Correct: $Sy=0.25$; $10^6\\times4\\times0.25=10^6\\text{ m}^3$.", d: "Too high." },
  ans: "c",
  summary: "Produced water = area × drawdown × specific yield = 10⁶ m³."
},
{
  year: 2026, no: 113, type: "mcq",
  tags: ["porosity", "void ratio"],
  q: "What will be the porosity of the rock, if it has void ratio of $0.25$?",
  options: { a: "$75\\%$", b: "$50\\%$", c: "$25\\%$", d: "$20\\%$" },
  optionNotes: { a: "Too high.", b: "Too high.", c: "That is void ratio, not porosity.", d: "Correct: $n=e/(1+e)=0.25/1.25=0.20=20\\%$." },
  ans: "d",
  summary: "Porosity n = e/(1+e); e=0.25 gives 20%."
},
{
  year: 2026, no: 114, type: "mcq",
  tags: ["porosity", "sedimentary deposits", "compaction"],
  q: "Which one of the following statements regarding porosity of sedimentary deposits is NOT correct?",
  options: { a: "Porosity depends on the shape and arrangement of individual particles/grains", b: "Porosity depends on the degree of cementation and compaction", c: "Porosity increases with depth of burial in sedimentary rocks subject to compaction", d: "Well sorted sedimentary deposits have higher porosity than poorly sorted sedimentary deposits" },
  optionNotes: { a: "True: grain shape/arrangement affects porosity.", b: "True: cementation/compaction affect porosity.", c: "Correct answer: porosity decreases with burial compaction, not increases.", d: "True: well-sorted sediments generally have higher porosity." },
  ans: "c",
  summary: "Porosity decreases with burial compaction; statement (c) is not correct."
},
{
  year: 2026, no: 115, type: "mcq",
  tags: ["interstitial velocity", "effective porosity", "Darcy velocity"],
  q: "An aquifer has effective porosity ($\\alpha$) of $25\\%$. Which one of the following is the correct relationship between average interstitial/linear velocity ($V_{\\alpha}$) and Darcy velocity ($v$)?",
  options: { a: "$V_{\\alpha} = 0.25v$", b: "$V_{\\alpha} = 4v$", c: "$V_{\\alpha} = 2.5v$", d: "$V_{\\alpha} = v$" },
  optionNotes: { a: "Inverted; divide by porosity.", b: "Correct: $V_{\\alpha}=v/0.25=4v$.", c: "Wrong factor.", d: "Wrong; interstitial velocity is greater than Darcy velocity." },
  ans: "b",
  summary: "Interstitial velocity = Darcy velocity / effective porosity = 4v."
},
{
  year: 2026, no: 116, type: "mcq",
  tags: ["Darcy's law", "specific discharge", "interstitial velocity"],
  q: "Which one of the following statements regarding Darcy's law is NOT correct?",
  options: { a: "Specific discharge is equal to product of hydraulic conductivity and hydraulic gradient", b: "Specific discharge is equal to the rate of flow of water through unit cross-sectional area of the medium, perpendicular to direction of groundwater flow", c: "Specific discharge is equal to average interstitial/linear velocity", d: "Specific discharge is proportional to the hydraulic gradient" },
  optionNotes: { a: "True: $q=Ki$.", b: "True: specific discharge is flow per unit area.", c: "Correct answer: specific discharge is not equal to average interstitial velocity; it is $v/n_e$ smaller.", d: "True: specific discharge is proportional to gradient." },
  ans: "c",
  summary: "Specific discharge is not equal to interstitial velocity; interstitial velocity = specific discharge/effective porosity."
},
{
  year: 2026, no: 117, type: "statement",
  tags: ["Reynolds number", "density", "viscosity"],
  q: "Which of the following statements regarding Reynolds number are correct?",
  statements: ["Reynolds number depends on fluid density", "Reynolds number is independent of velocity of the fluid", "Reynolds number depends on diameter of pipe or conduit", "Reynolds number is independent of the dynamic viscosity of the fluid"],
  promptTail: "Select the answer using the code given below:",
  options: { a: "1 and 2 only", b: "1, 2 and 3", c: "1 and 3 only", d: "2 and 4" },
  optionNotes: { a: "2 is false.", b: "2 is false.", c: "Correct: 1 and 3 are true; 2 and 4 are false.", d: "2 and 4 are false." },
  statementNotes: [ { truth: true, reason: "Reynolds number depends on fluid density." }, { truth: false, reason: "It depends on velocity." }, { truth: true, reason: "It depends on conduit diameter." }, { truth: false, reason: "It depends on dynamic viscosity." } ],
  ans: "c",
  summary: "Reynolds number depends on density and diameter; it also depends on velocity and viscosity."
},
{
  year: 2026, no: 118, type: "mcq",
  tags: ["groundwater age", "tritium", "isotopes"],
  q: "Which one of the following isotopes is used to estimate the age of groundwater?",
  options: { a: "Tritium ($^3\\text{H}$)", b: "Deuterium ($^2\\text{H}$)", c: "$^{16}\\text{O}$", d: "$^{18}\\text{O}$" },
  optionNotes: { a: "Correct: tritium is used for groundwater age, especially young water.", b: "Deuterium is stable and not a dating isotope.", c: "O-16 is stable.", d: "O-18 is stable and used as a tracer, not a dating isotope." },
  ans: "a",
  summary: "Tritium is used to estimate groundwater age."
},
{
  year: 2026, no: 119, type: "statement",
  tags: ["artificial recharge", "ditch and furrow", "furrows"],
  q: "Consider the following statements regarding Ditch and Furrow method for artificial recharge of groundwater:",
  statements: ["In the Ditch and Furrow method, water is distributed to a series of ditches or furrows", "The ditches and furrows are shallow, flat bottomed and closely spaced"],
  promptTail: "Which of the statement(s) given above is/are correct?",
  options: { a: "1 only", b: "2 only", c: "Neither 1 nor 2", d: "Both 1 and 2" },
  optionNotes: { a: "2 is also true.", b: "1 is also true.", c: "Both are true.", d: "Correct: both statements describe ditch-and-furrow recharge." },
  statementNotes: [ { truth: true, reason: "Water is distributed to a series of ditches/furrows." }, { truth: true, reason: "Ditches/furrows are shallow, flat-bottomed and closely spaced." } ],
  ans: "d",
  summary: "Ditch-and-furrow recharge uses shallow, flat-bottomed, closely spaced furrows."
},
{
  year: 2026, no: 120, type: "mcq",
  tags: ["artificial recharge", "recharge pit", "lithology"],
  q: "The lithologic succession of an area as obtained from a borehole is given in the accompanying figure. A pit is required to be excavated for artificial recharge of groundwater. What should be the minimum depth of recharge pit?",
  options: { a: "$12\\text{ m}$", b: "$40\\text{ m}$", c: "$52\\text{ m}$", d: "$100\\text{ m}$" },
  optionNotes: { a: "Correct: the top 0–12 m is clay; the pit must reach the permeable sand below, so minimum depth is 12 m.", b: "40 m would reach the base of sand, deeper than minimum.", c: "Too deep.", d: "Too deep; reaches hard crystalline rocks." },
  ans: "a",
  media: { src: "assets/gsi/2026_hydro_120.webp" },
  summary: "Minimum recharge-pit depth is 12 m to penetrate the clay and reach permeable sand."
}
]);