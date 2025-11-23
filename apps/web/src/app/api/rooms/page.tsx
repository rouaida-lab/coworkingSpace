import SpacesGrid from "@/components/SpacesGrid";
import Facilities from "@/components/Facilities";
import SpacesBySize from "@/components/SpacesBySize";
import HowItWorks from "@/components/HowItWorks";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import HeroBreadcrumb from "@/components/HeroBreadcumb";

export default function SpacesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-20 min-h-screen bg-[rgb(var(--background))] text-[rgb(var(--foreground))]">
        <HeroBreadcrumb />
        <SpacesGrid />
        <Facilities />
        <SpacesBySize />
        <HowItWorks />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}