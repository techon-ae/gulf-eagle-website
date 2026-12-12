# GEC asset inventory

Source: `assets-source/gec-assets.zip`, unzipped to `assets-source/raw/Gulf-Eagle-Website-Images/` (originals untouched).
The zip has 87 files. Paths below are relative to that folder.

## Important findings

1. **`02-web-ready/` is AI-edited.** The pack's own README and `asset-index.csv` say these 12 WebP files are "AI-assisted retouch" or "AI upscaling inferred small details from a 210 x 80 image". The brief says no AI-generated images without approval. **Default: do not use them.** Use the originals or brochure photos instead.
2. **The old-site slider photos (`data1/images/01-04.jpg`) may be stock.** The pack's README says "The website does not establish that the carousel photographs are Gulf Eagle project images." Hero 01 and 02 show generic workers, Hero 04 shows timber framing, which is not typical for GEC. These need confirmation before use.
3. **The real GEC project photos are in the brochure** (`03-brochure/embedded-images/`). Most are full brochure pages (901 x 1196) with the dark blue brochure layout around the photo. Each photo must be cropped out, which gives roughly 500-900 px wide images. That is enough for cards and galleries, not for full-width heroes.
4. **The logo is raster only** (`01-originals/img/logo.png`, 280 x 60). A vector (SVG/AI/EPS) is needed for a sharp header, favicon and Open Graph image.
5. **Some brochure images are renders, not photos.** p11 (residential tower), p24 and p25 (villa rows) look like 3D renders. The README warns not to present a render as a completed project.
6. **The brochure also gives content:** the projects list (pages 38-39, transcribed to `docs/brochure-projects.csv`, 80 rows) and the back-cover contact details.

## 01-originals (old website files, unchanged)

