import Link from "next/link";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PillLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="main" className="container-site flex flex-1 flex-col items-start justify-center py-24">
        <p className="font-display text-[7rem] leading-none font-bold text-brand lg:text-[10rem]">404</p>
        <h1 className="mt-4 text-4xl font-bold lg:text-5xl">This page could not be found</h1>
        <p className="mt-4 max-w-xl text-lg text-muted">
          The page may have moved when we rebuilt our website. Try one of these instead:
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <PillLink href="/">Back to home</PillLink>
          <Link href="/projects" className="underline underline-offset-4 hover:text-brand">
            Our projects
          </Link>
          <Link href="/contact" className="underline underline-offset-4 hover:text-brand">
            Contact us
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
