import type { NextConfig } from "next";

/** Old gecgulf.com project filter values -> new category slugs. */
const oldProjectTypes: [string, string][] = [
  ["Tower", "tower"],
  ["Villas", "villa"],
  ["Structure", "steel-k-span"],
  ["K Span", "steel-k-span"],
  ["K%20Span", "steel-k-span"],
];

const projectRedirects = (["completed", "ongoing"] as const).flatMap((status) => {
  const source = status === "completed" ? "/project_completed.php" : "/project_going.php";
  return [
    ...oldProjectTypes.map(([type, category]) => ({
      source,
      has: [{ type: "query" as const, key: "type", value: type }],
      destination: `/projects?status=${status}&category=${category}`,
      statusCode: 301,
    })),
    { source, destination: `/projects?status=${status}`, statusCode: 301 },
  ];
});

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "res.cloudinary.com" }],
  },
  experimental: {
    // CV uploads (5 MB) and admin image uploads need more than the 1 MB default.
    serverActions: { bodySizeLimit: "12mb" },
  },
  async redirects() {
    return [
      { source: "/index.php", destination: "/", statusCode: 301 },
      { source: "/index.html", destination: "/", statusCode: 301 },
      { source: "/profile.php", destination: "/about", statusCode: 301 },
      { source: "/quality.php", destination: "/about/hse-quality", statusCode: 301 },
      { source: "/chairman.php", destination: "/about/chairmans-message", statusCode: 301 },
      { source: "/civil.php", destination: "/services/civil-construction", statusCode: 301 },
      { source: "/metal.php", destination: "/services/metal-structure", statusCode: 301 },
      { source: "/caravans.php", destination: "/services/caravans-manufacturing", statusCode: 301 },
      { source: "/mep.php", destination: "/services/mep-services", statusCode: 301 },
      { source: "/projects.php", destination: "/projects", statusCode: 301 },
      ...projectRedirects,
      { source: "/career.php", destination: "/careers", statusCode: 301 },
      { source: "/contact.php", destination: "/contact", statusCode: 301 },
      { source: "/loggin.php", destination: "/", statusCode: 301 },
      { source: "/gec.pdf", destination: "/brochure/gec-brochure.pdf", statusCode: 301 },
      { source: "/Gulf%20Eagle_Presentation.pdf", destination: "/brochure/gec-brochure.pdf", statusCode: 301 },
      { source: "/downloads/:file*", destination: "/brochure/gec-brochure.pdf", statusCode: 301 },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
};

export default nextConfig;