| File | Resolution | Size | Shows | Suggested use | Usable |
|---|---|---|---|---|---|
| img/logo.png | 280x60 | 20 KB | GEC logo, Arabic + English wordmark | Header/footer until vector arrives | Yes, interim only |
| data1/images/01.jpg | 1600x530 | 469 KB | Site team (origin unconfirmed) | Hero option | Ask |
| data1/images/02.jpg | 1600x530 | 271 KB | Engineer with tablet (origin unconfirmed) | Hero option | Ask |
| data1/images/03.jpg | 1600x530 | 386 KB | Waterfront construction site (origin unconfirmed) | Hero / about banner | Ask |
| data1/images/04.jpg | 1600x530 | 773 KB | Plans and timber framing (origin unconfirmed) | None | Ask |
| slides/civil.jpg | 400x267 | 116 KB | Civil construction site | Civil Construction service page | Small: card only |
| slides/metal.jpg | 400x267 | 116 KB | Metal workshop | Metal Structure service page | Small: card only |
| slides/caravan.jpg | 400x267 | 110 KB | Caravan manufacturing | Caravans service page | Small: card only |
| slides/mep.jpg | 400x267 | 108 KB | MEP / parking area | MEP service page | Small: card only |
| img/t1.jpg | 210x80 | 45 KB | Tower tile | None (use brochure crop) | Too small |
| img/villa01.png | 210x80 | 32 KB | Villas tile | None | Too small |
| img/span01.png | 210x80 | 32 KB | K-Span covered parking tile | None (use brochure crop) | Too small |
| img/mep01.png | 210x80 | 33 KB | MEP equipment tile | None | Too small |
| data1/tooltips/*.jpg (4) | 144x48 | 2-3 KB | Slider thumbnails | None | No |
| images/brochure.png | 195x40 | 14 KB | Old "brochure" button | None | No |
| engine1/* (3) | 32x32 / SVG | <2 KB | Slider UI sprites | None | No |

## 02-web-ready (AI-retouched; client approved use on 2026-12-11)

| File | Resolution | Size | Made from |
|---|---|---|---|
| hero-01-site-team.webp | 2170x725 | 131 KB | data1/images/01.jpg |
| hero-02-engineer-tablet.webp | 2170x725 | 80 KB | data1/images/02.jpg |
| hero-03-waterfront.webp | 2170x725 | 139 KB | data1/images/03.jpg |
| hero-04-plans-and-framing.webp | 2170x725 | 302 KB | data1/images/04.jpg |
| service-civil-construction.webp | 1535x1025 | 207 KB | slides/civil.jpg |
| service-metal-workshop.webp | 1535x1025 | 256 KB | slides/metal.jpg |
| service-caravan.webp | 1535x1025 | 301 KB | slides/caravan.jpg |
| service-mep-parking.webp | 1535x1025 | 195 KB | slides/mep.jpg |
| tile-tower.webp | 2032x774 | 281 KB | img/t1.jpg (AI-upscaled ~10x) |
| tile-villas.webp | 2032x774 | 227 KB | img/villa01.png (AI-upscaled ~10x) |
| tile-covered-parking.webp | 2032x774 | 185 KB | img/span01.png (AI-upscaled ~10x) |
| tile-mep-equipment.webp | 2032x774 | 179 KB | img/mep01.png (AI-upscaled ~10x) |

## 03-brochure (official GEC brochure, not AI-edited)

`GEC-original-brochure.pdf`, 40 pages, 3.8 MB, dated 2014 in the file metadata. Use it as the brochure download.

Photo crops already made by the pack (clean, no overlay):

| File | Resolution | Size | Shows | Suggested use |
|---|---|---|---|---|
| photo-crops/al-nahyan-tower.png | 492x688 | 481 KB | Residential tower, Al Nahyan (brochure p12) | Project: residential tower; Home "Tower" card |
| photo-crops/musaffah-commercial-building.png | 492x691 | 361 KB | Commercial building, Musaffah (p15) | Project: Musaffah commercial residential building |
| photo-crops/k-span-covered-parking.png | 690x328 | 196 KB | K-Span car sheds (p35) | Project/service: Steel & K-Span |

Brochure pages (all 901x1196 unless noted, 50-170 KB). "Crop" means the photo must be cut out of the page layout.

| Page file | Content | Photo type | Suggested use |
|---|---|---|---|
| p01 | Cover: towers + logo | Photo collage | OG image source (crop) |
| p02 | "Specialist in the fields of" list | Text | Content only |
| p03 | The Company text | Text + silhouettes | Content only |
| p04 | Chairman's Message text | Text | Content only |
| p05 | Quality Policy + ISO certificates | Certificates | About > HSE & Quality (certificate thumbnails) |
| p06 | Health & Safety Policy | Text + icons | Content only |
| p07 | Mission & Vision | Text | About > Profile content |
| p08 (805 px) | GEC organization chart | Chart | About > Profile (optional) |
| p09 | Current & Executed Projects text | Text | Content only |
| p10 | Commercial license | Document | Do not publish (legal doc) |
| p11 | Residential tower | **Render** | Do not use as a completed project |
| p12 | Tower, owner Saeed Rashed Al Neyadi, Al Nahyan (2B+12 floors) | Photo | Project gallery (use photo-crop) |
| p13 | Office/residential tower with palms | Photo | Project gallery (crop) |
| p14 | Tower, owner Sultan Hilal Al Kaabi, Al Nahyan | Photo | Project gallery (crop) |
| p15 | Building, Musaffah | Photo | Project gallery (use photo-crop) |
| p16 | Residential tower | Photo | Project gallery (crop) |
| p17 | Values of GEC text | Text | About content |
| p18 | Villa compound, Khalifa City A (3 photos) | Photo | Villas project gallery (crop) |
| p19 | Residential villas (3 photos) | Photo | Villas project gallery (crop) |
| p20 | Villa compound, Khalifa City A | Photo | Villas project / service hero (crop) |
| p21 | Residential villa + "Our Professional Experience" | Photo | Villas gallery (crop) |
| p22 | Villa compound, Khalifa City | Photo | Villas gallery (crop) |
| p23 | Residential villas + Strategic Planning text | Photo | Villas gallery (crop) |
| p24 | Villa compound row | Likely **render** | Ask |
| p25 | Residential row | Likely **render** | Ask |
| p26 | Luxury villa interior + exterior | Photo | Villas gallery (crop) |
| p27 | Luxury interiors (VIP villa) | Photo | Villas gallery (crop) |
| p28 | Steel structure buildings (arched hall, hangar interiors) | Photo | Metal Structure service + projects (crop) |
| p29 | Steel buildings (frame, warehouse interior) | Photo | Metal Structure service (crop) |
| p30 | Porta cabins / caravans | Photo | Caravans service (crop) |
| p31 | Mobile houses (truck, 2-storey cabins) | Photo | Caravans service (crop) |
| p32 | Defence construction (K-Span, cabins) | Photo | Military / K-Span projects (crop) |
| p33 | Military & private K-Span system | Photo | K-Span service (crop) |
| p34 | K-Span car sheds, Abu Dhabi | Photo | K-Span projects (crop) |
| p35 | K-Span warehouses | Photo | K-Span projects (use photo-crop) |
| p36 | In-house carpentry workshop | Photo | About / capabilities (crop) |
| p37 | In-house carpentry facility, Musaffah | Photo | About / capabilities (crop) |
| p38-p39 | Projects list tables | Table | Transcribed to docs/brochure-projects.csv |
| p40 | Back cover: offices + contact | Photo + text | Contact details |
| p08, p09 small graphics (4 files) | Decorative strips | n/a | No |

## Figma image slots and best matches

| Figma slot | Best real GEC image | Quality |
|---|---|---|
| Hero portrait card (engineer in hard hat) | None real. Options: data1/images/01 or 02 (origin unconfirmed), or a brochure photo | Gap: ask |
| Projects grid, 6 cards (square) | p12, p13, p14, p15, p16 towers; p18/p20 villas; p28 steel; p34/35 K-Span | OK at card size (~350 px) |
| Testimonial image (large, ~630x500) | p15 Musaffah crop or p13 tower | Slightly small at 2x |
| Testimonial avatar | None | Gap: ask (or drop the avatar) |
| Footer/header logo | img/logo.png | Needs vector |

## Too small or blurry, even with upscaling

- img/t1.jpg, villa01.png, span01.png, mep01.png (210x80): too small. Replace with brochure crops.
- data1/tooltips/* (144x48): unusable.
- slides/*.jpg (400x267): fine for cards, too small for service-page heroes. Better originals needed.
- Every brochure crop: max ~900 px wide. Fine for cards and galleries. A full-width hero (1440+ px) needs a better source photo.
- logo.png: needs vector.

## Stock photos (assets-source/stock)

From Unsplash (Unsplash License). Generic construction scenes, **not Gulf Eagle projects**: never use them as project photos.

| File | Source |
|---|---|
| site-workers-rebar.jpg | https://images.unsplash.com/photo-1768926968986-a88590ce5025 |
| engineers-checklist.jpg | https://images.unsplash.com/photo-1742112125567-3e8967bad60f |
| engineers-scaffolding.jpg | https://images.unsplash.com/photo-1591588582259-e675bd2e6088 |
| engineers-blockwork.jpg | https://images.unsplash.com/photo-1694521787193-9293daeddbaa |
| crane-lift.jpg | https://images.unsplash.com/photo-1751054720514-067105f538d4 |
| site-briefing.jpg | https://images.unsplash.com/photo-1541888946425-d81bb19240f5 |
| rebar-grid.jpg | https://images.unsplash.com/photo-1768677903496-becc4be07258 |
| tower-cranes.jpg | https://images.unsplash.com/photo-1575230167650-dce335edc7f4 |
| welding.jpg | https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1 |
| portable-cabin.jpg | https://images.unsplash.com/photo-1792921476817-4637447e560a |
| electrical-panel.jpg | https://images.unsplash.com/photo-1758101755915-462eddc23f57 |
| villa.jpg | https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f |
| steel-roof.jpg | https://images.unsplash.com/photo-1509024368907-57294758cfc5 |
| electrician.jpg | https://images.unsplash.com/photo-1621905251189-08b45d6a269e |

`stock/hero-cranes.jpg` (landing hero) was supplied by the client contact in chat. Source and licence are not yet confirmed.
