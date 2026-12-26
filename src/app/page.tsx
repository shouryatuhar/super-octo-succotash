import SiteNav from "@/components/SiteNav";
import Hero from "@/components/Hero";
import SelectedWork from "@/components/SelectedWork";
import ExperienceSection from "@/components/ExperienceSection";
import AboutSection from "@/components/AboutSection";
import NotesSection from "@/components/NotesSection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <>
      <SiteNav isHome />
      <main id="main-content">
        <Hero />
        <SelectedWork />
        <ExperienceSection />
        <AboutSection />
        <NotesSection />
        <ContactFooter />
      </main>
    </>
  );
}
