import { lazy, Suspense, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { About } from "@/components/sections/About";
import { Services } from "@/components/sections/Services";
import { Packages } from "@/components/sections/Packages";
import { Engagements } from "@/components/sections/Engagements";
import { Faq } from "@/components/sections/Faq";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";
import { WhatsAppChat } from "@/components/WhatsAppChat";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ScrollProgress } from "@/components/animations/ScrollProgress";

// The pilot form only loads when someone opens it, which keeps the first download smaller.
const TryBeforeHireWizard = lazy(() =>
  import("@/components/TryBeforeHireWizard").then((m) => ({ default: m.TryBeforeHireWizard }))
);

const sectionClass = "scroll-mt-24 py-20";

function App() {
  const [wizardOpen, setWizardOpen] = useState(false);
  const [wizardLoaded, setWizardLoaded] = useState(false);
  const openWizard = () => {
    setWizardLoaded(true);
    setWizardOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-gradient-to-b from-background to-secondary/60">
        <a
          href="#main"
          className="sr-only z-[60] rounded-lg bg-background px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <SiteHeader onOpenPilot={openWizard} />

        <main id="main">
          <About onOpenWizard={openWizard} />
          <section className={sectionClass} id="packages" aria-label="Fixed-price services">
            <Packages />
          </section>
          <section className={`${sectionClass} bg-gradient-to-r from-background to-secondary/70`} id="engagements" aria-label="Ways to work together">
            <Engagements />
          </section>
          <section className={sectionClass} id="projects" aria-label="Projects">
            <Projects />
          </section>
          <section className={`${sectionClass} bg-gradient-to-r from-background to-secondary/70`} id="services" aria-label="Custom projects">
            <Services />
          </section>
          <section className={sectionClass} id="experience" aria-label="Experience">
            <Experience />
          </section>
          <section className={`${sectionClass} bg-gradient-to-r from-background to-secondary/70`} id="skills" aria-label="Skills">
            <Skills />
          </section>
          <section className={sectionClass} id="education" aria-label="Education">
            <Education />
          </section>
          <section className={`${sectionClass} bg-gradient-to-r from-background to-secondary/70`} id="faq" aria-label="Frequently asked questions">
            <Faq />
          </section>
          <motion.section className="relative scroll-mt-24 overflow-hidden py-24" id="contact" aria-label="Contact">
            <Contact />
          </motion.section>
        </main>

        <SiteFooter />
        <WhatsAppChat />

        {wizardLoaded && (
          <Suspense fallback={null}>
            <TryBeforeHireWizard open={wizardOpen} onOpenChange={setWizardOpen} />
          </Suspense>
        )}
      </div>
    </MotionConfig>
  );
}

export default App;
