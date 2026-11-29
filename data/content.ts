export interface LabDivision {
  id: string;
  letter: string;
  title: string;
  category: string;
  description: string;
  image: string;
  capabilities: string[];
}

export const LAB_DIVISIONS: LabDivision[] = [
  {
    id: "battery-research",
    letter: "A",
    title: "EV Battery Research",
    category: "Cell & Pack Engineering",
    description: "In-depth electro-chemical and thermal characterization of automotive battery chemistries under tropical environmental operational extremes.",
    image: "https://images.unsplash.com/photo-1558441719-8b489c652790?auto=format&fit=crop&w=1000&q=80",
    capabilities: [
      "Battery performance testing",
      "Battery Management Systems (BMS)",
      "Battery safety and thermal management",
      "Battery diagnostics",
      "Battery lifecycle and recycling"
    ]
  },
  {
    id: "charging-technology",
    letter: "B",
    title: "EV Charging Technology",
    category: "High-Voltage Power Systems",
    description: "Developing intelligent charging architectures, bidirectional DC converters, and grid-responsive load dispatch algorithms.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1000&q=80",
    capabilities: [
      "AC and DC charging systems",
      "Smart charging and load management",
      "Solar-integrated EV charging",
      "Charging controllers",
      "Charging station monitoring"
    ]
  },
  {
    id: "powertrain-engineering",
    letter: "C",
    title: "EV Powertrain & Vehicle Engineering",
    category: "Mechanical & Electrical Integration",
    description: "Hardware prototyping of high-torque electric traction motors, silicon carbide inverters, and modular EV retrofit platforms.",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80",
    capabilities: [
      "Electric motor research",
      "Power electronics and inverters",
      "Regenerative braking",
      "Vehicle efficiency",
      "EV conversion feasibility"
    ]
  },
  {
    id: "intelligent-mobility",
    letter: "D",
    title: "Intelligent Mobility & Digital Technology",
    category: "Cyber-Physical Automotive Systems",
    description: "Deploying telematics hubs, edge-computing algorithms for predictive component failure, and smart fleet coordination protocols.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80",
    capabilities: [
      "IoT-based vehicle monitoring",
      "EV fleet management",
      "Predictive maintenance",
      "Automotive data analytics",
      "AI-supported mobility research"
    ]
  },
  {
    id: "industry-research",
    letter: "E",
    title: "Industry-Based Research",
    category: "Commercialization & Localization",
    description: "Bridging laboratory findings with local industrial fabrication, spare parts manufacturing, and workshop standardization.",
    image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80",
    capabilities: [
      "Automotive component development",
      "EV workshop technology",
      "Local manufacturing feasibility",
      "Spare parts ecosystem",
      "Industrial testing and quality assurance"
    ]
  }
];

export interface Pathway {
  id: string;
  title: string;
  category: string;
  focus: string;
  roleScope: string;
}

