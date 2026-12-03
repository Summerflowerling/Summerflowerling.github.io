import { ContactSection } from "../components/ContactSection";
import { ExperienceStrip } from "../components/ExperienceStrip";
import { GallerySection } from "../components/GallerySection";
import { Hero } from "../components/Hero";
import { Seo } from "../components/Seo";
import { WorkSection } from "../components/WorkSection";
import { routeSeo } from "../content/seo";

export function HomePage() {
  return (
    <>
      <Seo meta={routeSeo.home} jsonLd />
      <Hero />
      <WorkSection />
      <ExperienceStrip />
      <GallerySection />
      <ContactSection />
    </>
  );
}
