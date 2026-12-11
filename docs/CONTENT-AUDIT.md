# gecgulf.com content audit

Crawled 2026-12-11. Text below is summarized. Full copy will be pulled page by page while building, or supplied by GEC.
Sources: live site (S), official brochure PDF (B).

## Old URLs (for 301 redirects)

| Old URL | New page |
|---|---|
| / and /index.php | / |
| /profile.php | /about |
| /quality.php | /about/hse-quality |
| /chairman.php | /about/chairmans-message |
| /civil.php | /services/civil-construction |
| /metal.php | /services/metal-structure |
| /caravans.php | /services/caravans-manufacturing |
| /mep.php | /services/mep-services |
| /projects.php | /projects |
| /project_completed.php (+ ?type=Tower/Villas/Structure/K Span/Caravans) | /projects?status=completed (+ category) |
| /project_going.php (+ same ?type= filters) | /projects?status=ongoing (+ category) |
| /career.php | /careers |
| /contact.php | /contact |
| /gec.pdf | /brochure/gec-brochure.pdf |
| /loggin.php | / (old login, retired) |
| /Gulf%20Eagle_Presentation.pdf, /downloads/Gulf%20Eagle1.pdf (already 404) | /brochure/gec-brochure.pdf |

No sitemap.xml exists on the old site.

## Content per page

- **Header (every page):** Tel +971-24491300, gecgulf@eim.ae. Footer: "Copyright@2019 Gulf Eagle Contracting Co.LLC".
- **Home:** Profile summary; Quality Policy; Health & Safety Policy; four category tiles (Tower, Villas, Steel Structure & K-Span, MEP Service); "Welcome To Gulf Eagle Contracting" history (founded 1994, started mainly with military work: barracks, officer accommodation, base infrastructure; later private clients: commercial towers, villa compounds, hotels; one of the largest PRIVATE-classification firms in UAE building construction, MEP, roads and infrastructure); specialist list; brochure download. Says "more than XXX projects" (placeholder).
- **Specialist list (every page):** Tower Building Construction; Residential & Commercial Projects; All Types of Military Camps; All Types of Military Structures; Military Engineering; K-Span System; Super-Span System; Design & Planning; Protective Structures.
- **Profile:** privately owned full-service local contractor, est. 1994; timely results, honest self-assessment, client satisfaction, growth policy.
- **HSE & Quality:** Quality Policy (design, engineering, procurement, construction and commissioning of civil, mechanical, electrical and instrumentation projects incl. steel structure and piping fabrication; ISO 9001; internal audits; bi-annual management reviews). H&S Policy ("zero lost hours to injuries", accident investigation, induction training, line-management responsibility, annual review).
- **Chairman's Message:** formed 1994, all types of construction in Abu Dhabi and Al Ain, registered with government and private sector. Signed Ali Al Dhaheri, Managing Director. (Note: titled "Chairman" but signed "Managing Director".)
- **Civil Construction:** complex projects on time and on budget, design-to-construction, heavy equipment, lean construction, energy-efficient engineering.
- **Metal Structure:** 10+ years of steel structure design; known for K-Span and Super Span; military barracks, officer accommodation, aircraft hangars, food storage sheds, shopping centres, sports complexes; in-house design and fabrication.
- **Caravans Manufacturing:** fire-rated custom caravans and porta cabins to local regulations, own factory; site offices, accommodation; camps with roads, flood lights, assembly points, mess, recreation.
- **MEP Services:** division structure (Design & Planning, Execution, Monitoring, Handing over & Closing); 8 team attributes; expertise: Electrical, Plumbing, Air-conditioning, Fire Protection, General Maintenance.
- **Projects:** sectors private, public, defence. 7 categories (Onshore/Offshore Oil & Gas services; All kinds of building; Steel structure; K-Span & Super Span; Streets; MEP; Sewerage & storm water). 7 project types (Education, Towers, Farm House, Camp Life, Industry, Steel Structures, K-Span).
- **Completed / Ongoing:** intro only. Filters Tower, Villas, Structure, K-Span, Caravans. **No project records are shown on the live site.**
- **Career:** only "Upload Your Resume". No jobs.
- **Contact:** fetch failed (HTTP 409). The pack's notes say it has a Google map embed and no unique content.

## Extra content found (not on the website, in the brochure)

- **Projects list (B p38-39):** 80 real projects 2002-2014 with project no., year, title, location, client, consultant, value. Saved in `docs/brochure-projects.csv`. Most are military works for CMW (Directorate of Military Works); also ADCOM, ADNOC/NDC, CNIA, PGC palaces, private towers and villa compounds.
- **Back cover contact (B p40):** Abu Dhabi Office, P.O. Box 31814, Tel 00971 2 4491300, Fax 00971 2 4448858, gecgulf@eim.ae. ICAD Factory: Tel 00971 2 5500860, Fax 00971 2 5500861, plant@gecgulf.ae. No street address.
- **Mission & Vision (B p7), Values of GEC (B p17), Our Values list (B p22: Integrity, Customer satisfaction, Building partnerships, Ethical construction services, Sustained efforts for customer value), Professional Experience sectors (B p21: Governmental, Commercial, Retail, Residential, Corporate & Institutional, Educational, Mixed Use, Sports, Industrial, Heritage/Cultural/Religious, Military, Special Assignments).**
- **ISO certificates (B p5), organization chart (B p8), in-house carpentry facility in Musaffah (B p36-37), porta cabins / mobile houses (B p30-31).**

## Checklist vs brief

| Brief item | Status |
|---|---|
| Nav: Home, About (Profile, HSE & Quality, Chairman), Core Construction (4), Projects (Completed, Ongoing), Career, Contact | Found, all |
| Company name, 1994, privately owned UAE contractor | Found |
| Phone +971-2-4491300, gecgulf@eim.ae | Found |
| Full address + map | **Missing** (only P.O. Box 31814). Need from you |
| Home: Profile, Quality, H&S, 4 categories, Welcome history, specialist list, brochure | Found |
| Specialties list (brief adds roads & infrastructure, MEP, villa compounds, hotels) | Found across Home + brochure |
| Real stats numbers (replace "XXX") | **Missing.** Brochure lists 80 projects 2002-2014. Need current numbers |
| Hidden pages | Only /loggin.php (old login). Nothing else |
