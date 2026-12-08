import { Navbar } from "@/components/Navbar";
import { ImmersiveHero } from "@/components/ImmersiveHero";
import { PresentationSection } from "@/components/PresentationSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AudienceSection } from "@/components/AudienceSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F4F0E8] text-[#0C1D33]">
      <Navbar />
      <main>
        <ImmersiveHero />
        <PresentationSection />
        <ServicesSection />
        <AudienceSection />
      </main>
      <ContactFooter />
    </div>
  );
}
