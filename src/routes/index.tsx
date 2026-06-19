import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/site/Navbar";
import Hero from "@/components/site/Hero";
import Stats from "@/components/site/Stats";
import Services from "@/components/site/Services";
import WhyUs from "@/components/site/WhyUs";
import HowItWorks from "@/components/site/HowItWorks";
import About from "@/components/site/About";
import Testimonials from "@/components/site/Testimonials";
import CTA from "@/components/site/CTA";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "P2P Haulier — Transportation & Logistics You Can Trust" },
      {
        name: "description",
        content:
          "P2P Haulier delivers reliable freight, fleet, and last-mile logistics with real-time tracking, nationwide coverage, and 24/7 support.",
      },
      { property: "og:title", content: "P2P Haulier — Transportation & Logistics" },
      {
        property: "og:description",
        content:
          "Moving businesses forward, one delivery at a time. Freight, fleet, and warehouse solutions built on trust.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <WhyUs />
      <HowItWorks />
      <About />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}
