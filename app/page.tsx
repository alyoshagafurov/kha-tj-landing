import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LogoMarquee } from "@/components/LogoMarquee";
import { TrustSection } from "@/components/TrustSection";
import { Services } from "@/components/Services";
import { Portfolio } from "@/components/Portfolio";
import { WhyChoose } from "@/components/WhyChoose";
import { Testimonials } from "@/components/Testimonials";
import { Booking } from "@/components/Booking";
import { FAQ } from "@/components/FAQ";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { FloatingCTA } from "@/components/FloatingCTA";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <TrustSection />
        <Services />
        <Portfolio />
        <WhyChoose />
        <Testimonials />
        <Booking />
        <FAQ />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
