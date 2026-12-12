/**
 * Page copy. Rewritten from gecgulf.com and the official GEC brochure
 * (docs/CONTENT-AUDIT.md). Facts are kept; wording is tightened for the web.
 */
import type { ImageKey } from "@/lib/images.generated";

export const home = {
  heroTitle: ["Building excellence", "One project at a time"],
  heroIntro:
    "Gulf Eagle Contracting is a privately owned, full-service UAE contractor delivering towers, villa compounds, steel and K-Span structures, military facilities and MEP works across Abu Dhabi and the Emirates since 1994.",
  heroImage: "brand-gec-cover-towers-abu-dhabi" as ImageKey,
  about:
    "Founded in 1994, GULF EAGLE CONTRACTING began with military works, building barracks, officers' accommodation and base infrastructure across the UAE, and grew into one of the country's largest private-classification firms in building construction, MEP, roads and infrastructure.",
  expertiseTitle: ["Our expertise in", "core construction"],
  projectsTitle: ["Proven results across", "the United Arab Emirates"],
  whyTitle: "Why clients trust GULF EAGLE CONTRACTING CO.?",
  whyIntro:
    "Three decades of delivery for military, government and private clients, backed by a documented quality system, in-house steel, caravan and carpentry facilities, and a safety culture that targets zero lost hours to injuries.",
  why: [
    {
      title: "30+ years of construction experience",
      body: "Established in 1994 and registered with government departments and the private sector, with projects delivered across Abu Dhabi, Al Ain and the Northern Emirates.",
    },
    {
      title: "On-time and on-budget execution",
      body: "Complex projects delivered on schedule and within budget, from design and planning through execution, monitoring and handover.",
    },
    {
      title: "Documented quality management",
      body: "A documented quality management system with internal audits and bi-annual management reviews, applied on every site and in every office.",
    },
    {
      title: "In-house fabrication facilities",
      body: "Our own steel structure, K-Span, caravan and carpentry facilities in Musaffah give us control over quality, cost and lead times.",
    },
  ],
  contactTitle: "Let's build something great together!",
  contactIntro: "Get in touch with us for a consultation or quote on your next project.",
};

export const about = {
  profile: [
    "Gulf Eagle Contracting Co. LLC is a privately owned, full-service local contractor established in 1994. We work in all types of construction across the United Arab Emirates.",
    "In our early years most of our work came from military clients: barracks, officers' accommodation and the infrastructure of military bases across the UAE. We then began working with private clients on commercial towers, villa compounds and hotels.",
    "Today GEC is one of the largest private-classification firms in the UAE for building construction, MEP, roads and infrastructure. We are known for timely results, honest self-assessment and client satisfaction, and we grow by earning repeat business.",
  ],
  mission:
    "To build excellence through partnership with our clients, consultants and the government, delivering to the highest quality and safety standards, on time and within budget.",
  missionMore:
    "Our success is rooted in continuous investment in innovation, technology, equipment and technical improvement. We are dedicated to giving our employees rewarding careers and growth, and we are devoted to their safety, health, job security and family welfare.",
  principles: [
    {
      title: "Strength and stability",
      body: "Our management is dedicated to its people. Staff are developed and promoted from within, and their average years with the company set a high standard for the industry. We have grown as a general building contractor purely through that growth.",
    },
    {
      title: "Service delivery",
      body: "We offer a wide range of construction delivery options. Our project managers are cross-trained in all construction services and can be called on at any stage of a project to support decisions.",
    },
    {
      title: "Philosophy",
      body: "Since the start we have aimed for the highest level of service in design and construction: meeting legal and regulatory requirements, delivering to each contract's specifications and timeframe, and reviewing our policy, objectives and targets.",
    },
    {
      title: "Scope of work",
      body: "Our quality management system covers construction, electromechanical and steel structure services. It is there to meet client and regulatory requirements consistently and to keep improving.",
    },
    {
      title: "Dedication",
      body: "Our people are the reason for our reputation in the UAE and our list of clients. Our rule of conduct since the beginning has been to stay cost-efficient and reliable.",
    },
    {
      title: "Strategic planning",
      body: "We can adapt and respond quickly to demanding markets. Infrastructure has been a catalyst for development that improves life in the UAE, and we play our part in changing its landscape.",
    },
    {
      title: "Specialised construction",
      body: "A broad range of specialist services gives depth to our construction management, supporting quality, continuity and efficiency on every project.",
    },
  ],
  values: [
    "Integrity",
    "Customer satisfaction",
    "Building partnerships",
    "Ethical and professional construction services",
    "Sustained effort to add value for our customers",
  ],
  sectors: [
    "Governmental",
    "Military",
    "Commercial",
    "Residential",
    "Retail",
    "Corporate & Institutional",
    "Educational",
    "Mixed Use",
    "Sports",
    "Industrial",
    "Heritage, Cultural & Religious",
    "Special Assignments",
  ],
  facilities: [
    {
      title: "In-house carpentry facility",
      body: "A large carpentry workshop in Musaffah, Abu Dhabi, able to handle joinery for projects of any size.",
      image: "about-carpentry-workshop-musaffah-01" as ImageKey,
    },
    {
      title: "Steel and K-Span fabrication",
      body: "In-house design and fabrication of steel structures, K-Span and Super-Span buildings.",
      image: "services-metal-structure-steel-frame" as ImageKey,
    },
    {
      title: "Caravan manufacturing",
      body: "Fire-rated caravans and porta cabins built to local regulations in our own factory.",
      image: "services-caravans-two-storey-cabins" as ImageKey,
    },
  ],
};

