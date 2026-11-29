export interface ExperienceItem {
  role: string;
  organization: string;
  domain: string;
}

export interface ConsultancyService {
  title: string;
  description: string;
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
  startupAndTrackRecord?: {
    ventureScaling: string;
    internationalProjects: string;
  };
  contributions: string[];
  linkedin: string;
  email: string;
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
  }
];
