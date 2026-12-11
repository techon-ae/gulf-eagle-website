/**
 * Builds src/content/projects.seed.json from:
 *   - docs/brochure-projects.csv (80-row projects list, brochure pages 38-39)
 *   - the curated photo projects below (brochure pages 12-37; titles and
 *     owners come from the printed captions on those pages)
 * Run with: npm run seed:build
 */
import fs from "node:fs/promises";
import path from "node:path";

export type ProjectCategory =
  | "tower"
  | "villa"
  | "steel-k-span"
  | "military"
  | "civil"
  | "infrastructure"
  | "maintenance"
  | "industrial"
  | "mep";

export type SeedProject = {
  title: string;
  slug: string;
  status: "completed" | "ongoing";
  category: ProjectCategory;
  client?: string;
  consultant?: string;
  location?: string;
  startYear?: number;
  endYear?: number;
  valueAed?: number;
  projectNo?: string;
  shortDescription: string;
  details?: string;
  cover?: string; // image registry key
  gallery: string[];
  featured: boolean;
  published: boolean;
  sourceNote: string;
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

const titleCase = (s: string) =>
  s
    .toLowerCase()
    .replace(/\b([a-z])/g, (m) => m.toUpperCase())
    .replace(/'([A-Z])\b/g, (m) => m.toLowerCase())
    .replace(/(?!^)\b(Of|And|For|The|At|In|To|On)\b/g, (m) => m.toLowerCase())
    .replace(/\b(Uae|Soc|Zmc|Hq|Adcom|Adnoc|Ndc|Cnia|Pgc|Rak|Gats|Rg|Ors|Or'S|Dims|Bld|Ab)\b/gi, (m) =>
      m.toUpperCase().replace("OR'S", "OR's"),
    );

function categorize(title: string): ProjectCategory {
  const t = title.toLowerCase();
  if (/maint/.test(t)) return "maintenance";
  if (/k-?\s?span|steel|hanger|hangar|shed/.test(t)) return "steel-k-span";
  if (/villa|chalet/.test(t)) return "villa";
  if (/tower|apartment|commercial|residential building|hotel/.test(t)) return "tower";
  if (/road|fencing|swimming|sewer/.test(t)) return "infrastructure";
  if (/factory|plant|workshop|ware ?house|stores|industr/.test(t)) return "industrial";
  if (/military|armed|shooting|squadron|regiment|infantry|border|air ?force|camp|soc|range/.test(t))
    return "military";
  return "civil";
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  for (const line of text.replace(/^﻿/, "").trim().split(/\r?\n/)) {
    const out: string[] = [];
    let cur = "";
    let q = false;
    for (const ch of line) {
      if (ch === '"') q = !q;
      else if (ch === "," && !q) {
        out.push(cur);
        cur = "";
      } else cur += ch;
    }
    out.push(cur);
    rows.push(out.map((s) => s.trim()));
  }
  return rows;
}

const curated: SeedProject[] = [
  {
    title: "Commercial Building, Furnished Apartments Tower",
    slug: "furnished-apartments-tower-al-nahyan-abu-dhabi",
    status: "completed",
    category: "tower",
    client: "Saeed Al-Neyadi",
    consultant: "Syrconsultant Consulting Engineers",
    location: "Al Nahyan, Abu Dhabi",
    endYear: 2011,
    projectNo: "1040",
    shortDescription: "Ground plus 3 basements and 12 typical floors of furnished apartments in Al Nahyan, Abu Dhabi.",
    cover: "projects-residential-tower-al-nahyan-abu-dhabi-01",
    gallery: ["projects-residential-tower-al-nahyan-abu-dhabi-01"],
    featured: true,
    published: true,
    sourceNote: "Brochure p12 caption + projects list p39",
  },
  {
    title: "Commercial Building, Residential Tower",
    slug: "residential-tower-al-nahyan-abu-dhabi",
    status: "completed",
    category: "tower",
    client: "Salem Al-Kaabi",
    consultant: "Adnan Saffarini Engineering Consultants",
    location: "Al Nahyan, Abu Dhabi",
    endYear: 2011,
    projectNo: "1040",
    shortDescription: "Residential tower with 4 basements, ground floor and 12 typical floors in Al Nahyan, Abu Dhabi.",
    cover: "projects-residential-tower-al-nahyan-abu-dhabi-02",
    gallery: ["projects-residential-tower-al-nahyan-abu-dhabi-02"],
    featured: true,
    published: true,
    sourceNote: "Brochure p14 caption + projects list p39 (owner printed as Sultan Hilal Al Kaabi on p14)",
  },
  {
    title: "Commercial Residential Building, Musaffah",
    slug: "commercial-residential-building-musaffah-abu-dhabi",
    status: "completed",
    category: "tower",
    client: "Khalfan Al Mansouri",
    consultant: "Beirut Engineering Consultancy Bureau",
    location: "Musaffah, Abu Dhabi",
    endYear: 2010,
    projectNo: "PR-1035",
    shortDescription: "Ground, mezzanine and 7 typical floors of commercial and residential space in Musaffah.",
    cover: "projects-commercial-building-musaffah-abu-dhabi-01",
    gallery: ["projects-commercial-building-musaffah-abu-dhabi-01"],
    featured: true,
    published: true,
    sourceNote: "Brochure p15 caption + projects list p39",
  },
  {
    title: "Office and Residential Tower, Abu Dhabi",
    slug: "office-residential-tower-abu-dhabi",
    status: "completed",
    category: "tower",
    consultant: "Beirut Engineering Consultancy Bureau",
    location: "Abu Dhabi",
    shortDescription: "High-rise tower with 4 basements, mezzanine, 12 typical floors and roof in Abu Dhabi.",
    cover: "projects-office-tower-abu-dhabi-01",
    gallery: ["projects-office-tower-abu-dhabi-01"],
    featured: true,
    published: true,
    sourceNote: "Brochure p13 caption (owner name not legible)",
  },
  {
    title: "Residential Tower, Abu Dhabi",
    slug: "residential-tower-abu-dhabi",
    status: "completed",
    category: "tower",
    client: "Private",
    location: "Abu Dhabi",
    shortDescription: "White high-rise residential tower built for a private owner in Abu Dhabi.",
    cover: "projects-residential-tower-abu-dhabi-03",
    gallery: ["projects-residential-tower-abu-dhabi-03"],
    featured: false,
    published: true,
    sourceNote: "Brochure p16 caption",
  },
  {
    title: "Commercial Villas Compound, Khalifa City A",
    slug: "commercial-villas-compound-khalifa-city-a",
    status: "completed",
    category: "villa",
    client: "Shamma Al-Mazroui",
    consultant: "Alain Durand-Henriot Architects",
    location: "Khalifa City A, Abu Dhabi",
    endYear: 2010,
    projectNo: "PV-2022",
    shortDescription: "Compound of 6 commercial villas in Khalifa City A, Abu Dhabi.",
    cover: "projects-villa-compound-khalifa-city-abu-dhabi-01",
    gallery: ["projects-villa-compound-khalifa-city-abu-dhabi-01", "projects-residential-villas-abu-dhabi-02"],
    featured: true,
    published: true,
    sourceNote: "Brochure p18 caption + projects list p39. Cover may be a render: confirm.",
  },
  {
    title: "Villa Compound, Khalifa City A",
    slug: "villa-compound-khalifa-city-a",
    status: "completed",
    category: "villa",
    client: "Al Hashemi family",
    consultant: "Beirut Engineering Consultancy Bureau",
    location: "Khalifa City A, Abu Dhabi",
    shortDescription: "Private villa compound with boundary walls and garages in Khalifa City A.",
    cover: "projects-villa-compound-khalifa-city-abu-dhabi-02",
    gallery: [
      "projects-villa-compound-khalifa-city-abu-dhabi-02",
      "projects-villa-compound-khalifa-city-abu-dhabi-03",
      "projects-residential-villa-abu-dhabi-03",
      "projects-residential-villas-abu-dhabi-01",
      "projects-residential-villas-abu-dhabi-04",
    ],
    featured: true,
    published: true,
    sourceNote: "Brochure p19-23 captions (Al Hashemi; matches PV-2020/PV-2021 in the list)",
  },
  {
    title: "Luxury Villa Project",
    slug: "luxury-villa-project-abu-dhabi",
    status: "completed",
    category: "villa",
    client: "VIP (private)",
    location: "Abu Dhabi",
    shortDescription: "Specialised construction and luxury interiors for a private VIP villa.",
    cover: "projects-luxury-villa-interior-abu-dhabi-01",
    gallery: ["projects-luxury-villa-interior-abu-dhabi-01", "projects-luxury-villa-interior-abu-dhabi-02"],
    featured: false,
    published: true,
    sourceNote: "Brochure p26-27 captions",
  },
  {
    title: "K-Span Car Sheds, Abu Dhabi",
    slug: "k-span-car-sheds-abu-dhabi",
    status: "completed",
    category: "steel-k-span",
    location: "Abu Dhabi",
    shortDescription: "K-Span arched steel car sheds and covered parking structures across Abu Dhabi.",
    cover: "projects-k-span-car-sheds-abu-dhabi-01",
    gallery: ["projects-k-span-car-sheds-abu-dhabi-01", "projects-k-span-covered-parking-abu-dhabi-02"],
    featured: true,
    published: true,
    sourceNote: "Brochure p34-35",
  },
  {
    title: "K-Span Sheds and Hangars for the Armed Forces",
    slug: "k-span-sheds-hangars-armed-forces",
    status: "completed",
    category: "military",
    client: "CMW",
    consultant: "Directorate of Military Works",
    location: "Various, UAE",
    endYear: 2003,
    projectNo: "MW-1118,1892",
    shortDescription: "Fabrication and construction of K-Span sheds and hangars at military sites across the UAE.",
    cover: "projects-military-k-span-shelters-01",
    gallery: ["projects-military-k-span-shelters-01", "projects-k-span-construction-01"],
    featured: true,
    published: true,
    sourceNote: "Brochure p32-33 photos + projects list p38",
  },
  {
    title: "Steel Structure Hangars and Service Buildings",
    slug: "steel-structure-hangars-service-buildings-musaffah",
    status: "completed",
    category: "steel-k-span",
    client: "MOPA",
    consultant: "Ministry of Presidential Affairs",
    location: "Musaffah, Abu Dhabi",
    endYear: 2008,
    projectNo: "PR-1030",
    shortDescription: "Steel structure hangars and service buildings, designed and fabricated in-house.",
    cover: "services-metal-structure-arched-steel-building",
    gallery: [
      "services-metal-structure-arched-steel-building",
      "services-metal-structure-steel-frame",
      "services-metal-structure-warehouse-interior",
    ],
    featured: false,
    published: true,
    sourceNote: "Brochure p28-29 photos are generic steel-structure examples; linked to PR-1030 by category only. Confirm.",
  },
];

async function main() {
  const csv = parseCsv(await fs.readFile(path.join(process.cwd(), "docs/brochure-projects.csv"), "utf8"));
  const [, ...rows] = csv;
  const curatedNos = new Set(curated.map((c) => `${c.projectNo}|${c.endYear}|${c.client}`));
  const used = new Set(curated.map((c) => c.slug));

  const fromList: SeedProject[] = [];
  for (const [projectNo, year, title, location, client, consultant, value] of rows) {
    if (curatedNos.has(`${projectNo}|${Number(year)}|${client}`)) continue;
    const t = titleCase(title);
    let slug = slugify(`${t} ${location || ""} ${year}`);
    while (used.has(slug)) slug += "-2";
    used.add(slug);
    const v = Number(value.replace(/[^0-9.]/g, ""));
    fromList.push({
      title: t,
      slug,
      status: "completed",
      category: categorize(title),
      client: client || undefined,
      consultant: consultant || undefined,
      location: location ? titleCase(location) : undefined,
      endYear: Number(year) || undefined,
      valueAed: Number.isFinite(v) && v > 1000 ? v : undefined,
      projectNo,
      shortDescription: `${t}${location ? `, ${titleCase(location)}` : ""}.`,
      gallery: [],
      featured: false,
      published: true,
      sourceNote: "Brochure projects list p38-39",
    });
  }

  const all = [...curated, ...fromList];
  await fs.writeFile(
    path.join(process.cwd(), "src/content/projects.seed.json"),
    JSON.stringify(all, null, 2) + "\n",
  );
  console.log(`${all.length} projects (${curated.length} with photos).`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
