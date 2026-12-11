# Figma inventory

Source: `design/figma/home-desktop.png` (2x export, 2912x13320 = 1456x6660 at 1x) and `design/figma/home-desktop.pdf`.
The Figma file has **one frame: Home, desktop**. No mobile frames, no other pages. The file is view-only, so there is no Dev Mode.
Values below were measured from the 2x PNG. Expect +-2 px on sizes.

## Pages
- Home (desktop) only. Every other page and every mobile layout is derived from Home's components (approved).

## Sections (top to bottom)

1. **Header**: logo left; nav center (Home, About, Services, Projects, Locations, Blog, Contact); black pill "Contact" button right. White, faint bottom shadow.
2. **Hero**: H1 "Building excellence / One project at a time" (2 lines); grey intro paragraph; black pill "Start project" with arrow + underlined text link "Get a free consultation"; 3 stats (500+ Project completed, 100+ Professionals, 2M+ Sq Ft built). Right side: large rounded photo with notch cut-outs, a red badge top-left ("GULF EAGLE CONTRACTING CO."), and a black square arrow button bottom-right.
3. **About us**: small red label "About us" in a notch; large light-grey (#F5F5F5) rounded panel with a big paragraph (company name in bold); black square arrow button in a bottom-right notch.
4. **Our expertise**: H2 + 3 cards (icon, H3, text, "Learn more" underline link, black square arrow in a notch). First card red, others grey.
5. **Proven results (projects)**: full-width black rounded section, H2 in white, 3x2 grid of dark cards (#111111): square image, title, grey description, "Learn more", red square arrow in a notch.
6. **Why trust GEC**: left H2 + paragraph + black pill CTA; right accordion of 4 grey pill rows with black +/x icon; the open row is red with body text.
7. **Testimonial**: grey rounded panel, image left, right: 5 red stars, "01" counter, H3 quote title, text, avatar + name + role.
8. **Contact**: left H2 "Let's build something great together!" + text; right grey rounded form card (Name, Email, Phone number, Message) with white inputs, red border on focus, black full-width pill "Submit" with arrow.
9. **Footer**: black rounded block: tagline, nav (About, Services, Projects, Tools & resources, Contact), logo, copyright; social icons (YouTube, Instagram, X) in a bottom-right notch.

## Signature component: notched card
Rounded cards (about 24-32 px radius) with a square cut-out at one corner that holds a separate square button (black or red, about 10-12 px radius). Used in hero, about, expertise, projects, accordion and footer. Built once as a reusable component.

## Colors

| Token | Hex | Use |
|---|---|---|
| brand-red | #E83627 | Badge, active cards, arrow buttons, stars, focus border |
| black | #000000 | Text, buttons, dark sections, footer |
| card-dark | #111111 | Project cards on black |
| surface | #F5F5F5 | Grey panels, cards, accordion rows |
| white | #FFFFFF | Page bg, inputs |
| text-muted | #696969 (approx.) | Body paragraphs |
| text-on-dark-muted | ~#8A8A8A | Project card descriptions |

## Typography (identified visually; the PDF has no readable font names)
- **Headings: Plus Jakarta Sans**, SemiBold/Bold, tight tracking (about -2%).
- **Body and UI: Inter**, Regular/Medium/SemiBold.
- Both are free Google Fonts, loaded with `next/font`.

| Style | Size / line-height (1x) | Weight |
|---|---|---|
| H1 hero | ~68 / 86 px | Plus Jakarta Sans 700 |
| H2 section | ~48 / 60 px | Plus Jakarta Sans 700 |
| About paragraph | ~36 / 57 px | Inter 400 (name 700) |
| H3 card | ~28 / 36 px | Inter 600 |
| Project title | ~28 px | Inter 600 |
| Accordion row | ~28 px | Inter 400 |
| Body large | ~18 / 27 px | Inter 400 |
| Body | ~16 / 24 px | Inter 400 |
| Nav / button | ~15-16 px | Inter 500 |
| Label ("About us") | ~15 px | Inter 400, red |
| Stat number | ~64 px | Inter 600 |

## Spacing and layout
- Frame 1456 px wide (treat as 1440). Content side margin about 62 px; content width about 1332 px.
- Spacing scale (px): 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 120, 160. Section gaps are about 120-160 px.
- Radii: cards 24-32 px; small buttons 10-12 px; pills full; inputs 8 px.
- Grids: 3 columns with ~20 px gap (expertise, projects); 2 columns (hero, why-trust, contact, testimonial).

## Breakpoints (none in Figma, proposed)
1440 desktop, 1024 small desktop/tablet landscape, 768 tablet, 375 mobile. Grids go 3, 2, 1 columns. Notched corners are kept on mobile.

## Figma placeholder content to replace with GEC content

| Figma text | Replace with |
|---|---|
| "services across Miami" | Abu Dhabi / UAE (from site) |
| "With over 10 years ..." / "20+ years" | Since 1994 (30+ years) |
| Stats 500+ / 100+ / 2M+ | **Real numbers needed from you** |
| Expertise: General contracting, Design & build, Project management | GEC core services: Civil Construction, Metal Structure (K-Span), Caravans Manufacturing, MEP Services (4 cards, or 3 + link) |
| Projects: Oceanview Plaza, Skyline Tower, etc. (AI images) | Real projects from the brochure list + brochure photos |
| Testimonial "Emily Foster, Bennett Retail Group" | **Real testimonial needed**, or replace the section with Quality/HSE policy or the Chairman's quote |
| Nav "Locations", "Blog"; footer "Tools & resources" | Not on the old site. Proposed: replace with About, Core Construction, Projects, Careers, Contact |
| Social icons (YouTube, Instagram, X) | **Need real GEC accounts**, or remove them |
| Form placeholders | Keep the layout, use neutral placeholders |
| Copyright 2024 | Current year |
