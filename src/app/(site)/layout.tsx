import { Suspense } from "react";
import { Aos } from "@/components/ui/Aos";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationJsonLd } from "@/lib/seo";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Suspense fallback={<div className="h-20 lg:h-[108px]" aria-hidden="true" />}>
        <Header />
      </Suspense>
      <main id="main" className="flex-1">
        {children}
      </main>
      <Footer />
      <Aos />
      {/* Without JavaScript nothing would ever fade in, so show it all. */}
      <noscript>
        <style>{"[data-aos]{opacity:1!important;transform:none!important}"}</style>
      </noscript>
    </>
  );
}
