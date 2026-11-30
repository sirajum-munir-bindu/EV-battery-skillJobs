export interface ExperienceItem {
  role: string;
  organization: string;
  domain: string;
}

export interface ConsultancyService {
  title: string;
  description: string;
}

export interface CertificationCategory {
  category: string;
  items: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  organization: string;
  portrait: string;
  phone?: string;
  location?: string;
  shortBio: string;
  fullBio: string;
  consultancyProposition?: string;
  consultancyServices?: ConsultancyService[];
  expertise: string[];
  coreInterests?: string[];
  experienceList?: ExperienceItem[];
  experience: string[];
  academicQualifications?: string[];
  certifications?: CertificationCategory[];
  startupAndTrackRecord?: {
    ventureScaling: string;
    internationalProjects: string;
  };
  contributions: string[];
  linkedin: string;
  email: string;
  cvPdfUrl?: string;
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "lead-research-director",
    name: "MD. MONWARUL ISLAM",
    designation: "EV Technology & Renewable Energy Consultant | Head of Business & Industrial Linkage | Industry-Academia Integration Expert",
    organization: "SkillJobs–Daffodil Initiative / DIU",
    portrait: "/monwarul-islam.jpg",
    phone: "+880 1711-873558",
    location: "Dhaka, Bangladesh",
    shortBio: "Business & technology leader spanning electric vehicles (EVs), renewable energy, automotive solutions, vehicle modification, and applied R&D.",
    fullBio: "Business and technology leader with cross-sector experience spanning electric vehicles (EVs), renewable energy, automotive solutions, vehicle modification, and applied research & development (R&D). Has worked with automotive and mobility enterprises, EV and solar-energy initiatives, and higher-education institutions to drive technology-led projects, industry collaboration, and practical innovation.",
    consultancyProposition: "Supporting automotive brands, EV startups, energy enterprises, and academic institutions with EV charging infrastructure advisory, automotive R&D, business development, and EV & renewable-energy workforce programs.",
    consultancyServices: [
      {
        title: "1. EV Systems & Charging Advisory",
        description: "Technical and commercial consulting on electric vehicles (EVs), EV charging infrastructure, electric mobility, and mechatronics."
      },
      {
        title: "2. Automotive R&D & Modification",
        description: "Applied R&D, vehicle design, vehicle modification, and automotive product development for emerging mobility and EV ventures."
      },
      {
        title: "3. Renewable & Solar Energy Solutions",
        description: "Strategic advisory on solar power applications, renewable-energy integration, and sustainable energy business development."
      },
      {
        title: "4. EV & Renewable Academy Initiatives",
        description: "Skills development program design, industry-academia integration, and technical academy setup for EV and renewable talent."
      }
    ],
    coreInterests: [
      "EV Systems & Mobility: EV systems, electric mobility, charging solutions, and mechatronics.",
      "Automotive Engineering & R&D: Automotive technology, vehicle design, modification, and product R&D.",
      "Renewable Energy & Solar: Solar power and sustainable energy applications.",
      "Industry-Academia Collaboration: Applied R&D, business development, head hunting, and technical consulting."
    ],
    experienceList: [
      {
        role: "Leadership / Business Development",
        organization: "Skill Jobs / EV & Renewable Academy",
        domain: "EV & renewable-energy skills & academy initiatives"
      },
      {
        role: "Head of Business & Industrial Linkage",
        organization: "Daffodil International University (CDC), Mobility and EV RnD center",
        domain: "Industry-academia integration & talent linkage"
      },
      {
        role: "Consultant",
        organization: "Noor Autos – BYD, Uttara",
        domain: "EV retail, brand & automotive consultancy"
      },
      {
        role: "Head of R&D",
        organization: "AutoBD",
        domain: "Automotive R&D, vehicle modification & product dev."
      },
      {
        role: "Automotive Business Engagement",
        organization: "Changan Motors / Deepal",
        domain: "EV & automotive business development"
      },
      {
        role: "Automotive / Agency Engagement",
        organization: "R.M. Group",
        domain: "Automotive business & agency operations"
      },
      {
        role: "Chief Operating Officer (COO)",
        organization: "JADROO Power",
        domain: "Power & energy operations"
      },
      {
        role: "Former COO",
        organization: "Edison Foundation and Safara under Edison Group",
        domain: "100+ clients (solar, IT, agro, healthcare); GIZ, World Bank & IFC projects"
      },
      {
        role: "R&D / Project Engagement",
        organization: "Canadian University of Bangladesh/Unique, Nebras Quatar, SFIFL",
        domain: "Applied R&D & industry-academia collaboration"
      },
      {
        role: "Additional Chief Investment Officer",
        organization: "Dulles Global Co., USA (Bangladesh Branch)",
        domain: "Investment strategy and business development"
      },
      {
        role: "Project Engagement as expert",
        organization: "Unique Meghna Ghat Power Ltd. / Nebras Power Project",
        domain: "Power-sector project engagement under the leadership of Mr. Chowdhury Nafiz Sarafat"
      },
      {
        role: "Head of Market Research",
        organization: "DIKE Automobile, Tech Group china (BYD, Changon, Deepal, Mitshibishi, GAC, Cherry, Ford / Spearhead RH Limited on behalf of Chongqing Dike Automobile Co. Ltd)",
        domain: "Market research & market analysis: Car, EV, commercial vehicle, truck, 2-wheeler, 3-wheeler & 4-wheeler"
      }
    ],
    academicQualifications: [
      "Enrolled – Master of Engineering (Sustainable Energy and Renewable Engineering) | Kasetsart University, Thailand",
      "Master of Economics | University of Dhaka (DU) / under Dhaka School of Economics",
      "Bachelor of Business Administration (BBA) | CSJMU University (Kanpur University), India"
    ],
    startupAndTrackRecord: {
      ventureScaling: "Operated startups serving 100+ clients across solar, IT, digital marketing, agro machinery, poultry, and healthcare sectors.",
      internationalProjects: "Managed strategic projects involving GIZ, the World Bank, and IFC alongside industry-academia R&D partnerships."
    },
    expertise: [
      "EV Charging Infrastructure & Systems Advisory",
      "Automotive R&D, Modification & Homologation",
      "Renewable Energy & Solar Integration",
      "EV & Renewable Academy Architecture",
      "Industry-Academia Integration & Talent Linkage",
      "Automotive Market Intelligence (2W, 3W, 4W & Commercial)"
    ],
    experience: [
      "Head of Business & Industrial Linkage at Daffodil International University (CDC), Mobility and EV RnD center",
      "Leadership & Business Development at Skill Jobs / EV & Renewable Academy",
      "Consultant for Noor Autos – BYD Uttara, Changan Motors / Deepal, and R.M. Group",
      "Head of Market Research for DIKE Automobile Tech Group China (BYD, Changon, Deepal, Mitsubishi, GAC, Chery, Ford)",
      "Chief Operating Officer (COO) at JADROO Power, Former COO at Edison Foundation & Safara (Edison Group)",
      "Project Expert for Unique Meghna Ghat Power Ltd. / Nebras Power Project"
    ],
    contributions: [
      "Spearheading the SkillJobs–Daffodil Mobility Intelligence & EV R&D Centre initiative",
      "Formulating national EV & renewable academy skills certification tracks",
      "Structuring industry-academia linkages bridging global automotive OEMs with local research testbeds",
      "Directing vehicle modification, solar canopy charging, and mechatronics innovation pipelines"
    ],
    linkedin: "https://www.linkedin.com",
    email: "ril@daffodilvarsity.edu.bd"
  },
  {
    id: "operations-director-gist",
    name: "SHAHANUR ALOM ZIBON",
    designation: "Head of Operations, Skill Jobs (Daffodil Group) | Vice Principal, Greenery Institute of Science & Technology (GIST)",
    organization: "Skill Jobs / GIST (Daffodil Group)",
    portrait: "/shahanur-alom-zibon.jpg",
    phone: "+880 1717-736849",
    location: "Dhaka, Bangladesh",
    shortBio: "Operations, business development, and workforce-strategy leader with 13+ years of experience across corporate operations, talent acquisition, engineering systems, and green energy training.",
    fullBio: "Operations, business development, and workforce-strategy leader with 13+ years of experience across corporate operations, talent acquisition, engineering systems, and green energy training. Combines an Electronics & Communication Engineering (ECE) foundation, an MBA in MIS, and an MA in International Relations with executive leadership at Skill Jobs (Daffodil Group) and Greenery Institute of Science & Technology (GIST).",
    consultancyProposition: "Partnering with renewable energy enterprises, EV charging & solar EPC companies, and technical institutions to build industry-integrated training programs, practical labs, corporate talent pipelines, and scalable operations.",
    consultancyServices: [
      {
        title: "1. Green Energy & EV Workforce Development",
        description: "Designing and operating industry-focused training programs in Solar PV, EV Charging Technology, and HVAC/MEP systems."
      },
      {
        title: "2. Institutional Setup & Lab Operations",
        description: "Planning practical laboratory infrastructure, affiliation/certification readiness, and operational workflows for technical institutes."
      },
      {
        title: "3. Corporate Talent & Industrial Linkage",
        description: "Full-cycle technical talent sourcing, executive search, campus-to-corporate placement, and employer partnerships."
      },
      {
        title: "4. Business Operations & Growth Strategy",
        description: "End-to-end operational management, CRM/Odoo pipeline setup, B2B proposals, and revenue-driven execution."
      }
    ],
    coreInterests: [
      "Green Energy & EV Training Operations: Solar PV & EV Charger program execution, lab coordination, and manpower readiness.",
      "Engineering & Security Systems: ECE foundation, access control, surveillance, and fire detection systems.",
      "Talent Acquisition & HR Solutions: Executive search, technical recruitment, ATS/CRM workflows, and career counseling.",
      "Business & Stakeholder Management: Corporate affairs, B2B proposals, university linkage, and Chakri Mela job fairs."
    ],
    experienceList: [
      {
        role: "Head of Operations (Oct 2020 – Present)",
        organization: "Skill Jobs (Daffodil Group)",
        domain: "Promoted Oct 2026; leads operations, corporate training, B2B HR & Chakri Mela"
      },
      {
        role: "Vice Principal (2026 – Present)",
        organization: "Greenery Institute of Science & Technology (GIST)",
        domain: "Oversees academic operations, Solar PV & EV Charger training, lab setup & partnerships"
      },
      {
        role: "Training Dev. Executive (Jan 2018 – Mar 2020)",
        organization: "Rosetta Technologies",
        domain: "Curriculum design, practical Access Control training & student consultancy"
      },
      {
        role: "Sr. Support Engineer (Dec 2013 – Nov 2016)",
        organization: "e-Solution, Rampura",
        domain: "Access control, surveillance & fire detection systems, dealer channels & R&D"
      }
    ],
    academicQualifications: [
      "Enrolled – M.Eng. in Sustainable Energy and Renewable Engineering | Kasetsart University, Thailand",
      "MA in International Relations | Jahangirnagar University (CGPA: 3.79/4.00, 2024)",
      "MBA in Management Information Systems (MIS) | Daffodil International University (CGPA: 3.81/4.00, 2018)",
      "B.Sc. (Hons.) in Electronics & Communication Engineering (ECE) | National University (1st Class, 65%, 2012)"
    ],
    certifications: [
      {
        category: "Technical & International Training",
        items: [
          "CCNA (New Horizons)",
          "ACTAtek Certified Access Control Professional (Singapore)",
          "Chinese Language & Cultural Studies (SIAS International University, China)"
        ]
      },
      {
        category: "Leadership & Employability",
        items: [
          "Professional Skill Development & Employability Skill Development (Daffodil Education Network, 2022)",
          "I Can Express My Thoughts (Daffodil Institute of Language)"
        ]
      }
    ],
    expertise: [
      "Green Energy & EV Workforce Development",
      "Institutional Setup & Practical Lab Operations",
      "Corporate Talent Acquisition & Industrial Linkage",
      "Business Operations & CRM/Odoo Architecture",
      "Engineering & Access Control Security Systems",
      "Stakeholder Management & Chakri Mela Job Fairs"
    ],
    experience: [
      "Head of Operations at Skill Jobs (Daffodil Group)",
      "Vice Principal at Greenery Institute of Science & Technology (GIST)",
      "Training Development Executive at Rosetta Technologies",
      "Senior Support Engineer at e-Solution, Rampura"
    ],
    contributions: [
      "Leading operational deployment and green energy workforce initiatives for Skill Jobs & GIST",
      "Architecting industry-aligned training programs in Solar PV and EV Charging Technology",
      "Developing institutional lab infrastructure and certification frameworks for technical institutes",
      "Driving corporate talent placement and strategic B2B university-industry linkages"
    ],
    linkedin: "https://www.linkedin.com/in/shahanur-alom-zibon",
    email: "shahanursaj629@gmail.com",
    cvPdfUrl: "/shahanur-alom-zibon-cv.pdf"
  }
];
