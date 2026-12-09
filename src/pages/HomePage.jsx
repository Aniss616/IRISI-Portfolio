import AdmissionSection from "../sections/AdmissionSection.jsx";
import CareersSection from "../sections/CareersSection.jsx";
import ClubSection from "../sections/ClubSection.jsx";
import ContactSection from "../sections/ContactSection.jsx";
import FaqSection from "../sections/FaqSection.jsx";
import FormationSection from "../sections/FormationSection.jsx";
import HeroSection from "../sections/HeroSection.jsx";
import ModulesSection from "../sections/ModulesSection.jsx";
import OverviewSection from "../sections/OverviewSection.jsx";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <OverviewSection />
      <FormationSection />
      <ModulesSection />
      <CareersSection />
      <FaqSection />
      <AdmissionSection />
      <ClubSection />
      <ContactSection />
    </>
  );
}
