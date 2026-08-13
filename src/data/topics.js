// ELECTROLENS — Local Knowledge Base
// 70 verified, student-friendly electrical & electronics engineering topics.
// No external API is used. Every explanation below is static, human-authored content.

export const CATEGORIES = [
  { id: "basics", label: "Electrical Basics", icon: "⚡" },
  { id: "power", label: "Power Systems", icon: "🏭" },
  { id: "machines", label: "Electrical Machines", icon: "⚙️" },
  { id: "electronics", label: "Electronics", icon: "🔌" },
  { id: "reallife", label: "Real World Electricity", icon: "🏠" },
  { id: "safety", label: "Electrical Safety", icon: "🛡️" },
];

const topics = [
  // ───────────────────────── BASICS ─────────────────────────
  {
    id: "what-is-electricity",
    title: "What is Electricity?",
    category: "basics",
    icon: "⚡",
    shortDescription: "The flow of electric charge through a conductor.",
    explanation:
      "Electricity is the flow of electric charge, usually carried by free electrons moving through a conductor like copper wire. Every atom contains electrons, and in metals some of these electrons are loosely bound and free to move. When a source like a battery pushes on these electrons, they drift in one direction, and that organized drift of charge is what we call an electric current.",
    steps: [
      "Atoms in a conductor (like copper) have loosely bound outer electrons.",
      "A power source (battery/generator) creates a difference in electric potential — voltage.",
      "This potential difference pushes free electrons to drift through the conductor.",
      "The organized movement of electrons is the electric current.",
      "As current flows through a device, it delivers energy that can do work — light a bulb, spin a motor, heat a wire.",
    ],
    realWorldExample:
      "When you flip a light switch, you complete a circuit. Electrons already inside the wire begin drifting almost instantly, and the bulb lights up in a fraction of a second — even though individual electrons move quite slowly.",
    keyPoints: [
      "Electricity is charge in motion, not charge itself.",
      "Free electrons in conductors carry the current.",
      "A voltage source is needed to make electrons drift in one direction.",
      "Electric energy can be converted into light, heat, motion, or sound.",
    ],
    formula: "I = Q / t  (Current = Charge / Time)",
    safetyNote:
      "Never touch bare wires or damaged cables — the human body is a conductor and current can flow through it.",
    animationType: "circuit",
  },
  {
    id: "what-is-voltage",
    title: "What is Voltage?",
    category: "basics",
    icon: "🔋",
    shortDescription: "The electrical 'pressure' that pushes current through a circuit.",
    explanation:
      "Voltage is the difference in electric potential energy between two points. It is often compared to water pressure in a pipe — the higher the pressure (voltage), the more forcefully water (current) is pushed through. Voltage doesn't flow itself; it is what drives current to flow.",
    steps: [
      "A voltage source (cell, battery, generator) separates positive and negative charge.",
      "This separation creates an electric field between the two terminals.",
      "When a conductor connects the terminals, the field pushes electrons through it.",
      "The 'push' experienced by the charges is measured as voltage, in volts (V).",
    ],
    realWorldExample:
      "A 1.5V AA battery and a 12V car battery both store energy, but the car battery pushes charge with far more 'pressure', which is why it can crank a heavy engine starter motor.",
    keyPoints: [
      "Voltage is potential difference, measured in volts (V).",
      "Voltage is always measured between two points.",
      "Higher voltage means a stronger push on electric charge.",
      "No voltage difference means no current will flow.",
    ],
    formula: "V = W / Q  (Voltage = Work done / Charge)",
    safetyNote: "Even a few hundred milliamps at high voltage can be lethal — always de-energize circuits before working on them.",
    animationType: "circuit",
  },
  {
    id: "what-is-current",
    title: "What is Current?",
    category: "basics",
    icon: "🌊",
    shortDescription: "The rate of flow of electric charge through a conductor.",
    explanation:
      "Electric current is the amount of charge passing a point in a circuit per second. It is measured in amperes (A). Conventional current is defined as flowing from positive to negative, even though electrons physically move the opposite way.",
    steps: [
      "A closed circuit is formed between a source and a load.",
      "Voltage from the source creates an electric field in the conductor.",
      "Free electrons drift under this field, opposite to the direction of conventional current.",
      "The charge passing per second through any cross-section is the current.",
    ],
    realWorldExample:
      "A mobile charger typically delivers around 1-2A, while a household electric kettle can draw 8-10A because it needs far more energy delivered per second to heat water quickly.",
    keyPoints: [
      "Current is measured in amperes (A).",
      "Conventional current direction is opposite to actual electron flow.",
      "More current generally means more energy delivered per second.",
      "Current needs a closed (complete) path to flow.",
    ],
    formula: "I = Q / t",
    safetyNote: "Current, not voltage alone, is what determines the severity of an electric shock to the human body.",
    animationType: "circuit",
  },
  {
    id: "what-is-resistance",
    title: "What is Resistance?",
    category: "basics",
    icon: "🧱",
    shortDescription: "The opposition a material offers to the flow of current.",
    explanation:
      "Resistance is the property of a material that opposes the flow of electric current, converting some electrical energy into heat. It depends on the material, its length, its cross-sectional area, and temperature. Materials like copper have low resistance; materials like rubber have very high resistance.",
    steps: [
      "Electrons drifting through a conductor collide with atoms in the material.",
      "These collisions resist the electrons' motion and dissipate energy as heat.",
      "Longer or thinner wires cause more collisions, increasing resistance.",
      "The material itself (its resistivity) also determines how much it resists current.",
    ],
    realWorldExample:
      "A nichrome heating element in a toaster has high resistance on purpose — the resistance converts electrical energy directly into heat to toast your bread.",
    keyPoints: [
      "Resistance is measured in ohms (Ω).",
      "R = ρL/A — resistance increases with length, decreases with cross-sectional area.",
      "Resistance causes energy loss as heat (I²R losses).",
      "Insulators have extremely high resistance; conductors have very low resistance.",
    ],
    formula: "R = ρ × (L / A)",
    safetyNote: null,
    animationType: "circuit",
  },
  {
    id: "ohms-law",
    title: "Ohm's Law",
    category: "basics",
    icon: "📐",
    shortDescription: "The fundamental relationship between voltage, current and resistance.",
    explanation:
      "Ohm's Law states that the current through a conductor is directly proportional to the voltage across it and inversely proportional to its resistance, provided temperature stays constant. It is the single most used formula in electrical engineering.",
    steps: [
      "Apply a voltage V across a resistor of resistance R.",
      "The voltage pushes electrons through the resistor, creating current I.",
      "Increasing V increases I proportionally, if R is constant.",
      "Increasing R for the same V reduces I proportionally.",
    ],
    realWorldExample:
      "If you know a bulb has 240Ω resistance and is connected to 230V mains, Ohm's Law tells you it draws about 0.96A of current — useful for choosing the right fuse rating.",
    keyPoints: [
      "V = I × R is the core equation.",
      "Doubling voltage doubles current (for fixed resistance).",
      "Doubling resistance halves current (for fixed voltage).",
      "It only strictly holds for 'ohmic' components at constant temperature.",
    ],
    formula: "V = I × R",
    safetyNote: null,
    animationType: "circuit",
  },
  {
    id: "ac-vs-dc",
    title: "AC vs DC",
    category: "basics",
    icon: "🔀",
    shortDescription: "Two fundamental ways electric current can flow.",
    explanation:
      "Direct Current (DC) flows in one constant direction, like from a battery. Alternating Current (AC) periodically reverses direction, tracing a sine wave — this is what comes out of household wall sockets. AC is used for power distribution because its voltage can be easily stepped up or down using transformers, which is far harder to do efficiently with DC.",
    steps: [
      "DC sources (batteries, solar cells) push charge in one fixed direction only.",
      "AC sources (generators) produce a voltage that rises, falls, and reverses periodically.",
      "AC's changing voltage lets transformers step it up for transmission, and down for safe home use.",
      "Many devices internally convert AC back to DC using a rectifier.",
    ],
    realWorldExample:
      "Your phone charger takes 230V AC from the wall and converts it to a steady 5V or 20V DC, because the phone's battery and internal electronics need direct current.",
    keyPoints: [
      "DC: constant direction, used in batteries and electronics.",
      "AC: reverses direction periodically, used for power transmission and mains supply.",
      "AC voltage can be transformed efficiently; DC voltage historically could not.",
      "India and most of the world use 50Hz AC mains; the US uses 60Hz.",
    ],
    formula: "v(t) = Vmax × sin(ωt)",
    safetyNote: null,
    animationType: "wave",
  },
  {
    id: "electrical-power",
    title: "Electrical Power",
    category: "basics",
    icon: "💡",
    shortDescription: "The rate at which electrical energy is converted or consumed.",
    explanation:
      "Electrical power is the rate at which electrical energy is transferred or converted into another form, such as light, heat, or motion. It is measured in watts (W). A device's power rating tells you how quickly it consumes energy.",
    steps: [
      "Current flows through a device under an applied voltage.",
      "The device converts electrical energy into another form (light, heat, motion).",
      "The rate of this conversion, per second, is the power.",
      "Power rating (in watts) tells you how fast a device uses energy.",
    ],
    realWorldExample:
      "A 100W bulb converts electrical energy to light and heat twice as fast as a 50W bulb, which is why it appears brighter but also costs more to run.",
    keyPoints: [
      "Power is measured in watts (W); 1000W = 1kW.",
      "P = V × I is the basic power formula.",
      "Higher wattage devices consume more energy per unit time.",
      "Power and energy are related but different — energy is power used over time.",
    ],
    formula: "P = V × I",
    safetyNote: null,
    animationType: "circuit",
  },
  {
    id: "electrical-energy",
    title: "Electrical Energy",
    category: "basics",
    icon: "🔋",
    shortDescription: "The total electricity consumed over a period of time.",
    explanation:
      "Electrical energy is the total amount of electrical work done, equal to power multiplied by the time for which it is used. Electricity bills are based on energy consumption, measured in kilowatt-hours (kWh) — commonly called 'units'.",
    steps: [
      "A device draws a certain power (in kW) while operating.",
      "It runs for a certain duration (in hours).",
      "Multiplying power by time gives total energy consumed.",
      "Utility companies bill customers based on total kWh (units) used.",
    ],
    realWorldExample:
      "A 1000W (1kW) heater running for 3 hours consumes 3 kWh — that's '3 units' on your electricity bill.",
    keyPoints: [
      "Energy = Power × Time.",
      "Standard billing unit is the kilowatt-hour (kWh).",
      "Running a high-power device for a short time can use the same energy as a low-power device for a long time.",
      "Energy-efficient appliances reduce electricity bills by lowering power draw for the same task.",
    ],
    formula: "E (kWh) = P (kW) × t (hours)",
    safetyNote: null,
    animationType: "circuit",
  },
  {
    id: "frequency",
    title: "Frequency",
    category: "basics",
    icon: "〰️",
    shortDescription: "How many times AC voltage completes a full cycle per second.",
    explanation:
      "Frequency is the number of complete AC cycles that occur in one second, measured in hertz (Hz). India, the UK, and most of the world use 50Hz mains; North America uses 60Hz. Frequency must be tightly maintained across a power grid, since generators and motors are designed to synchronize with it.",
    steps: [
      "An AC generator's rotor spins, producing a voltage that rises and falls sinusoidally.",
      "One complete rise-and-fall cycle is one 'cycle' of AC.",
      "The number of these cycles completed in one second is the frequency.",
      "Grid operators constantly balance generation and demand to keep frequency stable.",
    ],
    realWorldExample:
      "A ceiling fan motor designed for 50Hz will spin at a different, often incorrect, speed if used on a 60Hz supply, because motor speed is directly tied to supply frequency.",
    keyPoints: [
      "Measured in hertz (Hz); India uses 50Hz.",
      "Frequency deviations can damage grid-connected equipment.",
      "Motor and generator speeds are directly linked to frequency.",
      "Modern grids use automatic controls to hold frequency within a tight band.",
    ],
    formula: "f = 1 / T  (T = time period of one cycle)",
    safetyNote: null,
    animationType: "wave",
  },
  {
    id: "phase-and-neutral",
    title: "Phase and Neutral",
    category: "basics",
    icon: "🔌",
    shortDescription: "The two key wires that deliver single-phase AC power to your home.",
    explanation:
      "In a household AC supply, the 'phase' (or 'live') wire carries the alternating voltage from the supply, while the 'neutral' wire completes the circuit back to the transformer, and is close to earth potential. Current flows out through the phase wire, through your appliance, and back through the neutral.",
    steps: [
      "The distribution transformer's secondary winding has a phase terminal and a grounded neutral terminal.",
      "The phase wire carries the alternating 230V potential into your home.",
      "The neutral wire is bonded to earth at the transformer, staying near 0V.",
      "Appliances connect between phase and neutral, allowing current to complete the loop.",
    ],
    realWorldExample:
      "A simple test lamp glows when touched between phase and neutral (or phase and earth), but stays off between neutral and earth — because there is normally no significant voltage difference there.",
    keyPoints: [
      "Phase wire is 'live' and carries the alternating voltage.",
      "Neutral is the return path, near 0V (earth potential).",
      "Touching the phase wire while grounded can cause a shock.",
      "In India, phase wires are typically insulated red/brown, neutral is black/blue.",
    ],
    formula: null,
    safetyNote: "Always assume the phase wire is live even when a switch appears off — verify with a tester before touching.",
    animationType: "circuit",
  },
  {
    id: "conductors-and-insulators",
    title: "Conductors and Insulators",
    category: "basics",
    icon: "🧵",
    shortDescription: "Materials that allow or block the flow of electric current.",
    explanation:
      "Conductors are materials with many free electrons that allow current to pass easily — like copper, aluminium, and silver. Insulators have tightly bound electrons that resist current flow — like rubber, glass, and PVC. Engineers use conductors to carry current and insulators to safely contain it.",
    steps: [
      "In conductors, outer electrons are loosely bound and free to drift under a voltage.",
      "In insulators, electrons are tightly bound to atoms and cannot move freely.",
      "Cables are made with a conducting core (copper) and an insulating jacket (PVC/rubber).",
      "The insulation prevents current from leaking out or causing shocks/short circuits.",
    ],
    realWorldExample:
      "An electrical cable uses copper (a conductor) at its core to carry current, wrapped in PVC (an insulator) so a person can safely hold or route the cable without getting shocked.",
    keyPoints: [
      "Conductors: copper, aluminium, silver, gold.",
      "Insulators: rubber, PVC, glass, dry wood, air (to a large extent).",
      "Semiconductors (like silicon) fall in between and are used in electronics.",
      "Damaged insulation is a leading cause of electrical shocks and fires.",
    ],
    formula: null,
    safetyNote: "Always inspect cables for cracked or worn insulation before use.",
    animationType: "circuit",
  },
  {
    id: "series-circuit",
    title: "Series Circuit",
    category: "basics",
    icon: "➖",
    shortDescription: "A circuit where components are connected end-to-end in a single path.",
    explanation:
      "In a series circuit, all components are connected along a single path, so the same current flows through every component. If any one component fails or is disconnected, the entire circuit is broken. Voltage divides across components based on their resistance.",
    steps: [
      "Components are connected end-to-end, forming one single loop.",
      "The same current flows through every component in the loop.",
      "Total resistance is the sum of all individual resistances.",
      "Voltage across each component depends on its share of the total resistance.",
    ],
    realWorldExample:
      "Old-style decorative fairy lights were often wired in series — if one bulb burned out, the entire string would go dark, because the single current path was broken.",
    keyPoints: [
      "Same current everywhere in the loop.",
      "Total resistance = R1 + R2 + R3 + ...",
      "One broken component breaks the whole circuit.",
      "Voltage divides proportionally across resistances.",
    ],
    formula: "R_total = R1 + R2 + R3 + ...",
    safetyNote: null,
    animationType: "circuit",
  },
  {
    id: "parallel-circuit",
    title: "Parallel Circuit",
    category: "basics",
    icon: "➗",
    shortDescription: "A circuit where components each get their own independent path.",
    explanation:
      "In a parallel circuit, components are connected across the same two points, giving each one its own independent branch. All branches share the same voltage, but current divides between them based on resistance. If one branch fails, others keep working.",
    steps: [
      "Multiple components are connected between the same two common nodes.",
      "Each component branch sees the full supply voltage.",
      "Current splits between branches, more flowing through lower-resistance paths.",
      "If one branch opens, current still flows through the remaining branches.",
    ],
    realWorldExample:
      "Household wiring uses parallel circuits — so turning off the kitchen light doesn't switch off the bedroom fan, since each appliance is on its own parallel branch.",
    keyPoints: [
      "Same voltage across every branch.",
      "1/R_total = 1/R1 + 1/R2 + ...",
      "A fault in one branch doesn't necessarily disable others.",
      "Nearly all home and building wiring uses parallel circuits.",
    ],
    formula: "1/R_total = 1/R1 + 1/R2 + ...",
    safetyNote: null,
    animationType: "circuit",
  },
  {
    id: "open-circuit",
    title: "Open Circuit",
    category: "basics",
    icon: "🔓",
    shortDescription: "A break in the circuit path that stops current from flowing.",
    explanation:
      "An open circuit occurs when there is a break somewhere in the current's path — a loose wire, a blown fuse, a switched-off switch, or a broken filament. Since current needs a complete, closed loop to flow, any break stops the current entirely, resulting in resistance that behaves as effectively infinite.",
    steps: [
      "A circuit is designed as a closed loop from source, through load, and back.",
      "A wire disconnects, a switch opens, or a component fails internally.",
      "The loop is no longer continuous — there's a gap in the path.",
      "No current can flow, so any connected load simply stops working.",
    ],
    realWorldExample:
      "A bulb that suddenly stops lighting, even though the switch is 'on', often has an open circuit inside — usually a burnt-out filament that has physically broken.",
    keyPoints: [
      "Open circuit = infinite resistance, zero current.",
      "Common causes: switches, blown fuses, broken wires, dead batteries.",
      "Deliberately opening a circuit (a switch) is how we safely turn things off.",
      "A multimeter's continuity test can locate an unwanted open circuit.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "circuit",
  },

  // ───────────────────────── SAFETY ─────────────────────────
  {
    id: "ground-earth",
    title: "Ground / Earth",
    category: "safety",
    icon: "🌍",
    shortDescription: "A safety path that channels fault current safely into the ground.",
    explanation:
      "Earthing (grounding) connects the metal body of an appliance, and one point of the electrical system, to the earth via a low-resistance conductor. If a fault causes the live wire to touch the metal casing, the earth wire gives fault current a safe, low-resistance path to flow, tripping a breaker/fuse instead of passing through a person who touches the casing.",
    steps: [
      "A copper earth wire connects an appliance's metal body to an earth electrode buried in the ground.",
      "During normal operation, the earth wire carries no current at all.",
      "If a live wire accidentally touches the metal casing, fault current takes the low-resistance earth path.",
      "This surge of current trips the circuit breaker/fuse, instantly disconnecting the supply.",
      "Without earthing, that fault current could instead pass through anyone who touches the casing.",
    ],
    realWorldExample:
      "Metal-bodied appliances like washing machines and refrigerators are earthed by law in most countries, precisely so an internal fault trips the breaker rather than electrifying the case.",
    keyPoints: [
      "Earthing provides a safe path for fault current.",
      "It should always have lower resistance than the human body.",
      "Earth pins on plugs must never be removed or bypassed.",
      "Earthing works together with fuses/MCBs/RCCBs for full protection.",
    ],
    formula: null,
    safetyNote: "Never use a 3-pin appliance with the earth pin cut off — this removes a critical layer of shock protection.",
    animationType: "earthing",
  },
  {
    id: "short-circuit",
    title: "Short Circuit",
    category: "safety",
    icon: "💥",
    shortDescription: "An unintended low-resistance path that causes a dangerous current surge.",
    explanation:
      "A short circuit happens when live and neutral (or live and earth) wires accidentally touch directly, creating an unintended path of very low resistance. By Ohm's Law, low resistance with normal voltage means extremely high current, which generates intense heat and can cause fires or damage equipment within milliseconds.",
    steps: [
      "Insulation on live and neutral wires gets damaged and the bare conductors touch.",
      "This creates an unintended, very low-resistance path for current.",
      "Since I = V/R, a tiny resistance causes a massive current spike.",
      "This surge generates intense heat almost instantly.",
      "A properly rated fuse or MCB detects the surge and cuts the supply before a fire starts.",
    ],
    realWorldExample:
      "A frayed extension cord where bare live and neutral wires touch can spark and trip the MCB immediately — that trip is the protection system doing its job.",
    keyPoints: [
      "Caused by very low resistance between live and neutral/earth.",
      "Leads to dangerously high current in a very short time.",
      "Main hazards: fire, equipment damage, arc flashes.",
      "Fuses/MCBs are specifically designed to interrupt short-circuit currents.",
    ],
    formula: "I_short = V / R_fault  (R_fault ≈ 0, so I_short is very large)",
    safetyNote: "Never ignore a tripping breaker — repeated trips indicate a real fault that needs investigation.",
    animationType: "earthing",
  },
  {
    id: "fuse",
    title: "Fuse",
    category: "safety",
    icon: "🧯",
    shortDescription: "A sacrificial wire that melts to protect a circuit from excess current.",
    explanation:
      "A fuse is a simple protective device containing a thin metal wire or strip with a precisely rated melting current. If current exceeds this rating — due to a short circuit or overload — the fuse element heats up rapidly and melts, physically breaking the circuit and stopping the flow of current before damage or fire occurs.",
    steps: [
      "Current normally flows through the fuse's thin metal element without issue.",
      "A fault (short circuit/overload) causes current to exceed the fuse's rated value.",
      "I²R heating in the thin element rises sharply, heating it rapidly.",
      "The element reaches its melting point and physically breaks apart.",
      "With the element gone, the circuit path is open, and current flow stops immediately.",
    ],
    realWorldExample:
      "A car's fuse box contains many small fuses, each protecting a different circuit (headlights, radio, wipers) — if the wiper motor short-circuits, only its fuse blows, protecting the rest of the car's electronics.",
    keyPoints: [
      "Fuses are 'sacrificial' — once blown, they must be replaced.",
      "Fuse rating (amps) must match the circuit's safe current limit.",
      "Faster than most mechanical breakers for pure short-circuit protection.",
      "Never replace a blown fuse with one of a higher rating.",
    ],
    formula: "Heat generated ∝ I² × R × t",
    safetyNote: "Always use a fuse of the correct rating — an oversized fuse won't protect the wiring in time.",
    animationType: "fuse",
  },
  {
    id: "mcb",
    title: "MCB (Miniature Circuit Breaker)",
    category: "safety",
    icon: "🎚️",
    shortDescription: "A resettable switch that automatically trips during overload or short circuit.",
    explanation:
      "An MCB is an automatic switch that protects a circuit from overcurrent. Unlike a fuse, it doesn't need replacing — it can simply be reset after tripping. It typically uses a bimetallic strip for slow overloads and an electromagnet for instantaneous short-circuit trips.",
    steps: [
      "Normal current flows through the MCB's internal contacts, which stay closed.",
      "During a sustained overload, a bimetallic strip inside heats up and bends.",
      "The bending strip mechanically releases a latch, opening the contacts.",
      "During a sudden short circuit, a built-in electromagnet reacts instantly and trips the contacts.",
      "Once the fault is cleared, the MCB can simply be switched back on — no replacement needed.",
    ],
    realWorldExample:
      "Modern home distribution boards use MCBs instead of rewireable fuses — if you overload a socket by running too many heaters, the MCB trips and you just flip it back on after unplugging something.",
    keyPoints: [
      "Resettable, unlike single-use fuses.",
      "Combines thermal (overload) and magnetic (short-circuit) protection.",
      "Rated in amps (e.g. 16A, 32A) matching the circuit's wiring capacity.",
      "Standard in all modern residential and commercial distribution boards.",
    ],
    formula: null,
    safetyNote: "If an MCB trips repeatedly, do not keep resetting it — call an electrician to find the underlying fault.",
    animationType: "mcb",
  },
  {
    id: "rccb",
    title: "RCCB (Residual Current Circuit Breaker)",
    category: "safety",
    icon: "🧿",
    shortDescription: "A life-saving device that detects current leakage to earth and trips instantly.",
    explanation:
      "An RCCB continuously compares the current flowing into a circuit through the live wire against the current returning through the neutral wire. Under normal, safe conditions, these should be exactly equal. If some current leaks away — for example through a person receiving a shock — the RCCB detects this tiny imbalance and trips within milliseconds, well before serious injury occurs.",
    steps: [
      "Live and neutral wires both pass through a small sensing coil inside the RCCB.",
      "In a healthy circuit, current entering via live exactly equals current returning via neutral.",
      "If current leaks to earth (e.g. through a person's body), an imbalance appears.",
      "The sensing coil detects even a tiny imbalance (as little as 30mA).",
      "The RCCB trips almost instantly, cutting power before a serious shock can occur.",
    ],
    realWorldExample:
      "RCCBs are commonly installed in bathrooms and kitchens, where the presence of water raises shock risk — if a hairdryer develops a fault while you're wet, the RCCB can trip in about 30 milliseconds.",
    keyPoints: [
      "Detects earth leakage, not overload — it complements MCBs, doesn't replace them.",
      "Typical sensitivity for human protection is 30mA.",
      "Trips extremely fast — within one AC cycle.",
      "Should be tested monthly using its built-in test button.",
    ],
    formula: "Trip condition: |I_live − I_neutral| ≥ rated sensitivity",
    safetyNote: "An RCCB significantly reduces shock risk but doesn't replace proper earthing or insulation — use all three together.",
    animationType: "earthing",
  },
  {
    id: "circuit-breaker",
    title: "Circuit Breaker",
    category: "safety",
    icon: "🔲",
    shortDescription: "A general term for a switching device that protects circuits from faults.",
    explanation:
      "A circuit breaker is any automatic electrical switch designed to protect a circuit from damage caused by overcurrent or short circuit. It ranges from small household MCBs to massive high-voltage breakers at substations that can interrupt thousands of amps. All breakers share the same basic job: detect a fault and open the circuit fast.",
    steps: [
      "Current flows through the breaker's closed contacts during normal operation.",
      "A sensing mechanism (thermal, magnetic, or electronic) constantly monitors current.",
      "When current exceeds a safe threshold, the sensing mechanism triggers a trip.",
      "The contacts separate rapidly, often assisted by an arc-quenching mechanism for high-voltage breakers.",
      "The breaker can be manually or automatically reset once the fault is cleared.",
    ],
    realWorldExample:
      "A large industrial substation uses oil or SF6 circuit breakers capable of safely interrupting massive fault currents, while your home panel uses small MCBs doing the same basic job on a much smaller scale.",
    keyPoints: [
      "Ranges from tiny household MCBs to giant substation breakers.",
      "All breakers detect a fault and physically interrupt current flow.",
      "Modern breakers are resettable, unlike single-use fuses.",
      "Breaker ratings must be coordinated with wiring and equipment capacity.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "mcb",
  },
  {
    id: "why-fuse-melts",
    title: "Why a Fuse Melts",
    category: "safety",
    icon: "🔥",
    shortDescription: "The physics behind why a fuse wire breaks during a fault.",
    explanation:
      "A fuse wire melts because of resistive (I²R) heating. When current through the thin fuse element exceeds its rated value, the heat generated per second rises sharply — since heating scales with the square of current. This heat has nowhere to dissipate fast enough, so the wire's temperature climbs past its melting point and it breaks.",
    steps: [
      "The fuse element has a small, fixed resistance and a thin cross-section.",
      "Normal current generates a small, safe amount of heat that dissipates easily.",
      "During overload/short circuit, current rises sharply above the rated value.",
      "Because heat ∝ I², even a modest current increase causes a large jump in heat generated.",
      "The element's temperature exceeds its melting point, and it physically melts, breaking the circuit.",
    ],
    realWorldExample:
      "If you plug too many high-power appliances into one socket circuit protected by a fuse, the cumulative current can exceed the fuse's rating, causing it to melt and cut power before wires overheat.",
    keyPoints: [
      "Heating in a resistor scales with the square of current (I²R).",
      "This is why even small overloads can cause disproportionately fast heating.",
      "The fuse is deliberately the weakest link, protecting more expensive wiring/devices.",
      "Once melted, a fuse must be physically replaced.",
    ],
    formula: "Heat energy = I² × R × t",
    safetyNote: null,
    animationType: "fuse",
  },
  {
    id: "why-mcb-trips",
    title: "Why MCB Trips",
    category: "safety",
    icon: "🎯",
    shortDescription: "The mechanical and magnetic reasons an MCB switches off automatically.",
    explanation:
      "An MCB trips through two distinct mechanisms working together. For a slow, sustained overload, a bimetallic strip heats and bends until it releases a spring-loaded latch. For a sudden short circuit, a solenoid (electromagnet) reacts almost instantly to the current spike, mechanically knocking the contacts open far faster than the thermal element could react.",
    steps: [
      "A sustained overload slowly heats the MCB's internal bimetallic strip.",
      "The strip bends as it heats, eventually releasing a mechanical latch — a 'thermal trip'.",
      "In a sudden short circuit, current spikes instantly to a very high value.",
      "This spike energizes a small electromagnet (solenoid), which physically strikes the trip lever — a 'magnetic trip'.",
      "Either mechanism forces the contacts open, cutting current in milliseconds for short circuits.",
    ],
    realWorldExample:
      "If you run several heavy appliances on the same circuit for a long time, the MCB trips slowly via its thermal path; but if a wire suddenly shorts, the same MCB trips almost instantly via its magnetic path.",
    keyPoints: [
      "Thermal trip: handles slow, sustained overloads.",
      "Magnetic trip: handles sudden short-circuit currents.",
      "The combination gives both accuracy and speed of protection.",
      "Different MCB 'curve types' (B, C, D) tune trip sensitivity for different loads.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "mcb",
  },
  {
    id: "why-electric-shock-happens",
    title: "Why Electric Shock Happens",
    category: "safety",
    icon: "⚡",
    shortDescription: "How current passing through the human body causes injury.",
    explanation:
      "Electric shock occurs when a person's body becomes part of a current path, usually between a live conductor and earth. The human body has resistance, so applying Ohm's Law, sufficient voltage will drive current through tissue, interfering with nerve signals, muscle control, and potentially the heart's rhythm.",
    steps: [
      "A person touches a live conductor while also being in contact with earth (or neutral).",
      "Their body completes a circuit between the live point and earth.",
      "Body resistance (which drops sharply when skin is wet) allows current to flow through tissue.",
      "This current disrupts nerve signals and can cause involuntary muscle contraction.",
      "At higher currents, it can interfere with the heart's electrical rhythm, which is life-threatening.",
    ],
    realWorldExample:
      "Wet skin has far lower resistance than dry skin, which is exactly why touching a faulty switch with wet hands is significantly more dangerous than with dry hands.",
    keyPoints: [
      "Current, not voltage alone, determines shock severity.",
      "Even around 30-50mA through the chest can be dangerous.",
      "Wet skin dramatically lowers body resistance, increasing shock risk.",
      "Earthing and RCCBs are key defenses against fatal shock.",
    ],
    formula: "I_body = V / R_body",
    safetyNote: "If someone is being shocked, never touch them directly — switch off the supply first, or pull them away using a dry, non-conductive object.",
    animationType: "earthing",
  },
  {
    id: "why-earthing-important",
    title: "Why Earthing is Important",
    category: "safety",
    icon: "🛡️",
    shortDescription: "How earthing prevents appliance faults from becoming fatal shocks.",
    explanation:
      "Earthing gives fault current an intentional, low-resistance path back to the ground, instead of through a person who happens to touch a faulty appliance. Without earthing, a live wire touching an appliance's metal body has no safe outlet — the first path to earth it can find might be through a human hand.",
    steps: [
      "An appliance's metal casing is connected to earth via a dedicated earth wire.",
      "If internal insulation fails and a live wire touches the casing, fault current appears.",
      "This current preferentially flows through the very low-resistance earth wire, not through a person.",
      "The resulting current surge trips the circuit's fuse or MCB almost immediately.",
      "The fault is cleared automatically, often before anyone even touches the appliance.",
    ],
    realWorldExample:
      "An earthed metal geyser (water heater) that develops an internal fault will trip its breaker instantly; an unearthed one could leave its metal body dangerously live until someone gets shocked.",
    keyPoints: [
      "Provides a deliberate, safe path for fault current.",
      "Works together with fuses/MCBs to clear faults automatically.",
      "Required by electrical codes for all metal-bodied appliances.",
      "Should be periodically tested for a low-resistance connection to true earth.",
    ],
    formula: null,
    safetyNote: "Never assume an appliance is safe just because it 'seems fine' — a missing or broken earth connection is invisible until a fault occurs.",
    animationType: "earthing",
  },

  // ───────────────────────── POWER SYSTEMS ─────────────────────────
  {
    id: "electricity-generation",
    title: "How Electricity is Generated",
    category: "power",
    icon: "🏭",
    shortDescription: "Converting mechanical energy into electrical energy at a power plant.",
    explanation:
      "Most electricity is generated using the principle of electromagnetic induction: rotating a magnet near a coil of wire (or a coil near a magnet) induces a voltage in the coil. Power plants use different energy sources — burning coal/gas, nuclear reactions, falling water, or wind — purely to spin a turbine, which spins the generator's rotor.",
    steps: [
      "A primary energy source (steam, water, wind) is used to spin a turbine.",
      "The turbine shaft is mechanically coupled to a generator's rotor.",
      "The rotor (a magnet or electromagnet) spins inside stationary coils, the stator.",
      "This changing magnetic field induces an alternating voltage in the stator coils — Faraday's Law.",
      "The generated AC power is then stepped up by transformers for efficient transmission.",
    ],
    realWorldExample:
      "In a thermal power plant, coal is burned to boil water into high-pressure steam, which rushes past turbine blades, spinning them at thousands of RPM to drive the generator.",
    keyPoints: [
      "Nearly all large-scale generation relies on electromagnetic induction.",
      "The 'fuel' (coal, water, wind, nuclear) only provides the spinning force.",
      "Renewable sources (solar PV) are a notable exception — they generate DC directly via the photovoltaic effect.",
      "Generated voltage is stepped up before transmission to reduce losses.",
    ],
    formula: "EMF = −N × (dΦ/dt)  (Faraday's Law)",
    safetyNote: null,
    animationType: "generation-chain",
  },
  {
    id: "power-plant",
    title: "How a Power Plant Works",
    category: "power",
    icon: "🏭",
    shortDescription: "The end-to-end process of turning raw fuel into grid electricity.",
    explanation:
      "A thermal power plant converts the chemical energy in fuel into electrical energy through a chain of energy conversions: chemical → heat → mechanical → electrical. Water is boiled into high-pressure steam, which spins a turbine connected to a generator, producing electricity that is then stepped up for transmission.",
    steps: [
      "Fuel (coal, gas, or nuclear fission) heats water in a boiler to produce high-pressure steam.",
      "Steam is directed through nozzles onto turbine blades, spinning the turbine shaft at high speed.",
      "The spinning shaft rotates the generator's rotor inside the stator windings.",
      "Electromagnetic induction generates alternating voltage in the stator windings.",
      "Used steam is condensed back to water and recycled to the boiler, while power flows to a step-up transformer.",
    ],
    realWorldExample:
      "A typical large coal power plant might generate 500-1000 MW — enough to power hundreds of thousands of homes — by continuously converting coal's chemical energy into electricity through this chain.",
    keyPoints: [
      "Energy chain: chemical/nuclear → heat → mechanical → electrical.",
      "Turbines are the critical link between heat energy and rotational motion.",
      "Efficiency losses occur at every stage of conversion.",
      "Hydro and wind plants skip the boiler entirely, using moving water/air directly.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "generation-chain",
  },
  {
    id: "electricity-reaches-home",
    title: "How Electricity Reaches Our Home",
    category: "power",
    icon: "🏠",
    shortDescription: "The journey of electricity from the power plant to your wall socket.",
    explanation:
      "Electricity travels a long journey before reaching your home: generated at a power plant, stepped up to very high voltage for efficient long-distance transmission, carried across the country on transmission towers, stepped down at substations, and finally distributed at a safe low voltage to your house through distribution lines.",
    steps: [
      "A power plant generates AC electricity, typically at 11-25kV.",
      "A step-up transformer raises this to very high voltage (110kV-765kV) for transmission.",
      "High-voltage transmission lines carry power over long distances with minimal loss.",
      "A substation near your city steps the voltage back down (e.g. to 11kV or 33kV).",
      "A local distribution transformer steps it down further to 230V/400V for household use, delivered via service wires to your meter.",
    ],
    realWorldExample:
      "Electricity generated at a dam hundreds of kilometers away might pass through 3-4 different voltage levels — high transmission voltage, then medium distribution voltage, then finally your home's 230V — before it reaches your socket.",
    keyPoints: [
      "Voltage is stepped up for transmission, then down for safe use.",
      "High transmission voltage minimizes I²R losses over long distances.",
      "The path involves generation → transmission → substations → distribution → home.",
      "Each stage uses transformers to change voltage levels efficiently.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "generation-chain",
  },
  {
    id: "transformer",
    title: "Transformer",
    category: "power",
    icon: "🔁",
    shortDescription: "A device that changes AC voltage level using electromagnetic induction.",
    explanation:
      "A transformer transfers electrical energy between two circuits through electromagnetic induction, without any moving parts. It has a primary coil and a secondary coil wound around a shared iron core. Alternating current in the primary creates a changing magnetic field, which induces a voltage in the secondary — the voltage ratio depends on the ratio of coil turns.",
    steps: [
      "AC current flows through the primary coil, creating a constantly changing magnetic field.",
      "The iron core efficiently channels this magnetic field to the secondary coil.",
      "The changing field induces an alternating voltage in the secondary coil.",
      "The induced voltage depends on the turns ratio between primary and secondary coils.",
      "The secondary delivers this new voltage level to the connected circuit.",
    ],
    realWorldExample:
      "A laptop charger contains a small transformer (or its switching equivalent) that converts 230V mains down to a much lower voltage the laptop's battery can safely use.",
    keyPoints: [
      "Works only with AC — needs a continuously changing magnetic field.",
      "Voltage ratio equals the turns ratio: V1/V2 = N1/N2.",
      "Power in ≈ Power out for an ideal transformer (P = VI stays roughly constant).",
      "Real transformers have small losses due to resistance and core heating.",
    ],
    formula: "V1 / V2 = N1 / N2",
    safetyNote: null,
    animationType: "transformer",
  },
  {
    id: "step-up-transformer",
    title: "Step-Up Transformer",
    category: "power",
    icon: "⬆️",
    shortDescription: "A transformer that increases voltage while reducing current.",
    explanation:
      "A step-up transformer has more turns in its secondary coil than its primary, which raises the output voltage while proportionally lowering the current, since power in equals power out. Step-up transformers are used right after generation, to prepare electricity for efficient long-distance transmission.",
    steps: [
      "AC power leaves the generator at a moderate voltage (e.g. 11-25kV).",
      "It enters the step-up transformer's primary coil, which has fewer turns.",
      "The secondary coil, with many more turns, has a proportionally higher induced voltage.",
      "Since P = VI stays roughly constant, current drops as voltage rises.",
      "The much higher voltage, lower current power is sent onto transmission lines.",
    ],
    realWorldExample:
      "A generating station might step up voltage from 11kV to 400kV, reducing current roughly 36-fold for the same power, which drastically cuts transmission losses over hundreds of kilometers.",
    keyPoints: [
      "Secondary turns > primary turns.",
      "Voltage increases; current decreases proportionally.",
      "Used right after generation, before long-distance transmission.",
      "Reduces I²R losses over transmission lines by lowering current.",
    ],
    formula: "N2 > N1  →  V2 > V1, I2 < I1",
    safetyNote: null,
    animationType: "transformer",
  },
  {
    id: "step-down-transformer",
    title: "Step-Down Transformer",
    category: "power",
    icon: "⬇️",
    shortDescription: "A transformer that reduces voltage to a safer, usable level.",
    explanation:
      "A step-down transformer has fewer turns in its secondary coil than its primary, lowering output voltage while raising current proportionally. These are used at substations and local distribution transformers to bring high transmission voltages down to levels safe for homes and businesses.",
    steps: [
      "High-voltage AC from transmission lines enters the primary coil.",
      "The primary has more turns than the secondary coil.",
      "The secondary coil induces a proportionally lower voltage.",
      "Current increases correspondingly, since P = VI is roughly conserved.",
      "The lower, safer voltage is sent onward to distribution lines or directly to consumers.",
    ],
    realWorldExample:
      "The green box-like transformer often seen on a utility pole in a neighborhood is a step-down transformer, converting distribution voltage (e.g. 11kV) down to the 230V/400V used in homes.",
    keyPoints: [
      "Secondary turns < primary turns.",
      "Voltage decreases; current increases proportionally.",
      "Used at substations and neighborhood distribution transformers.",
      "The final step-down brings power to a safe household voltage.",
    ],
    formula: "N2 < N1  →  V2 < V1, I2 > I1",
    safetyNote: null,
    animationType: "transformer",
  },
  {
    id: "transmission-lines",
    title: "Transmission Lines",
    category: "power",
    icon: "🗼",
    shortDescription: "High-voltage overhead lines that carry power over long distances.",
    explanation:
      "Transmission lines carry electricity at very high voltages (often 110kV to 765kV) across long distances from power plants to substations near cities. High voltage is used specifically to keep current low, since transmission losses depend on current squared (I²R) — this makes long-distance transport far more efficient.",
    steps: [
      "Step-up transformers raise voltage to hundreds of kilovolts at the plant.",
      "Bare conductors, suspended on tall towers, carry this high-voltage AC over long distances.",
      "The high voltage keeps current — and therefore I²R losses — relatively low for the power delivered.",
      "Lines terminate at a substation, where voltage is stepped back down.",
      "Multiple parallel lines and interconnected routes improve grid reliability.",
    ],
    realWorldExample:
      "A 400kV transmission line can efficiently move enormous amounts of power hundreds of kilometers from a remote hydro dam to a city, something that would be wildly inefficient at low voltage.",
    keyPoints: [
      "Very high voltage minimizes current for a given power level.",
      "Losses scale with I² × R, so lowering current has an outsized effect.",
      "Towers keep bare conductors safely elevated and insulated from the ground.",
      "Transmission networks are often interconnected in a mesh for reliability.",
    ],
    formula: "P_loss = I² × R",
    safetyNote: "Never fly kites or drones near high-voltage transmission lines — electricity can arc through the air without direct contact.",
    animationType: "generation-chain",
  },
  {
    id: "distribution-system",
    title: "Distribution System",
    category: "power",
    icon: "🕸️",
    shortDescription: "The network that delivers electricity from substations to individual consumers.",
    explanation:
      "The distribution system is the final stage of the power delivery chain, taking medium-voltage power from substations and delivering it to homes, shops, and factories through local distribution lines and transformers. Unlike transmission, it operates at lower voltages suited to short distances within a city or town.",
    steps: [
      "A substation feeds medium-voltage (e.g. 11kV/33kV) power into local distribution feeders.",
      "These feeders run along streets, either overhead or underground.",
      "Local distribution transformers step the voltage down further to 230V/400V.",
      "Service lines carry this final voltage from the transformer to individual buildings.",
      "An energy meter at each building measures consumption for billing.",
    ],
    realWorldExample:
      "The utility pole outside a neighborhood, with wires branching off to individual houses, is part of the distribution system — the last mile between the grid and your meter.",
    keyPoints: [
      "Bridges the gap between substations and individual consumers.",
      "Operates at lower voltages than transmission, suited to short distances.",
      "Includes local transformers, feeders, and service connections.",
      "Distribution faults (like fallen lines) are more localized than transmission faults.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "generation-chain",
  },
  {
    id: "electrical-grid",
    title: "Electrical Grid",
    category: "power",
    icon: "🔗",
    shortDescription: "The interconnected network linking generation, transmission and distribution.",
    explanation:
      "The electrical grid is the vast interconnected network of power plants, transmission lines, substations, and distribution systems that generates and delivers electricity across a region or country. Grids allow power to be shared and balanced across many generating sources and millions of consumers in real time.",
    steps: [
      "Multiple power plants feed electricity into a shared transmission network.",
      "Transmission lines interconnect regions, allowing power to flow where it's needed.",
      "Grid operators continuously balance total generation against total demand.",
      "Substations distribute power outward to local distribution networks.",
      "Consumers draw power from the grid, which must be replenished by generation in real time.",
    ],
    realWorldExample:
      "If a power plant unexpectedly shuts down, the interconnected grid can often draw more power from other plants elsewhere, preventing a total blackout in that region.",
    keyPoints: [
      "Grids interconnect many generators and consumers for reliability and efficiency.",
      "Generation and demand must be balanced continuously in real time.",
      "Grid frequency (50/60Hz) is a key indicator of this balance.",
      "Large-scale imbalances can cause cascading blackouts.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "generation-chain",
  },
  {
    id: "substation",
    title: "Substation",
    category: "power",
    icon: "🏢",
    shortDescription: "A facility that transforms and switches voltage between grid stages.",
    explanation:
      "A substation is a facility where transmission-level voltage is transformed down to distribution-level voltage (or vice versa), and where switching, protection, and monitoring equipment control the flow of power. Substations act as junction points that keep the grid stable and protected from faults.",
    steps: [
      "High-voltage transmission lines feed into the substation's incoming bus.",
      "Large power transformers step the voltage down to a distribution-friendly level.",
      "Circuit breakers and protective relays monitor for faults and can isolate sections instantly.",
      "Stepped-down power exits toward local distribution feeders.",
      "Control systems continuously monitor voltage, current, and equipment health.",
    ],
    realWorldExample:
      "A city might be served by several substations, each stepping down power for a different district — if one substation is taken offline for maintenance, others can often be reconfigured to maintain supply.",
    keyPoints: [
      "Key function: transform voltage between grid levels.",
      "Also houses protection equipment (breakers, relays) for fault isolation.",
      "Acts as a critical node connecting transmission and distribution.",
      "Substations are heavily fenced and marked due to high-voltage hazards.",
    ],
    formula: null,
    safetyNote: "Substations carry lethal voltages — never enter one or climb its fencing.",
    animationType: "generation-chain",
  },
  {
    id: "power-factor",
    title: "Power Factor",
    category: "power",
    icon: "📊",
    shortDescription: "A measure of how effectively electrical power is being used.",
    explanation:
      "Power factor is the ratio of real (useful) power to apparent (total) power drawn from the supply, ranging from 0 to 1. Many industrial loads (like motors) draw reactive power in addition to real power, causing the current to be out of phase with voltage. A low power factor means the supply system carries more current than necessary for the useful work being done.",
    steps: [
      "A load like an induction motor draws both real power (doing useful work) and reactive power (sustaining magnetic fields).",
      "This causes current to lag behind voltage in phase, rather than being perfectly in step.",
      "Apparent power (V×I) becomes larger than the real power actually consumed.",
      "The ratio of real power to apparent power gives the power factor.",
      "Utilities often penalize industries with low power factor, since it wastes transmission capacity.",
    ],
    realWorldExample:
      "A factory full of induction motors might have a poor power factor of 0.7, so it installs capacitor banks to 'correct' the phase lag, bringing power factor closer to 1 and reducing its electricity costs.",
    keyPoints: [
      "Power factor = Real Power / Apparent Power = cos(φ).",
      "Ranges from 0 (all reactive) to 1 (perfectly real/resistive load).",
      "Low power factor increases current for the same useful power, wasting capacity.",
      "Capacitor banks are commonly used to improve (correct) power factor.",
    ],
    formula: "PF = cos(φ) = P (kW) / S (kVA)",
    safetyNote: null,
    animationType: "wave",
  },
  {
    id: "three-phase-electricity",
    title: "Three Phase Electricity",
    category: "power",
    icon: "🔺",
    shortDescription: "A power system using three AC voltages offset by 120 degrees.",
    explanation:
      "Three-phase electricity uses three separate AC voltage waveforms, each offset from the others by 120 electrical degrees. This arrangement delivers a much smoother, near-constant flow of power compared to single-phase, making it ideal for running large industrial motors and for efficient bulk power transmission.",
    steps: [
      "A three-phase generator has three sets of windings spaced 120° apart around the rotor.",
      "As the rotor spins, each winding produces an AC voltage offset by 120° from the others.",
      "The three phases combine to deliver power that never drops to zero, unlike single-phase.",
      "Large motors and industrial equipment use all three phases for smooth, efficient torque.",
      "Three-phase is also the standard for bulk transmission, since it uses conductors more efficiently.",
    ],
    realWorldExample:
      "Large industrial motors in factories run on three-phase power because it produces steady, continuous torque, unlike single-phase motors, which pulse and typically need extra starting mechanisms.",
    keyPoints: [
      "Three voltage waveforms, each 120° apart.",
      "Delivers smoother, more continuous power than single-phase.",
      "Standard for industrial equipment and bulk power transmission.",
      "Can be wired in 'star' (Y) or 'delta' (Δ) configurations.",
    ],
    formula: "Phase difference = 120°",
    safetyNote: null,
    animationType: "wave",
  },
  {
    id: "single-phase-electricity",
    title: "Single Phase Electricity",
    category: "power",
    icon: "➰",
    shortDescription: "A power system using a single alternating voltage waveform.",
    explanation:
      "Single-phase electricity uses just one AC voltage waveform between a live and neutral wire. It's the standard supply for most homes and small offices, sufficient for lighting, small appliances, and single-phase motors, though its power output pulses (drops to zero) twice every cycle.",
    steps: [
      "A single winding in the generator produces one AC voltage waveform.",
      "This single phase is delivered via a live wire, returning through a neutral.",
      "Instantaneous power delivered rises and falls, touching zero twice per cycle.",
      "Household appliances are designed to work fine with this pulsing power delivery.",
      "For heavier equipment needing smooth torque, three-phase is used instead.",
    ],
    realWorldExample:
      "Homes are typically supplied with single-phase 230V power, sufficient for lights, fans, and kitchen appliances, while a factory next door might need a three-phase connection for its heavy machinery.",
    keyPoints: [
      "Uses one AC waveform between live and neutral.",
      "Standard for residential and small commercial supply.",
      "Instantaneous power pulses to zero twice per cycle.",
      "Adequate for most household needs but not ideal for large motors.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "wave",
  },
  {
    id: "why-high-voltage-transmission",
    title: "Why High Voltage is Used for Transmission",
    category: "power",
    icon: "⚡",
    shortDescription: "The physics reason behind stepping up voltage before long-distance transport.",
    explanation:
      "Power lines have resistance, and any current flowing through them wastes energy as heat, proportional to the square of the current (I²R). By stepping voltage up (and current down) before transmission, the same amount of power can be delivered with drastically reduced losses, since power equals voltage times current.",
    steps: [
      "Power to be delivered is fixed by demand: P = V × I.",
      "To deliver a given power P, you can use high voltage with low current, or low voltage with high current.",
      "Transmission line losses depend on I² × R, not on voltage directly.",
      "Raising voltage (and thus lowering current) for the same power sharply cuts these I²R losses.",
      "At the destination, step-down transformers safely reduce voltage before it reaches consumers.",
    ],
    realWorldExample:
      "Transmitting the same amount of power at 400kV instead of 11kV can reduce current by roughly 36 times, cutting I²R losses by over 1000 times for the same conductors.",
    keyPoints: [
      "Losses scale with the square of current (I²R), not voltage.",
      "High voltage transmission means low current for the same power.",
      "This dramatically reduces energy wasted as heat in long conductors.",
      "Step-down transformers make the high voltage safe again before consumer use.",
    ],
    formula: "P_loss = I² × R,  and P = V × I  →  higher V means lower I for same P",
    safetyNote: null,
    animationType: "generation-chain",
  },

  // ───────────────────────── MACHINES ─────────────────────────
  {
    id: "electric-motor",
    title: "Electric Motor",
    category: "machines",
    icon: "🔄",
    shortDescription: "A device that converts electrical energy into mechanical rotation.",
    explanation:
      "An electric motor converts electrical energy into mechanical motion using the interaction between magnetic fields and current-carrying conductors. When current flows through a coil placed in a magnetic field, it experiences a force (per the motor principle), causing the coil, mounted on a rotor, to spin.",
    steps: [
      "Current is supplied to a coil (the rotor/armature) placed within a magnetic field.",
      "The current-carrying coil experiences a force due to the surrounding magnetic field.",
      "This force creates a torque that begins to rotate the coil/rotor.",
      "A commutator or electronic switching keeps reversing current at the right moment to sustain rotation.",
      "The continuous rotation of the shaft delivers mechanical output — used to spin fans, wheels, pumps, and more.",
    ],
    realWorldExample:
      "The motor inside an electric fan converts electrical current into the spinning motion of the blades, using exactly this force-on-a-current-carrying-conductor principle.",
    keyPoints: [
      "Converts electrical energy into mechanical (rotational) energy.",
      "Relies on the force experienced by a current-carrying conductor in a magnetic field.",
      "Types include DC motors, induction motors, and synchronous motors.",
      "Essential in fans, pumps, EVs, elevators, and countless industrial machines.",
    ],
    formula: "F = B × I × L  (Force on a current-carrying conductor)",
    safetyNote: null,
    animationType: "motor",
  },
  {
    id: "generator",
    title: "Generator",
    category: "machines",
    icon: "🌀",
    shortDescription: "A machine that converts mechanical energy into electrical energy.",
    explanation:
      "A generator works on the reverse principle of a motor: instead of current producing motion, motion produces current. When a coil (or magnet) is mechanically rotated within a magnetic field, the changing magnetic flux through the coil induces a voltage, per Faraday's Law of electromagnetic induction.",
    steps: [
      "An external mechanical source (turbine, engine) spins the generator's rotor.",
      "The rotor's magnetic field sweeps past stationary coils in the stator.",
      "This creates a continuously changing magnetic flux through the stator coils.",
      "Faraday's Law states that this changing flux induces an alternating EMF (voltage) in the coils.",
      "The induced voltage drives current through any connected external circuit.",
    ],
    realWorldExample:
      "A backup diesel generator burns fuel to spin an engine, which turns the generator's rotor, producing the electricity that powers your home during an outage.",
    keyPoints: [
      "Converts mechanical energy into electrical energy — the reverse of a motor.",
      "Based on Faraday's Law of electromagnetic induction.",
      "Most grid electricity is produced by large rotating generators.",
      "Small portable generators use the same principle at a much smaller scale.",
    ],
    formula: "EMF = −N × (dΦ/dt)",
    safetyNote: null,
    animationType: "induction",
  },
  {
    id: "induction-motor",
    title: "Induction Motor",
    category: "machines",
    icon: "🌪️",
    shortDescription: "The most common AC motor, needing no electrical connection to its rotor.",
    explanation:
      "An induction motor's stator windings, fed with AC, create a rotating magnetic field. This rotating field induces currents in the rotor (via electromagnetic induction, without any direct wiring to it), and those induced currents create their own magnetic field, which interacts with the stator's field to produce torque and rotation.",
    steps: [
      "Three-phase (or single-phase with a starting mechanism) AC flows into the stator windings.",
      "The phase-shifted currents create a magnetic field that rotates around the stator.",
      "This rotating field sweeps across the rotor's conductive bars, inducing currents in them.",
      "These induced rotor currents create their own magnetic field.",
      "Interaction between the stator's and rotor's fields produces torque, spinning the rotor to 'chase' the rotating field.",
    ],
    realWorldExample:
      "Most industrial pumps, fans, and compressors use induction motors because they are rugged, simple (no brushes or slip rings), and require very little maintenance.",
    keyPoints: [
      "Rotor receives no direct electrical connection — current is induced.",
      "Rotor speed is always slightly less than the stator's rotating field speed ('slip').",
      "Extremely common due to simplicity, reliability, and low cost.",
      "Comes in single-phase (small appliances) and three-phase (industrial) varieties.",
    ],
    formula: "Slip = (Ns − Nr) / Ns",
    safetyNote: null,
    animationType: "motor",
  },
  {
    id: "synchronous-motor",
    title: "Synchronous Motor",
    category: "machines",
    icon: "🎯",
    shortDescription: "An AC motor whose rotor spins in exact step with the supply frequency.",
    explanation:
      "Unlike an induction motor, a synchronous motor's rotor locks into perfect step with the rotating magnetic field of the stator, spinning at a speed determined exactly by the supply frequency. The rotor typically has its own DC-excited magnetic field (or permanent magnets), allowing it to 'lock on' to the rotating field rather than lagging behind it.",
    steps: [
      "AC in the stator windings creates a magnetic field that rotates at a fixed synchronous speed.",
      "The rotor is separately magnetized, either via a DC field winding or permanent magnets.",
      "Once brought near synchronous speed, the rotor's magnetic poles lock onto the rotating stator field.",
      "The rotor then spins in perfect synchronism with the stator field, at a constant speed.",
      "This locked speed stays constant regardless of moderate load changes, as long as the motor isn't overloaded.",
    ],
    realWorldExample:
      "Precision industrial equipment and some large compressors use synchronous motors because their speed stays exactly constant, tied directly to grid frequency, regardless of load variations.",
    keyPoints: [
      "Rotor speed exactly equals the rotating field's synchronous speed — no slip.",
      "Requires a separate magnetizing source for the rotor (unlike induction motors).",
      "Provides very precise, constant-speed operation.",
      "Often needs auxiliary methods to start, since it has no inherent starting torque at standstill.",
    ],
    formula: "Ns = (120 × f) / P  (P = number of poles)",
    safetyNote: null,
    animationType: "motor",
  },
  {
    id: "dc-motor",
    title: "DC Motor",
    category: "machines",
    icon: "🔋",
    shortDescription: "A motor that runs directly on direct current using a commutator.",
    explanation:
      "A DC motor uses direct current fed to its rotor (armature) through brushes and a commutator. As the armature spins, the commutator repeatedly reverses the current direction in the coil at just the right moment, keeping the torque acting in a consistent rotational direction.",
    steps: [
      "DC current is supplied to the armature coil via carbon brushes riding on a commutator.",
      "The current-carrying coil, placed in a magnetic field, experiences a torque and begins to rotate.",
      "As the coil approaches alignment with the field, the commutator segments switch contact with the brushes.",
      "This switch reverses current direction in the coil at exactly the right instant.",
      "The reversed current keeps torque acting in the same rotational direction, sustaining continuous spin.",
    ],
    realWorldExample:
      "Small toy cars, electric drills, and many battery-powered tools use DC motors because they run directly and simply from a battery's direct current.",
    keyPoints: [
      "Uses a commutator and brushes to reverse current at the right moment.",
      "Speed can be controlled simply by varying applied DC voltage.",
      "Brushes wear over time and eventually need replacement or maintenance.",
      "Brushless DC (BLDC) motors use electronic switching instead of mechanical brushes.",
    ],
    formula: "T = k × Φ × Ia  (Torque ∝ flux × armature current)",
    safetyNote: null,
    animationType: "motor",
  },
  {
    id: "alternator",
    title: "Alternator",
    category: "machines",
    icon: "🚗",
    shortDescription: "A generator specifically designed to produce alternating current.",
    explanation:
      "An alternator is a type of generator built specifically to produce AC output, commonly used in vehicles and power plants. A rotating magnetic field (the rotor) sweeps past stationary coils (the stator), inducing an alternating voltage — the AC output can then be rectified to DC if needed, such as for charging a car battery.",
    steps: [
      "A belt (in cars) or turbine (in power plants) spins the alternator's rotor.",
      "The rotor's magnetic field rotates past the stationary stator windings.",
      "This changing flux induces an alternating voltage in the stator coils.",
      "In vehicles, built-in diodes rectify this AC output into DC to charge the battery.",
      "In power plants, the AC output goes straight to step-up transformers for the grid.",
    ],
    realWorldExample:
      "Your car's alternator, spun by the engine via a belt, continuously recharges the battery and powers the electrical system while the engine runs.",
    keyPoints: [
      "A generator specifically built to output alternating current.",
      "Vehicle alternators include diodes to rectify AC to DC for battery charging.",
      "Power plant alternators produce the AC that ultimately reaches your home.",
      "Output frequency is directly tied to rotor speed and number of poles.",
    ],
    formula: "f = (P × N) / 120",
    safetyNote: null,
    animationType: "induction",
  },
  {
    id: "transformer-losses",
    title: "Transformer Losses",
    category: "machines",
    icon: "📉",
    shortDescription: "The small energy losses that occur inside a real transformer.",
    explanation:
      "No transformer is perfectly efficient. Real transformers lose a small amount of energy as heat, mainly through two mechanisms: copper losses (I²R heating in the winding resistance) and core losses (hysteresis and eddy currents in the iron core). Engineers design transformers to minimize both.",
    steps: [
      "Current flowing through winding resistance generates heat — this is 'copper loss', proportional to I².",
      "The alternating magnetic field constantly re-magnetizes the core, dissipating energy as 'hysteresis loss'.",
      "The changing field also induces small circulating currents within the core itself — 'eddy current loss'.",
      "Laminated (thin, insulated) core sheets are used specifically to reduce eddy current losses.",
      "The sum of all these losses reduces overall efficiency, though modern transformers still reach 95-99% efficiency.",
    ],
    realWorldExample:
      "A distribution transformer humming quietly on a street corner is experiencing small core losses continuously (even with no load), which is why it always feels slightly warm.",
    keyPoints: [
      "Copper loss: I²R heating in the windings, varies with load.",
      "Core loss: hysteresis + eddy currents, present even with no load.",
      "Laminated cores significantly reduce eddy current losses.",
      "Well-designed transformers can exceed 98% efficiency.",
    ],
    formula: "Copper loss = I² × R;  Total loss = Copper loss + Core loss",
    safetyNote: null,
    animationType: "transformer",
  },
  {
    id: "motor-starting",
    title: "Motor Starting",
    category: "machines",
    icon: "🚦",
    shortDescription: "Techniques used to safely bring a large motor up to speed.",
    explanation:
      "Large motors draw a very high inrush current when started directly, often 5-8 times their normal running current, which can strain the electrical supply and cause voltage dips. Starting methods like star-delta starters, autotransformer starters, or soft starters are used to limit this inrush current during startup.",
    steps: [
      "At standstill, a motor's rotor has very low impedance, similar to a short circuit.",
      "Applying full voltage directly causes a large inrush current to flow.",
      "A starting method (e.g. star-delta) initially applies reduced voltage to the motor windings.",
      "As the motor gains speed and its back-EMF builds up, current naturally decreases.",
      "The starter then switches the motor to full voltage for normal running operation.",
    ],
    realWorldExample:
      "Large industrial motors, like those driving big water pumps, often use star-delta starters so their initial current surge doesn't dim lights or trip protection elsewhere on the same supply.",
    keyPoints: [
      "Direct starting causes high inrush current (5-8x rated current).",
      "Star-delta starters reduce starting voltage to about 58% of line voltage initially.",
      "Soft starters use electronics to gradually ramp up voltage.",
      "Proper starting method choice depends on motor size and supply capacity.",
    ],
    formula: "I_start ≈ 5–8 × I_rated (for direct-on-line starting)",
    safetyNote: null,
    animationType: "motor",
  },
  {
    id: "electromagnetic-induction",
    title: "Electromagnetic Induction",
    category: "machines",
    icon: "🧲",
    shortDescription: "The phenomenon where a changing magnetic field induces a voltage.",
    explanation:
      "Electromagnetic induction is the process by which a changing magnetic field induces an electromotive force (voltage) in a nearby conductor. Discovered by Michael Faraday, this principle underlies the operation of generators, transformers, and countless other electrical devices.",
    steps: [
      "A conductor (like a coil of wire) is placed near a magnetic field.",
      "The magnetic field passing through the coil (flux) is made to change — by moving a magnet, or by using AC.",
      "This changing flux induces an electromotive force (EMF) in the coil, per Faraday's Law.",
      "If the coil is part of a closed circuit, this EMF drives an induced current.",
      "The induced current itself creates a magnetic field that opposes the original change — Lenz's Law.",
    ],
    realWorldExample:
      "Wireless phone chargers use electromagnetic induction — a changing magnetic field from the charging pad's coil induces a current in a matching coil inside the phone.",
    keyPoints: [
      "Requires relative motion or a changing magnetic field to induce voltage.",
      "Foundation of generators, transformers, and induction motors.",
      "Governed by Faraday's Law (magnitude) and Lenz's Law (direction).",
      "A static magnetic field induces no voltage — change is essential.",
    ],
    formula: "EMF = −N × (dΦ/dt)",
    safetyNote: null,
    animationType: "induction",
  },
  {
    id: "faradays-law",
    title: "Faraday's Law",
    category: "machines",
    icon: "📏",
    shortDescription: "The law quantifying how much voltage is induced by a changing magnetic field.",
    explanation:
      "Faraday's Law of electromagnetic induction states that the induced EMF in a coil is directly proportional to the rate of change of magnetic flux through it, and to the number of turns in the coil. This single law underlies the design of every generator and transformer in existence.",
    steps: [
      "Magnetic flux (Φ) through a coil is defined by the magnetic field strength and coil area.",
      "If this flux changes over time — due to motion or an alternating field — an EMF is induced.",
      "The faster the flux changes, the larger the induced EMF.",
      "More turns in the coil multiply the total induced EMF proportionally.",
      "Engineers use this law directly to calculate voltage output of generators and transformers.",
    ],
    realWorldExample:
      "A hand-crank flashlight generates light by having you spin a small magnet near a coil — spinning it faster (changing flux more quickly) makes the bulb noticeably brighter.",
    keyPoints: [
      "EMF is proportional to the rate of change of flux, not the flux itself.",
      "More coil turns means more induced EMF for the same flux change.",
      "A stationary magnet near a stationary coil induces zero voltage.",
      "Forms the mathematical basis for generator and transformer design.",
    ],
    formula: "EMF = −N × (dΦ/dt)",
    safetyNote: null,
    animationType: "induction",
  },
  {
    id: "lenzs-law",
    title: "Lenz's Law",
    category: "machines",
    icon: "↩️",
    shortDescription: "The law that determines the direction of an induced current.",
    explanation:
      "Lenz's Law states that an induced current always flows in a direction that opposes the change in magnetic flux that created it. This is essentially a statement of energy conservation — nature resists the change, requiring external work to keep inducing current, which is where the input mechanical energy of a generator actually goes.",
    steps: [
      "A change in magnetic flux through a coil begins to induce a current, as per Faraday's Law.",
      "This induced current itself generates its own magnetic field.",
      "Lenz's Law states this induced field always opposes the original change in flux.",
      "As a result, the coil 'resists' the motion or change that's inducing the current.",
      "This is why turning a generator's rotor requires mechanical effort — you're working against this opposing effect.",
    ],
    realWorldExample:
      "Pedaling a bicycle dynamo (small generator) to power a bike light feels noticeably harder when the light is on than when it's off — that extra resistance is Lenz's Law in action.",
    keyPoints: [
      "The induced current opposes the change that caused it, not the field itself.",
      "It is a direct consequence of the law of conservation of energy.",
      "Explains why generators require mechanical input energy to keep spinning.",
      "Used to determine the direction of induced current in circuit analysis.",
    ],
    formula: "EMF = −N × (dΦ/dt)  (the minus sign encodes Lenz's Law)",
    safetyNote: null,
    animationType: "induction",
  },

  // ───────────────────────── ELECTRONICS ─────────────────────────
  {
    id: "diode",
    title: "Diode",
    category: "electronics",
    icon: "▶️",
    shortDescription: "A semiconductor device that allows current to flow in only one direction.",
    explanation:
      "A diode is a semiconductor component formed by joining P-type and N-type materials, creating a P-N junction. It allows current to flow easily in one direction (forward bias) while blocking it almost entirely in the other direction (reverse bias), making it useful for rectification and protection.",
    steps: [
      "A diode is formed by joining P-type (positive charge carriers) and N-type (negative charge carriers) semiconductor material.",
      "In forward bias, the applied voltage pushes carriers together across the junction, allowing current to flow.",
      "In reverse bias, the applied voltage pulls carriers away from the junction, widening a depletion region and blocking current.",
      "A small forward voltage (~0.7V for silicon) is needed before significant current begins to flow.",
      "Beyond a certain reverse voltage (breakdown voltage), most standard diodes can be damaged.",
    ],
    realWorldExample:
      "Diodes are used in phone chargers to convert incoming AC into pulsing DC, ensuring current only ever flows toward the device, never back toward the supply.",
    keyPoints: [
      "Conducts easily in forward bias; blocks current in reverse bias.",
      "Silicon diodes need about 0.7V forward voltage to conduct.",
      "Widely used for rectification, protection, and signal processing.",
      "Symbol: an arrow (anode) pointing toward a bar (cathode) showing allowed current direction.",
    ],
    formula: "I = I0 × (e^(V/VT) − 1)  (diode equation, simplified)",
    safetyNote: null,
    animationType: "diode",
  },
  {
    id: "led",
    title: "LED (Light Emitting Diode)",
    category: "electronics",
    icon: "💡",
    shortDescription: "A diode that emits light when current flows through it in forward bias.",
    explanation:
      "An LED is a special diode made from materials that emit photons (light) when electrons and holes recombine at the P-N junction under forward bias. Different semiconductor materials produce different colors, and LEDs are far more energy-efficient than traditional incandescent bulbs.",
    steps: [
      "Forward voltage is applied across the LED's P-N junction, exceeding its threshold voltage.",
      "Electrons from the N-side and holes from the P-side are pushed toward the junction.",
      "At the junction, electrons and holes recombine, releasing energy.",
      "This energy is released as a photon of light, rather than mostly as heat.",
      "The color of light depends on the semiconductor material's specific energy gap.",
    ],
    realWorldExample:
      "LED bulbs have largely replaced incandescent bulbs in homes because they convert far more electrical energy into light rather than wasted heat, cutting electricity bills significantly.",
    keyPoints: [
      "Emits light through electron-hole recombination, not heating a filament.",
      "Much more energy-efficient than incandescent bulbs.",
      "Requires a current-limiting resistor in simple circuits to avoid damage.",
      "Different materials (e.g. GaAs, GaN) produce different light colors.",
    ],
    formula: "R_limit = (V_supply − V_LED) / I_LED",
    safetyNote: null,
    animationType: "diode",
  },
  {
    id: "zener-diode",
    title: "Zener Diode",
    category: "electronics",
    icon: "🔻",
    shortDescription: "A diode specially designed to operate safely in reverse breakdown.",
    explanation:
      "Unlike a regular diode, a Zener diode is designed to operate safely in reverse bias once a specific 'Zener voltage' is reached. Beyond this point, it maintains a nearly constant voltage across itself even as current varies, making it ideal for voltage regulation and reference circuits.",
    steps: [
      "In forward bias, a Zener diode behaves like a normal diode.",
      "In reverse bias, as voltage increases, very little current flows initially.",
      "Once reverse voltage reaches the diode's rated Zener voltage, breakdown occurs.",
      "Unlike a regular diode, this breakdown is controlled and non-destructive by design.",
      "The voltage across the Zener stays nearly constant across a wide range of reverse current.",
    ],
    realWorldExample:
      "Simple voltage regulator circuits use a Zener diode with a series resistor to hold a steady reference voltage, even if the input voltage fluctuates somewhat.",
    keyPoints: [
      "Operates safely in controlled reverse breakdown.",
      "Maintains a near-constant voltage across a range of currents.",
      "Commonly used for voltage regulation and reference circuits.",
      "Available in a wide range of standard Zener voltage ratings.",
    ],
    formula: "V_out ≈ V_Zener (constant, regardless of moderate current changes)",
    safetyNote: null,
    animationType: "diode",
  },
  {
    id: "transistor",
    title: "Transistor",
    category: "electronics",
    icon: "🔺",
    shortDescription: "A semiconductor device used to amplify or switch electronic signals.",
    explanation:
      "A transistor is a three-terminal semiconductor device that can amplify signals or act as an electronic switch. In a Bipolar Junction Transistor (BJT), a small current at the base terminal controls a much larger current flowing between the collector and emitter, allowing tiny signals to control larger amounts of power.",
    steps: [
      "A BJT has three regions: emitter, base, and collector, forming two P-N junctions.",
      "A small current is applied to the base terminal.",
      "This small base current controls the much larger flow of current from collector to emitter.",
      "Small changes in base current cause proportionally larger changes in collector current — amplification.",
      "When base current is zero, the transistor blocks current (acts as an 'off' switch); at max base current, it allows full current ('on' switch).",
    ],
    realWorldExample:
      "Every smartphone processor contains billions of tiny transistors, switching on and off billions of times per second to perform calculations — transistors are the fundamental building block of all modern electronics.",
    keyPoints: [
      "Three terminals: base, collector, emitter (for BJTs).",
      "A small base current controls a much larger collector current.",
      "Used both as amplifiers and as digital on/off switches.",
      "Foundation of all modern digital electronics and integrated circuits.",
    ],
    formula: "Ic = β × Ib  (β = current gain)",
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "mosfet",
    title: "MOSFET",
    category: "electronics",
    icon: "🔲",
    shortDescription: "A voltage-controlled transistor widely used for switching and amplification.",
    explanation:
      "A MOSFET (Metal-Oxide-Semiconductor Field-Effect Transistor) is controlled by voltage applied to its gate terminal, rather than current, as in a BJT. A voltage on the gate creates an electric field that controls a conducting channel between the source and drain, allowing it to switch or amplify current with very little control power needed.",
    steps: [
      "The MOSFET has three main terminals: gate, source, and drain, with the gate insulated from the channel.",
      "Applying a voltage to the gate creates an electric field across the thin insulating layer.",
      "This field attracts charge carriers, forming a conductive channel between source and drain.",
      "The size of this channel — and thus how much current can flow — depends on the gate voltage.",
      "Since the gate is insulated, almost no current is needed to control the device, making it extremely energy-efficient to switch.",
    ],
    realWorldExample:
      "MOSFETs are the primary switching component inside modern power supplies, computer motherboards, and electric vehicle inverters, prized for their fast switching and high efficiency.",
    keyPoints: [
      "Controlled by gate voltage, not gate current (unlike a BJT's base current).",
      "Extremely low power needed to control switching due to the insulated gate.",
      "Widely used in power electronics, computing, and switch-mode power supplies.",
      "Comes in N-channel and P-channel types.",
    ],
    formula: "Id = k × (Vgs − Vth)²  (in saturation region, simplified)",
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "capacitor",
    title: "Capacitor",
    category: "electronics",
    icon: "🔋",
    shortDescription: "A component that stores electrical energy in an electric field.",
    explanation:
      "A capacitor stores electrical energy by accumulating charge on two conductive plates separated by an insulating material (dielectric). When connected to a voltage source, it charges up; when disconnected and connected to a load, it discharges, releasing its stored energy.",
    steps: [
      "Two conductive plates are separated by a thin insulating dielectric layer.",
      "Connecting the capacitor to a voltage source causes charge to build up on each plate — one positive, one negative.",
      "The insulating dielectric prevents charge from directly crossing between plates, so energy is stored in the electric field between them.",
      "Once fully charged, current stops flowing (in a pure DC circuit).",
      "When connected to a load instead of the source, the stored charge flows out, powering the load until the capacitor discharges.",
    ],
    realWorldExample:
      "Camera flash circuits use a capacitor to slowly charge up over a couple of seconds, then discharge that stored energy almost instantly to produce a brief, brilliant flash of light.",
    keyPoints: [
      "Stores energy in an electric field between two plates.",
      "Charges and discharges, unlike a battery's chemical energy storage.",
      "Capacitance is measured in farads (F), typically microfarads (µF) in practice.",
      "Blocks DC once fully charged, but allows AC to pass (with some impedance).",
    ],
    formula: "Q = C × V  and  E = ½ × C × V²",
    safetyNote: "Large capacitors can retain a dangerous charge even after power is switched off — always discharge safely before handling.",
    animationType: "capacitor",
  },
  {
    id: "inductor",
    title: "Inductor",
    category: "electronics",
    icon: "🌀",
    shortDescription: "A component that stores electrical energy in a magnetic field.",
    explanation:
      "An inductor is typically a coil of wire that stores energy in a magnetic field when current flows through it. It resists sudden changes in current — opposing an increase by building up its magnetic field, and opposing a decrease by collapsing that field to maintain current flow.",
    steps: [
      "Current begins to flow through the coiled wire of the inductor.",
      "This current creates a magnetic field around and through the coil.",
      "As current increases, the growing magnetic field induces a voltage that opposes the increase — storing energy.",
      "Once current is steady, the magnetic field stops changing and offers minimal opposition.",
      "If current is suddenly reduced, the collapsing magnetic field induces a voltage that tries to maintain the original current flow.",
    ],
    realWorldExample:
      "Inductors are key components in switch-mode power supply circuits, smoothing out rapid current fluctuations by resisting sudden changes, which helps deliver a steadier output.",
    keyPoints: [
      "Stores energy in a magnetic field, unlike a capacitor's electric field.",
      "Opposes sudden changes in current flow.",
      "Inductance is measured in henries (H).",
      "Blocks rapid AC changes more than steady DC (opposite tendency to a capacitor).",
    ],
    formula: "V = L × (dI/dt)  and  E = ½ × L × I²",
    safetyNote: null,
    animationType: "inductor",
  },
  {
    id: "rectifier",
    title: "Rectifier",
    category: "electronics",
    icon: "🔃",
    shortDescription: "A circuit that converts alternating current into direct current.",
    explanation:
      "A rectifier converts AC (which alternates direction) into DC (which flows in one direction), primarily using diodes. Simple half-wave rectifiers use one diode, while full-wave rectifiers (including bridge rectifiers) use multiple diodes to more efficiently convert both halves of the AC waveform.",
    steps: [
      "AC input voltage alternates between positive and negative half-cycles.",
      "During the positive half-cycle, a diode allows current to pass through in the correct direction.",
      "During the negative half-cycle, a simple diode blocks the current entirely (half-wave rectification).",
      "Full-wave designs use additional diodes to redirect the negative half-cycle current in the same output direction too.",
      "A smoothing capacitor is usually added afterward to reduce the remaining ripple, producing a steadier DC output.",
    ],
    realWorldExample:
      "Every phone charger contains a rectifier circuit that converts the wall socket's AC into the DC needed to charge your phone's battery.",
    keyPoints: [
      "Converts AC input into pulsating, then smoothed, DC output.",
      "Half-wave uses one diode; full-wave uses two or four (bridge).",
      "Smoothing capacitors reduce output ripple for cleaner DC.",
      "Essential building block in nearly all AC-powered electronic devices.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "diode",
  },
  {
    id: "bridge-rectifier",
    title: "Bridge Rectifier",
    category: "electronics",
    icon: "🌉",
    shortDescription: "A four-diode circuit that fully converts AC into DC.",
    explanation:
      "A bridge rectifier uses four diodes arranged in a bridge configuration to convert both halves of an AC waveform into a single-direction DC output, without needing a center-tapped transformer. It's the most common rectification method in modern power supplies due to its efficiency and simplicity.",
    steps: [
      "AC input is connected across two opposite corners of the diode bridge.",
      "During the positive half-cycle, two specific diodes conduct, directing current through the load in one direction.",
      "During the negative half-cycle, the other two diodes conduct instead, but current through the load flows in the same direction as before.",
      "Both halves of the AC cycle are thus 'redirected' to produce continuous, one-directional pulsating DC.",
      "A smoothing capacitor typically follows to flatten the pulsating output into steady DC.",
    ],
    realWorldExample:
      "Almost every switch-mode power adapter — for laptops, routers, and chargers — uses a small bridge rectifier module right at the AC input stage.",
    keyPoints: [
      "Uses four diodes, no center-tapped transformer required.",
      "Converts both halves of the AC cycle into usable DC (full-wave).",
      "More efficient use of the transformer than a simple two-diode design.",
      "Extremely common in modern compact power supplies.",
    ],
    formula: "V_dc(avg) ≈ 0.636 × V_peak  (full-wave, before filtering)",
    safetyNote: null,
    animationType: "diode",
  },
  {
    id: "relay",
    title: "Relay",
    category: "electronics",
    icon: "🔀",
    shortDescription: "An electrically operated switch that uses an electromagnet.",
    explanation:
      "A relay is an electromechanical switch that uses a small control current through an electromagnet to physically move a set of contacts, switching a separate, often much larger, circuit on or off. This allows a low-power control signal to safely operate high-power devices.",
    steps: [
      "A small control current flows through the relay's electromagnetic coil.",
      "The energized coil creates a magnetic field that attracts a movable metal armature.",
      "The armature's movement physically opens or closes a separate set of contacts.",
      "These contacts are part of an entirely separate, often higher-power, circuit.",
      "When control current stops, a spring returns the armature, reversing the contact state.",
    ],
    realWorldExample:
      "Your car uses relays to let a small dashboard switch safely control large currents needed for headlights or the starter motor, without routing that heavy current through the delicate switch itself.",
    keyPoints: [
      "Uses an electromagnet to mechanically operate separate contacts.",
      "Allows low-power signals to safely control high-power circuits.",
      "Provides electrical isolation between control and switched circuits.",
      "Solid-state relays offer a faster, contactless alternative for some applications.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "battery",
    title: "Battery",
    category: "electronics",
    icon: "🔋",
    shortDescription: "A device that stores chemical energy and converts it to electrical energy.",
    explanation:
      "A battery stores energy chemically and releases it as electrical energy through a controlled chemical reaction. It has two electrodes (anode and cathode) separated by an electrolyte; a chemical reaction at the electrodes creates a voltage difference that drives current through an external circuit.",
    steps: [
      "The battery contains two different electrode materials (anode and cathode) in contact with an electrolyte.",
      "A spontaneous chemical reaction at the anode releases electrons.",
      "These electrons cannot pass directly through the electrolyte, so they travel through an external circuit instead.",
      "As electrons flow through the external circuit, they power any connected load.",
      "At the cathode, a corresponding chemical reaction accepts the returning electrons, completing the internal circuit.",
    ],
    realWorldExample:
      "A rechargeable lithium-ion battery in a phone can have its chemical reaction reversed by applying an external charging current, restoring its stored chemical energy for reuse.",
    keyPoints: [
      "Converts stored chemical energy into electrical energy via reactions at two electrodes.",
      "Voltage depends on the specific chemistry used (e.g. ~1.5V for alkaline, ~3.7V for Li-ion cells).",
      "Rechargeable batteries can have their chemical reaction reversed by external current.",
      "Capacity, usually rated in mAh or Ah, indicates how much charge it can deliver.",
    ],
    formula: "Energy stored (Wh) = Capacity (Ah) × Voltage (V)",
    safetyNote: "Never short-circuit, puncture, or overheat batteries — especially lithium-ion cells, which can catch fire if damaged.",
    animationType: "circuit",
  },
  {
    id: "inverter",
    title: "Inverter",
    category: "electronics",
    icon: "🔄",
    shortDescription: "A device that converts DC power into AC power.",
    explanation:
      "An inverter performs the opposite job of a rectifier: it converts DC (from a battery or solar panel) into AC power suitable for running standard household appliances. It uses fast electronic switches (typically MOSFETs or IGBTs) to rapidly alternate the direction of DC current, approximating an AC waveform.",
    steps: [
      "DC input is supplied from a source like a battery or solar panel.",
      "Electronic switches rapidly alternate the connection of the DC source to the output terminals.",
      "This switching creates an output voltage that alternates direction, approximating AC.",
      "Filtering circuits smooth the switched output into a cleaner sine-wave-like AC signal.",
      "The resulting AC output can then power standard household AC appliances.",
    ],
    realWorldExample:
      "A home solar power system uses an inverter to convert the DC electricity generated by solar panels into the AC electricity needed to run household appliances and feed into the grid.",
    keyPoints: [
      "Converts DC input into usable AC output — opposite of a rectifier.",
      "Uses fast electronic switching (MOSFETs/IGBTs) to alternate current direction.",
      "Common in solar systems, UPS backup power, and EV drive systems.",
      "Output quality ranges from 'square wave' to smooth 'pure sine wave' designs.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "smps",
    title: "SMPS (Switch-Mode Power Supply)",
    category: "electronics",
    icon: "⚡",
    shortDescription: "A compact, efficient power supply that regulates voltage via fast switching.",
    explanation:
      "An SMPS converts input power (usually AC mains) to a regulated DC output efficiently, by rapidly switching a transistor on and off (often tens of thousands of times per second) rather than using a large, heavy linear regulator or transformer. This allows for smaller, lighter, and much more efficient power supplies.",
    steps: [
      "Incoming AC mains is first rectified into a rough, unregulated DC voltage.",
      "A high-frequency switching transistor rapidly turns this DC on and off.",
      "This high-frequency switched signal passes through a small transformer, changing voltage level efficiently.",
      "The output is rectified and filtered again to produce a smooth, regulated DC output.",
      "A feedback control circuit continuously adjusts the switching to maintain a stable output voltage under varying load.",
    ],
    realWorldExample:
      "The small, lightweight power brick for a laptop is an SMPS — compare its size to how large and heavy an old-style linear transformer-based supply would need to be for the same power.",
    keyPoints: [
      "Uses high-frequency switching instead of a large linear transformer.",
      "Much smaller, lighter, and more energy-efficient than linear supplies.",
      "Standard in virtually all modern electronics: computers, chargers, TVs.",
      "Feedback control keeps output voltage stable despite input or load changes.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "pcb",
    title: "PCB (Printed Circuit Board)",
    category: "electronics",
    icon: "🖥️",
    shortDescription: "A board that mechanically supports and electrically connects components.",
    explanation:
      "A PCB is a flat board made of insulating material (like fiberglass) with thin copper traces etched onto its surface, forming the electrical connections between components. It replaces messy hand-wiring with precise, repeatable, and compact circuit connections, essential for mass-produced electronics.",
    steps: [
      "A base board of insulating material is coated with a thin layer of copper.",
      "A design process determines exactly which copper paths (traces) should remain to connect components correctly.",
      "Unwanted copper is chemically etched away, leaving only the desired conductive traces.",
      "Holes are drilled for component leads, and components are soldered onto designated pads.",
      "The finished board provides both mechanical support and precise electrical connectivity for the whole circuit.",
    ],
    realWorldExample:
      "Every smartphone, computer, and appliance contains one or more PCBs — the green (or sometimes other-colored) board with intricate copper traces visible if you open the device.",
    keyPoints: [
      "Copper traces replace bulky, error-prone hand wiring.",
      "Enables compact, reliable, and mass-producible electronics.",
      "Can have multiple layers of copper traces for complex circuits.",
      "Standard material is often fiberglass-reinforced epoxy (FR4).",
    ],
    formula: null,
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "sensor",
    title: "Sensor",
    category: "electronics",
    icon: "📡",
    shortDescription: "A device that detects a physical quantity and converts it into an electrical signal.",
    explanation:
      "A sensor detects changes in a physical quantity — such as temperature, light, pressure, or motion — and converts that change into a measurable electrical signal (voltage, current, or resistance change). This electrical output can then be read by other circuits or microcontrollers to trigger actions.",
    steps: [
      "A physical quantity (e.g. temperature, light intensity, pressure) changes in the sensor's environment.",
      "The sensor's material or mechanism responds physically to this change.",
      "This physical response alters an electrical property — resistance, voltage, or current — inside the sensor.",
      "The resulting electrical signal is measured, often amplified, and sometimes converted from analog to digital.",
      "A connected circuit or microcontroller uses this signal to display data or trigger an action.",
    ],
    realWorldExample:
      "A streetlight with a light-dependent resistor (LDR) sensor automatically turns on at dusk, because falling light levels change the LDR's resistance, which the control circuit detects.",
    keyPoints: [
      "Converts a physical quantity into a usable electrical signal.",
      "Common types: temperature (thermistor), light (LDR/photodiode), motion (PIR), pressure.",
      "Forms the 'input' side of countless automatic and smart systems.",
      "Often paired with a microcontroller to process and act on the sensed data.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "pulse",
  },

  // ───────────────────────── REAL WORLD ─────────────────────────
  {
    id: "how-a-fan-works",
    title: "How a Fan Works",
    category: "reallife",
    icon: "🌬️",
    shortDescription: "An everyday application of an electric motor spinning blades.",
    explanation:
      "A ceiling or table fan uses an electric motor (usually a single-phase induction motor) to spin a set of angled blades. As current flows through the motor's windings, it produces a rotating magnetic field that drives the rotor, and the attached blades push air, creating a cooling breeze.",
    steps: [
      "AC current flows into the fan motor's stator windings.",
      "A capacitor helps create a phase shift, producing a rotating magnetic field to start a single-phase motor.",
      "This rotating field induces current in the rotor, creating torque (induction motor principle).",
      "The rotor spins, turning the shaft connected to the fan blades.",
      "The angled blades push air forward, creating the airflow you feel as a breeze.",
    ],
    realWorldExample:
      "A ceiling fan's regulator (speed control) works by varying the voltage supplied to the motor — lower voltage means less torque and a slower, gentler breeze.",
    keyPoints: [
      "Uses an induction motor to convert electrical energy into rotation.",
      "A starting capacitor is usually needed for single-phase operation.",
      "Blade angle and speed determine airflow volume, not the room's temperature.",
      "Fans move air to aid cooling by evaporation/convection — they don't actually lower air temperature.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "motor",
  },
  {
    id: "how-a-refrigerator-works",
    title: "How a Refrigerator Works",
    category: "reallife",
    icon: "🧊",
    shortDescription: "How electricity drives the cooling cycle inside a fridge.",
    explanation:
      "A refrigerator uses an electrically driven compressor motor to circulate a refrigerant fluid through a cycle of compression and expansion. This cycle absorbs heat from inside the fridge and releases it outside, keeping the interior cold. Electricity primarily powers the compressor motor that drives this whole cycle.",
    steps: [
      "An electric motor drives the compressor, which compresses refrigerant gas, raising its pressure and temperature.",
      "This hot, high-pressure gas flows through external condenser coils, releasing heat to the surrounding room and condensing into a liquid.",
      "The liquid refrigerant passes through an expansion valve, dropping suddenly in pressure and temperature.",
      "This cold refrigerant flows through evaporator coils inside the fridge, absorbing heat from the interior air and food.",
      "The now-warmed, low-pressure gas returns to the compressor, and the cycle repeats continuously.",
    ],
    realWorldExample:
      "The warm air you feel near the back or bottom of a running refrigerator is the heat extracted from inside, being released outward via the condenser coils.",
    keyPoints: [
      "The compressor motor is the main electricity consumer in a fridge.",
      "Cooling works by moving heat out, not by 'creating cold'.",
      "The refrigeration cycle relies on a fluid that easily changes phase (liquid/gas).",
      "A thermostat cycles the compressor on/off to maintain a set temperature.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "how-ac-uses-electricity",
    title: "How an Air Conditioner Uses Electricity",
    category: "reallife",
    icon: "❄️",
    shortDescription: "Understanding the electrical load behind indoor cooling.",
    explanation:
      "An air conditioner works on the same refrigeration cycle as a fridge, but scaled up to cool an entire room, and it also uses electric fans to actively move air across its coils. The compressor is by far the largest electrical load, which is why ACs draw significantly more current than most other home appliances.",
    steps: [
      "The compressor motor (the biggest electrical consumer) compresses refrigerant, starting the cooling cycle.",
      "An outdoor fan motor blows air across the condenser coil, helping release absorbed heat outside.",
      "The compressed, now-liquid refrigerant expands and cools as it passes into the indoor unit.",
      "An indoor fan motor blows warm room air across the cold evaporator coil.",
      "This cooled air is pushed back into the room, while heat is continuously carried outside via the refrigerant cycle.",
    ],
    realWorldExample:
      "A 1.5-ton split AC can draw around 1000-1500W under normal running conditions, mostly due to its compressor — this is why ACs are often the single largest item on a summer electricity bill.",
    keyPoints: [
      "Compressor motor is the dominant electrical load.",
      "Cooling capacity is often rated in 'tons' (1 ton ≈ 3.5kW of cooling).",
      "Higher star energy ratings indicate more efficient compressors and fans.",
      "ACs move heat out of a room; they don't destroy or 'use up' heat.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "how-a-tv-works",
    title: "How a TV Works",
    category: "reallife",
    icon: "📺",
    shortDescription: "How electrical signals become the images and sound you see and hear.",
    explanation:
      "A modern TV converts an incoming electrical/digital signal into visible images and audible sound. Internally, a power supply converts mains AC into various DC voltages needed by the display panel, processing chips, and speakers, while a display panel (like LED/LCD/OLED) controls millions of tiny light-emitting elements to form the picture.",
    steps: [
      "An SMPS inside the TV converts mains AC into multiple regulated DC voltages.",
      "A processing chip decodes the incoming video/audio signal (from cable, streaming, or HDMI).",
      "The decoded video data controls millions of individual pixels on the display panel.",
      "Each pixel's brightness and color are adjusted electronically many times per second to form a moving image.",
      "Decoded audio data drives an amplifier circuit, which powers the built-in speakers.",
    ],
    realWorldExample:
      "The extremely fast refresh rate of a TV panel — often 60 to 120 times per second — is why moving video appears smooth to the human eye rather than as separate flickering frames.",
    keyPoints: [
      "Internal SMPS converts AC mains to multiple DC voltages needed by components.",
      "Display panels control millions of pixels to render an image electronically.",
      "Refresh rate (Hz) determines how smoothly motion appears.",
      "Modern TVs are essentially compact computers combined with a display and speakers.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "pulse",
  },
  {
    id: "how-mobile-charger-works",
    title: "How a Mobile Charger Works",
    category: "reallife",
    icon: "🔌",
    shortDescription: "Turning 230V AC mains into safe, low-voltage DC for your phone.",
    explanation:
      "A mobile charger is a compact SMPS that converts high-voltage AC mains into a low, safe DC voltage suitable for charging a phone's battery. It performs rectification, high-frequency switching through a small transformer, and regulation, all packed into a small, lightweight case.",
    steps: [
      "Incoming AC mains (e.g. 230V) is first rectified into a rough, unregulated high-voltage DC.",
      "A high-frequency switching transistor chops this DC, sending it through a small ferrite-core transformer.",
      "This small transformer steps the voltage down significantly, more compactly than would be possible at mains frequency.",
      "The stepped-down output is rectified and filtered again into smooth low-voltage DC (e.g. 5V, 9V, or 20V).",
      "A feedback and protection circuit regulates the output and protects both the charger and the phone from faults.",
    ],
    realWorldExample:
      "Fast chargers can negotiate different voltage/current combinations with a phone (via protocols like USB Power Delivery) to charge faster while still staying within safe limits.",
    keyPoints: [
      "Fundamentally a compact SMPS, not a simple transformer alone.",
      "Steps mains voltage (230V) down to safe DC levels (typically 5-20V).",
      "Smart chargers communicate with the phone to select optimal charging voltage/current.",
      "Using a cheap, unverified charger can risk delivering unstable or unsafe voltage.",
    ],
    formula: null,
    safetyNote: "Use certified chargers only — poor-quality chargers can deliver unsafe voltage spikes or lack proper isolation from mains.",
    animationType: "pulse",
  },
  {
    id: "how-led-bulb-works",
    title: "How an LED Bulb Works",
    category: "reallife",
    icon: "💡",
    shortDescription: "Converting AC mains into the steady DC that LEDs need to shine.",
    explanation:
      "An LED bulb contains a small internal driver circuit that converts AC mains voltage into a steady, current-limited DC supply for its array of LED chips. Since LEDs need a controlled current (not just voltage) to operate safely and efficiently, the driver's main job is precise current regulation.",
    steps: [
      "Mains AC enters the bulb and is rectified into pulsating DC by a small internal driver circuit.",
      "The driver regulates and smooths this into a stable, current-limited DC supply.",
      "This regulated DC is applied across a series/parallel array of small LED chips inside the bulb.",
      "Each LED chip converts electrical energy into light through electron-hole recombination.",
      "A heat sink (often part of the bulb's base) helps dissipate the modest heat generated, protecting the LEDs' lifespan.",
    ],
    realWorldExample:
      "An LED bulb rated the same brightness as an old incandescent bulb typically uses roughly 80-90% less electrical power, because far less energy is wasted as heat.",
    keyPoints: [
      "Contains an internal driver circuit, not just bare LEDs on mains.",
      "LEDs require regulated current, not just any applied voltage.",
      "Much higher efficiency than incandescent or even CFL bulbs.",
      "Heat management, though minimal, is still important for LED lifespan.",
    ],
    formula: null,
    safetyNote: null,
    animationType: "diode",
  },
];

export default topics;

export function getAllTopics() {
  return topics;
}

export function getTopicById(id) {
  return topics.find((t) => t.id === id) || null;
}

export function getTopicsByCategory(categoryId) {
  return topics.filter((t) => t.category === categoryId);
}

export function getRelatedTopics(topic, count = 4) {
  if (!topic) return [];
  const sameCategory = topics.filter(
    (t) => t.id !== topic.id && t.category === topic.category
  );
  return sameCategory.slice(0, count);
}

// Local, offline keyword search — no external API involved.
export function searchTopics(query) {
  if (!query || !query.trim()) return [];
  const q = query.trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);

  const scored = topics.map((topic) => {
    const haystack = [
      topic.title,
      topic.shortDescription,
      topic.category,
      topic.explanation,
      ...(topic.keyPoints || []),
    ]
      .join(" ")
      .toLowerCase();

    let score = 0;
    if (haystack.includes(q)) score += 10;
    if (topic.title.toLowerCase().includes(q)) score += 15;

    words.forEach((w) => {
      if (w.length < 2) return;
      if (topic.title.toLowerCase().includes(w)) score += 5;
      if (haystack.includes(w)) score += 2;
    });

    return { topic, score };
  });

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((s) => s.topic);
}