export const WORKFORCE_PATHWAYS: Pathway[] = [
  {
    id: "p1",
    title: "Certified EV Sales Engineer",
    category: "Commercial & Advisory",
    focus: "Technical vehicle consultations, battery range advisory & total cost of ownership modeling.",
    roleScope: "Automotive dealerships, corporate fleet leasing companies & EV OEM sales departments."
  },
  {
    id: "p2",
    title: "Certified Automotive Sales Professional",
    category: "Retail Excellence",
    focus: "Consumer electric mobility transition guidance, financing structures & warranty education.",
    roleScope: "Authorized brand showrooms, multi-brand vehicle retailers & digital automotive platforms."
  },
  {
    id: "p3",
    title: "EV Battery Service Technician",
    category: "Technical Specialist",
    focus: "High-voltage battery diagnostics, cell balancing, module repair & thermal safety verification.",
    roleScope: "Specialized battery service centers, OEM warranty facilities & fleet maintenance depots."
  },
  {
    id: "p4",
    title: "EV Charging Infrastructure Engineer",
    category: "Grid & Field Engineering",
    focus: "Planning, civil integration, high-capacity electrical installation & CPO grid compliance.",
    roleScope: "Charging station operators, energy utilities, infrastructure contractors & municipal agencies."
  },
  {
    id: "p5",
    title: "Solar & EV Integration Engineer",
    category: "Renewable Systems",
    focus: "Off-grid and grid-tied solar canopy design, battery buffering & peak-shaving architectures.",
    roleScope: "Renewable energy EPCs, industrial green park developers & sustainable logistics centers."
  },
  {
    id: "p6",
    title: "EV Maintenance and Diagnostic Technician",
    category: "Aftermarket & Workshop",
    focus: "OBD-II/CAN bus digital diagnostics, motor inverter troubleshooting & regenerative brake repair.",
    roleScope: "Authorized service stations, independent EV workshops & municipal transit maintenance yards."
  },
  {
    id: "p7",
    title: "Automotive Project Engineer",
    category: "R&D & Engineering Management",
    focus: "Component homologation, prototype build management & local assembly line integration.",
    roleScope: "Domestic EV assembly plants, automotive component manufacturers & engineering testbeds."
  },
  {
    id: "p8",
    title: "EV Business Development Professional",
    category: "Corporate Strategy",
    focus: "Institutional partnership structuring, charging concession bids & corporate fleet conversions.",
    roleScope: "Mobility startups, corporate energy divisions, venture incubators & industry associations."
  },
  {
    id: "p9",
    title: "Mobility Data Analyst",
    category: "Digital Intelligence",
    focus: "Vehicle telematics analytics, fleet battery utilization modeling & spatial demand forecasting.",
    roleScope: "MaaS platforms, ride-hailing networks, logistics operators & mobility intelligence units."
  }
];

export interface RoadmapPhase {
  phase: string;
  timeline: string;
  title: string;
  description: string;
  milestones: string[];
}

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    phase: "Phase 01",
    timeline: "0–3 Months",
    title: "Foundation & Institutional Setup",
    description: "Establishing operational frameworks, working committees, baseline research metrics, and foundational digital architecture.",
    milestones: [
      "Establish partnership working committee across SkillJobs and Daffodil Mechatronics Lab",
      "Define institutional responsibilities, research charter, and operational governance",
      "Develop digital intelligence platform concept and system architecture",
      "Conduct initial Bangladesh EV industry baseline study and stakeholder landscape audit",
      "Identify prospective industry partners, domestic assemblers, and logistics operators"
    ]
  },
  {
    phase: "Phase 02",
    timeline: "3–6 Months",
    title: "Research & Applied Development",
    description: "Activating physical laboratory workbenches, initiating first intelligence streams, and launching accredited technical modules.",
    milestones: [
      "Initiate battery and charging technology research across laboratory test divisions",
      "Establish automotive intelligence database and historical import/sales tracking",
      "Launch the inaugural Bangladesh EV Market & Infrastructure Report",
      "Develop functional engineering prototypes for smart charging and battery diagnostics",
      "Start professional EV training cohorts across prioritized technician pathways"
    ]
  },
  {
    phase: "Phase 03",
    timeline: "6–12 Months",
    title: "Industry Commercialisation",
    description: "Monetizing specialized intelligence advisory, expanding corporate subscriptions, and launching commercial testing facilities.",
    milestones: [
      "Launch paid research dossiers and bespoke strategic advisory services for investors",
      "Develop recurring corporate subscriptions for automotive intelligence modules",
      "Introduce dealer network intelligence and workshop high-voltage safety audits",
      "Expand EV training and certification across national vocational training centers",
      "Establish sponsored R&D projects with vehicle manufacturers and energy providers"
    ]
  },
  {
    phase: "Phase 04",
    timeline: "12–24 Months",
    title: "National & International Expansion",
    description: "Scaling the platform as South Asia's prominent mobility knowledge node, securing regional consortiums, and expanding research exports.",
    milestones: [
      "Develop comprehensive national mobility intelligence platform with real-time analytics",
      "Expand international research partnerships and formalize cross-border academic programs",
      "Develop regional EV research collaboration with South Asian and ASEAN institutions",
      "Promote Bangladesh as an emerging EV research, component testing, and innovation destination"
    ]
  }
];
