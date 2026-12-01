import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Header } from "@/components/site/Header";
import { Gallery } from "@/components/site/Gallery";
import { BookingForm } from "@/components/site/BookingForm";
import { About, Contact, Footer, Hero, Services } from "@/components/site/Sections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Nour Lens Photography — Portraits, Events & Graduations in Egypt" },
      { name: "description", content: "Elegant portrait, event and graduation photography in Egypt. Explore the gallery, view packages and send a booking inquiry." },
      { property: "og:title", content: "Nour Lens Photography" },
      { property: "og:description", content: "Portrait, event and graduation photography in Egypt." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [pkg, setPkg] = useState({ name: "", n: 0 });
  const book = (name: string) => {
    setPkg((p) => ({ name, n: p.n + 1 }));
    document.getElementById("booking")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <a href="#main" className="sr-only z-50 bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Gallery />
        <Services onBook={book} />
        <BookingForm selected={pkg.name} nonce={pkg.n} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
