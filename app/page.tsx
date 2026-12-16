import Navbar from "@/components/landing/Navbar";
import {
  CTA,
  FAQ,
  Features,
  Footer,
  HowItWorks,
  Hero,
  Pricing,
  Stats,
  Testimonials,
} from "@/components/landing/Sections";

export default function LandingPage() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
    </main>
  );
}
