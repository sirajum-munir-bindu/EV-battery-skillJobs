export interface WorkstreamItem {
  id: string;
  number: string;
  name: string;
  shortDescription: string;
  iconName: string;
  overview: string;
  objectives: string[];
  keyActivities: string[];
  proposedOutputs: string[];
  badge: string;
}

export const WORKSTREAMS: WorkstreamItem[] = [
  {
    id: "e-mobility-service",
    number: "01",
    name: "E-Mobility Service – Data, Analytics & Insights",
    shortDescription: "Research BEV, PHEV, HEV and FCEV technologies, consumer adoption, battery performance and charging infrastructure.",
    iconName: "Zap",
    badge: "Powertrain & Architecture",
    overview: "Comprehensive analytical research covering Battery Electric (BEV), Plug-in Hybrid (PHEV), Hybrid Electric (HEV), and Fuel Cell (FCEV) systems tailored to Bangladesh's climate, road conditions, and urban transport patterns.",
    objectives: [
      "Benchmark vehicle energy efficiency across varied drive cycles in South Asian tropical conditions",
      "Evaluate battery chemistry behavior, degradation trends, and real-world range variance",
      "Analyze consumer adoption barriers, total cost of ownership (TCO), and policy drivers"
    ],
    keyActivities: [
      "Field telematics data collection across trial fleets and micro-mobility segments",
      "Performance evaluation of battery lifecycle under high temperature and humidity",
      "Consumer perception analysis and econometric adoption curve modeling"
    ],
    proposedOutputs: [
      "Annual Bangladesh E-Mobility Technology & Adoption Report",
      "Empirical BEV vs PHEV Lifecycle Carbon & Cost Comparison Model",
      "Actionable recommendations for national transport decarbonization policy"
    ]
  },
  {
    id: "charging-infrastructure",
    number: "02",
    name: "EV Charging Infrastructure Report & Forecast",
    shortDescription: "National charging infrastructure demand, location planning, investment feasibility and charging business models.",
    iconName: "BatteryCharging",
    badge: "Grid & Infrastructure",
    overview: "Scientific spatial planning, grid impact assessments, and investment feasibility modeling for nationwide AC and DC fast charging networks across highways, metropolitan corridors, and commercial hubs.",
    objectives: [
      "Map optimal charging station density along national highways and divisional headquarters",
      "Model distribution grid stress and propose smart load balancing & solar integration architectures",
      "Evaluate viable business and revenue models for charge point operators (CPOs) in Bangladesh"
    ],
    keyActivities: [
      "GIS-based spatial mapping and traffic density correlation analysis",
      "Peak load simulation on distribution substations with charging clusters",
      "Tariff structure and economic payback period evaluation for private and public chargers"
    ],
    proposedOutputs: [
      "National EV Charging Infrastructure Roadmap & Strategic Location Atlas",
      "CPO Investment Feasibility & Capital Expenditure Calculator",
      "Standards Guideline for Grid-Compliant EV Fast Charging Stations"
    ]
  },
  {
    id: "propulsion-forecast",
    number: "03",
    name: "Alternative Propulsion Forecast",
    shortDescription: "Forecasting alternative propulsion technologies, including BEV, PHEV, HEV, FCEV and hydrogen mobility.",
    iconName: "Flame",
    badge: "Future Propulsion",
    overview: "Technology outlook examining the mid-to-long term evolution of alternative powertrains, synthetic fuels, and hydrogen fuel cell applications for heavy transport, commercial buses, and passenger fleets.",
    objectives: [
      "Assess technological maturity and cost-parity timelines for alternative propulsion systems",
      "Identify high-impact use cases for hydrogen FCEV in inter-district logistics and heavy transit",
      "Forecast technology transitions across two-wheelers, three-wheelers, buses, and commercial haulers"
    ],
    keyActivities: [
      "Comparative thermodynamic and energetic efficiency modeling across propulsion types",
      "Global hydrogen production and bunkering supply chain tracking applicable to Bangladesh",
      "Multi-scenario propulsion adoption modeling up to 2040"
    ],
    proposedOutputs: [
      "Alternative Propulsion Transition Index (APTI) for South Asia",
      "Heavy Commercial Transport Decarbonization Roadmap",
      "Technical Briefs on Emerging Fuel Cell & Solid-State Battery Trajectories"
    ]
  },
  {
    id: "sales-powertrain-forecast",
    number: "04",
    name: "Sales-Based Powertrain Forecast",
    shortDescription: "Automotive sales analysis, powertrain demand forecasting, market affordability and policy impact.",
    iconName: "TrendingUp",
    badge: "Market Analytics",
    overview: "Data-driven forecasting correlating historical automobile registrations, import duties, income demographics, fuel price shifts, and government incentives to project sales trajectories by powertrain.",
    objectives: [
      "Track granular powertrain shifts across passenger cars, utility vehicles, and commercial fleets",
      "Model consumer price elasticity and affordability thresholds across vehicle classes",
      "Simulate the quantitative impact of import duty tariffs, tax holidays, and green subsidies"
    ],
    keyActivities: [
      "Registration data aggregation and predictive time-series regression analysis",
      "Surveying consumer financing structures and bank loan terms for electric vehicles",
      "Scenario simulation evaluating tax exemptions versus registration fee waivers"
    ],
    proposedOutputs: [
      "Quarterly Powertrain Demand & Market Share Tracker",
      "Automotive Affordability & Total Cost of Ownership Index",
      "Government Policy Impact Assessment Whitepapers"
    ]
  },
  {
    id: "new-ev-players",
    number: "05",
    name: "New EV Players Monitor – EV-SURE",
    shortDescription: "Monitoring new EV manufacturers, startups, emerging brands, investments and technology innovations.",
    iconName: "ShieldAlert",
    badge: "Industry Intelligence",
    overview: "The EV-SURE intelligence protocol systematically tracks emerging original equipment manufacturers (OEMs), local assemblers, startup ventures, VC funding flows, and global competitive dynamics entering the South Asian theater.",
    objectives: [
      "Identify and profile new EV entrants, micro-mobility disruptors, and component suppliers",
      "Assess supply chain integrity, battery sourcing compliance, and manufacturing scalability",
      "Track corporate mergers, technical joint ventures, and venture capital allocations"
    ],
    keyActivities: [
      "Global and regional intelligence scanning of automotive patents and homologation filings",
      "Evaluation of local assembly initiatives under the National Automotive Industry Development Policy",
      "Risk assessment matrix for emerging EV brands entering the domestic consumer market"
    ],
    proposedOutputs: [
      "EV-SURE Quarterly Competitive Intelligence Dossier",
      "Database of Emerging EV OEMs, Assemblers & Key Technical Partners",
      "Market Entry Threat & Opportunity Radar for Domestic Industry"
    ]
  },
  {
    id: "mobility-insight",
    number: "06",
    name: "MobilityInsight – Future Mobility Outlook",
    shortDescription: "Research on shared mobility, fleet electrification, ride-hailing, autonomous vehicles and Mobility-as-a-Service.",
    iconName: "Navigation",
    badge: "Smart Mobility",
    overview: "Exploration of systemic mobility paradigm shifts including digital ride-hailing fleet electrification, shared micro-mobility, route-optimization algorithms, and autonomous vehicle integration in high-density megacities.",
    objectives: [
      "Analyze operational economics and charging requirements of electrified shared fleets",
      "Examine Mobility-as-a-Service (MaaS) platforms and multi-modal transit connectivity in Dhaka",
      "Evaluate safety parameters, regulatory pathways, and sensor architectures for autonomous pilots"
    ],
    keyActivities: [
      "Fleet operations simulation and battery cycling modeling for 24/7 ride-hailing fleets",
      "Public transit integration surveys linking metro rail corridors with last-mile electric feeders",
      "Evaluation of connected vehicle (V2X) communication protocols and sensor arrays"
    ],
    proposedOutputs: [
      "Future Mobility Outlook: Urban Fleet Electrification Blueprint",
      "MaaS Integration Framework for Greater Dhaka Metropolitan Area",
      "V2X & Connected Vehicle Readiness Assessment Report"
    ]
  },
  {
    id: "mobility-energy-future",
    number: "07",
    name: "Mobility and Energy Future (MEF)",
    shortDescription: "Research on battery technology, energy demand, renewable integration, recycling and vehicle-to-grid opportunities.",
    iconName: "SunMedium",
    badge: "Clean Energy Integration",
    overview: "Bridging the electric mobility revolution with clean power generation, vehicle-to-grid (V2G) bidirectional feeding, battery second-life storage systems, and circular economy recycling pathways.",
    objectives: [
      "Model grid load curves and quantify the buffering potential of bidirectional V2G technology",
      "Design second-life battery energy storage systems (BESS) for industrial and telecommunication backups",
      "Establish sustainable closed-loop battery recycling protocols compliant with international standards"
    ],
    keyActivities: [
      "Grid integration simulations factoring in solar PV generation peaks and nighttime charging loads",
      "Laboratory testing of retired automotive battery cells for stationary storage viability",
      "Environmental impact assessment of hydrometallurgical vs pyrometallurgical recycling options"
    ],
    proposedOutputs: [
      "Bangladesh V2G Feasibility & Grid Resiliency Study",
      "Second-Life Battery Storage Engineering Blueprint for Telecom Towers",
      "National Circular Battery Economy & Safe Recycling Framework"
    ]
  },
  {
    id: "dealer-network-solutions",
    number: "08",
    name: "Dealer Network Solutions",
    shortDescription: "Automotive dealership intelligence, district-wise market potential, dealer network planning and EV after-sales services.",
    iconName: "Store",
    badge: "Retail & Ecosystem",
    overview: "Empowering automotive dealerships, service centers, and independent aftermarket workshops with geospatial intelligence, technician upskilling roadmaps, and EV-ready service bay transformations.",
    objectives: [
      "Assess district-wise vehicle penetration capacity and consumer purchasing power across 64 districts",
      "Formulate standardized workshop safety guidelines for high-voltage powertrain servicing",
      "Design sustainable spare parts distribution and digital inventory management frameworks"
    ],
    keyActivities: [
      "District demographic analysis mapping wealth concentration against automotive registrations",
      "Audit of existing workshop equipment, insulation safety tools, and technician certifications",
      "Formulation of aftermarket revenue models balancing declining ICE maintenance with EV diagnostics"
    ],
    proposedOutputs: [
      "District-Wise EV Commercial Potential & Dealer Footprint Atlas",
      "High-Voltage EV Service Workshop Transformation Manual",
      "Aftermarket Spare Parts & Diagnostic Equipment Roadmap"
    ]
  },
  {
    id: "planning-advisory",
    number: "09",
    name: "EV Planning Advisory Services",
    shortDescription: "EV market entry, investment feasibility, product launch, sales strategy and charging infrastructure advisory.",
    iconName: "Compass",
    badge: "Strategic Advisory",
    overview: "Bespoke strategic consulting for institutional investors, global automakers, industrial conglomerates, and municipal bodies planning investments in electric mobility infrastructure and assembly plants.",
    objectives: [
      "Deliver rigorous feasibility studies and market-entry roadmaps for multinational EV brands",
      "Advise financial institutions and multilateral lenders on green mobility financing risks and KPIs",
      "Assist public transport authorities in crafting fleet conversion and depot charging schedules"
    ],
    keyActivities: [
      "Corporate strategy workshops and bankable project feasibility modeling",
      "Regulatory compliance advisory covering homologation, tax tariffs, and safety standards",
      "Design of corporate green transition master plans for industrial logistics fleets"
    ],
    proposedOutputs: [
      "Tailored Market-Entry Strategy Dossiers for Automakers & Tier-1 Suppliers",
      "Bankable Project Finance Memorandums for Fleet & Charging Deployments",
      "Executive Briefings for Policy Makers and Corporate Boards"
    ]
  },
  {
    id: "market-demand-tracker",
    number: "10",
    name: "MarketInsight & Global Auto Demand Tracker",
    shortDescription: "Automotive registration, sales, imports, exports, brand performance and vehicle demand tracking.",
    iconName: "Globe",
    badge: "Macro Automotive Data",
    overview: "Continuous monitoring of macro automotive metrics connecting global automotive trade flows, regional tariff shifts, raw material commodities (Lithium, Nickel, Cobalt), and domestic vehicle registration trends.",
    objectives: [
      "Maintain a centralized intelligence registry of vehicle import volumes, custom declarations, and sales",
      "Benchmark domestic automotive trends against regional peers across ASEAN and South Asia",
      "Monitor global critical mineral price volatility and its cascading impact on battery pack pricing"
    ],
    keyActivities: [
      "Systematic trade data synthesis and import declaration categorization",
      "Global automotive industry tracking via peer research partnerships and trade portals",
      "Predictive modeling of vehicle retail prices relative to international supply chain bottlenecks"
    ],
    proposedOutputs: [
      "Bi-annual Global & Bangladesh Auto Demand Intelligence Almanac",
      "Critical Battery Raw Material Price Watch Bulletin",
      "Interactive Automotive Intelligence Dashboard (Proposed Module)"
    ]
  }
];
