import type { Metadata, Viewport } from "next";
import { Exo, Inter, Plus_Jakarta_Sans } from "next/font/google";
import { SITE_URL, company } from "@/content/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const exo = Exo({ variable: "--font-exo", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${company.shortName} | UAE Construction Company since 1994`,
    template: `%s | ${company.shortName}`,
  },
  description:
    "Gulf Eagle Contracting Co. LLC is a privately owned UAE contractor since 1994: towers, villa compounds, steel and K-Span structures, military facilities, caravans and MEP services in Abu Dhabi.",
  applicationName: company.shortName,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#e83627",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jakarta.variable} ${exo.variable}`}>
      <body className="flex min-h-dvh flex-col">{children}</body>
    </html>
  );
}