export const quality = {
  qualityPolicy: [
    "Gulf Eagle Contracting provides construction engineering solutions: design, engineering, procurement, construction and commissioning of civil, mechanical, electrical and instrumentation projects, including steel structures and piping fabrication and installation, for military, commercial, government and private clients.",
    "We make sure every project is executed in line with its contract specifications, drawings and schedule, and in full compliance with legal requirements.",
    "Our quality management system is documented. It is maintained through internal audits and reviewed by management twice a year so that it stays effective and keeps improving.",
    "This policy is communicated to every employee and displayed in our offices and on our sites.",
  ],
  safetyPolicy: [
    "We target zero lost hours to injuries.",
    "Every accident and near miss is investigated so the cause is removed, not just recorded.",
    "All new employees receive safety induction training before starting work, and training continues throughout their employment.",
    "Safety is a line-management responsibility: every supervisor is accountable for the people and the work under their control.",
    "This policy is reviewed every year and displayed in our offices and on our sites.",
  ],
};

export const chairman = {
  name: "Ali Al Dhaheri",
  role: "Managing Director",
  message: [
    "Gulf Eagle Contracting was formed in 1994 as a leading construction company with solid expertise in all types of construction, operating in Abu Dhabi and Al Ain, United Arab Emirates.",
    "Since then the company has been registered with government departments, the private sector and executed tens of projects, earning a reputation for good workmanship and total client satisfaction.",
    "We look forward to building good business relationships with all our valued clients, and we continue to deliver excellent quality, every time.",
  ],
};

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: "civil" | "metal" | "caravan" | "mep";
  image: ImageKey;
  gallery: ImageKey[];
  intro: string[];
  lists?: { title: string; items: string[] }[];
};

