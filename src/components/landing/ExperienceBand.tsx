import { getImageProps } from "next/image";
import { cacheLife } from "next/cache";
import { Poppins } from "next/font/google";
import Link from "next/link";
import { about } from "@/content/pages";
import { images, type ImageKey } from "@/lib/images.generated";

const poppins = Poppins({ weight: ["400", "500", "600", "800"], style: ["normal", "italic"], subsets: ["latin"] });

/* One photo per digit of the year count, and the centre of each digit in the SVG. */
const digits: { x: number; photo: ImageKey }[] = [
  { x: 145, photo: "stock-crane-lift" },
  { x: 435, photo: "projects-office-tower-abu-dhabi-01" },
];

/** Full years since 1994. Cached for a day, so it rolls over at New Year without a rebuild. */
export async function yearsInBusiness() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear() - 1994;
}

/** Optimised URL, for use inside SVG where next/image cannot go. */
function photoUrl(name: ImageKey) {
  const { src, width, height } = images[name];
  const w = 384;
  return getImageProps({ src, alt: "", width: w, height: Math.round((w * height) / width) }).props.src;
}

/** About introduction: the years in business as a window onto photos, beside the company profile. */
export async function ExperienceBand() {
  const years = await yearsInBusiness();
  return (
    <section
      aria-labelledby="years-heading"
      className={`${poppins.className} container-site grid items-center gap-14 py-16 lg:grid-cols-[minmax(0,460px)_1fr] lg:gap-24 lg:px-24 lg:py-28`}
    >
      <figure data-aos="fade-up" className="mx-auto w-full max-w-[460px]">
        <svg viewBox="0 0 580 410" role="img" aria-label={`${years}`} className="w-full">
          {digits.map((d, i) => (
            <g key={d.x}>
              <clipPath id={`years-digit-${i}`}>
                <text x={d.x} y="400" textAnchor="middle" textLength="290" lengthAdjust="spacingAndGlyphs" fontSize="520" fontWeight="800">
                  {String(years)[i]}
                </text>
              </clipPath>
              <image
                href={photoUrl(d.photo)}
                x={d.x - 145}
                y="0"
                width="290"
                height="410"
                preserveAspectRatio="xMidYMid slice"
                clipPath={`url(#years-digit-${i})`}
              />
            </g>
          ))}
        </svg>
        <figcaption className="mt-8 text-center text-2xl text-brand-dark italic">Years of Experience in the UAE</figcaption>
      </figure>

      <div data-aos="fade-up" data-aos-delay="150">
        <h2 id="years-heading" className={`${poppins.className} text-4xl leading-[1.05] font-semibold tracking-tight lg:text-[2.75rem]`}>
          About
          <span className="block">Gulf Eagle Contracting</span>
        </h2>
        <div className="mt-6 grid gap-5 leading-[1.75]">
          {about.profile.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <Link
          href="/contact"
          className="mt-10 inline-flex min-h-12 items-center rounded-full bg-ink px-9 text-[0.9375rem] font-medium text-white transition-colors hover:bg-brand-dark"
        >
          Contact us
        </Link>
      </div>
    </section>
  );
}
