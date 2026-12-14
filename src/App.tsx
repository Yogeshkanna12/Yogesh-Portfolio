import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { useReducedMotionSafe } from './hooks/useReducedMotionSafe';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ExpertiseSection } from './components/ExpertiseSection';
import { ProjectsSection } from './components/ProjectsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ExploringSection } from './components/ExploringSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const { prefersReducedMotion, isMobile } = useReducedMotionSafe();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07080B] text-[#F4F6FA]">
        {/* Subtle studio film grain */}
        <div className="film-grain pointer-events-none fixed inset-0 z-30" aria-hidden="true" />

        {/* Precision scroll progress hairline */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left bg-gradient-to-r from-[#3B82F6] via-[#60A5FA] to-white"
          />
        )}

        <Preloader reducedMotion={prefersReducedMotion} />
        <Navbar />

        <main>
          <HeroSection reducedMotion={prefersReducedMotion} isMobile={isMobile} />
          <AboutSection />
          <ExpertiseSection />
          <ProjectsSection />
          <AchievementsSection />
          <ExploringSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