export const services: Service[] = [
  {
    slug: "civil-construction",
    title: "Civil Construction",
    short: "Towers, villa compounds, military facilities and infrastructure, delivered on time and within budget.",
    icon: "civil",
    image: "site-service-civil-construction",
    gallery: [
      "projects-office-tower-abu-dhabi-01",
      "projects-commercial-building-musaffah-abu-dhabi-01",
      "projects-villa-compound-khalifa-city-abu-dhabi-02",
      "services-civil-construction-site",
    ],
    intro: [
      "We deliver complex construction projects on time and within budget. Our team converts designs into finished buildings, supported by our own heavy equipment fleet.",
      "We apply lean construction methods and energy-efficient engineering to reduce waste and running costs, from high-rise towers and villa compounds to military camps, roads and infrastructure.",
    ],
    lists: [
      {
        title: "What we build",
        items: [
          "Tower buildings",
          "Residential and commercial buildings",
          "Villa compounds and hotels",
          "Luxury villa interiors",
          "Military camps and structures",
          "Protective structures",
          "Roads, streets and related works",
          "Sewerage and storm water networks",
        ],
      },
    ],
  },
  {
    slug: "metal-structure",
    title: "Metal Structure",
    short: "Steel structures, K-Span and Super-Span buildings designed and fabricated in-house.",
    icon: "metal",
    image: "site-service-metal-workshop",
    gallery: [
      "services-metal-structure-steel-frame",
      "services-metal-structure-warehouse-interior",
      "projects-k-span-car-sheds-abu-dhabi-01",
      "projects-k-span-construction-01",
    ],
    intro: [
      "For more than a decade we have designed and built steel structures, and we are known for our K-Span and Super-Span arched buildings.",
      "Our in-house design and fabrication facility serves military barracks and officers' accommodation, aircraft hangars, food storage sheds, shopping centres and sports complexes.",
    ],
    lists: [
      {
        title: "K-Span construction system",
        items: [
          "Fast and durable",
          "Low cost",
          "Built on site without trusses",
          "100% waterproof",
          "Simple and versatile",
        ],
      },
      {
        title: "Steel structure buildings",
        items: [
          "Super-Span hangars",
          "Roofing",
          "GI coil with insulation",
          "Aluminium sandwich panels",
          "Concrete foundations and slabs",
        ],
      },
    ],
  },
  {
    slug: "caravans-manufacturing",
    title: "Caravans Manufacturing",
    short: "Fire-rated caravans, porta cabins and complete site camps built in our own factory.",
    icon: "caravan",
    image: "site-service-caravan",
    gallery: [
      "services-caravans-mobile-house-transport",
      "services-caravans-two-storey-cabins",
      "services-caravans-wooden-cabin",
      "services-caravans-manufacturing-yard",
    ],
    intro: [
      "We manufacture fire-rated, fully customised caravans and porta cabins that meet local regulations, in a factory owned and run by Gulf Eagle Contracting.",
      "Our units serve as site offices and staff accommodation. We also build complete camps, including internal roads, flood lighting, assembly points, mess halls and recreation areas.",
    ],
    lists: [
      {
        title: "Mobile houses and porta cabins",
        items: [
          "Suitable for any application",
          "Modular concept",
          "Fire-rated materials",
          "Thermal-resistant (R-value) construction",
          "A long-term investment",
        ],
      },
    ],
  },
  {
    slug: "mep-services",
    title: "MEP Services",
    short: "Electrical, plumbing, air-conditioning and fire protection, from design to handover.",
    icon: "mep",
    image: "site-service-mep-parking",
    gallery: [],
    intro: [
      "If you want something done the right way, it takes the right team. Our MEP division is organised to take each project from design and planning through execution and monitoring to handover and close-out.",
    ],
    lists: [
      {
        title: "Our expertise",
        items: [
          "Electrical works",
          "Plumbing works",
          "Air-conditioning",
          "Fire protection",
          "General maintenance",
        ],
      },
      {
        title: "How the division works",
        items: [
          "Design and planning",
          "Execution",
          "Monitoring",
          "Handing over and closing the project",
        ],
      },
      {
        title: "What our team brings",
        items: [
          "Inspiring leadership",
          "Influencing stakeholders",
          "Effective decisions under pressure",
          "Strong observation skills",
          "Awareness of the surroundings",
          "Good communication",
          "Inter-departmental and inter-organisational coordination",
          "Workload and time management",
        ],
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
