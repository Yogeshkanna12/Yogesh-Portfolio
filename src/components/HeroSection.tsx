import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { SceneErrorBoundary } from './three/SceneErrorBoundary';

const HeroSculpture3D = lazy(() => import('./three/HeroSculpture3D'));

interface HeroSectionProps {
  reducedMotion: boolean;
  isMobile: boolean;
}

function SculptureFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative h-64 w-64 rounded-full border border-white/10 bg-radial from-[#3B82F6]/15 via-transparent to-transparent">
        <div className="absolute inset-8 rotate-45 border border-[#60A5FA]/30" />
        <div className="absolute inset-16 rounded-full border border-white/20" />
      </div>
    </div>
  );
}

export function HeroSection({ reducedMotion, isMobile }: HeroSectionProps) {
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden border-b border-white/[0.08] pt-24 pb-16"
    >
      {/* Subtle architectural background layers */}
      <div className="hairline-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute top-[-18%] right-[-10%] h-[540px] w-[540px] rounded-full bg-[#3B82F6]/[0.09] blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-[-15%] left-[-8%] h-[420px] w-[420px] rounded-full bg-[#94A3B8]/[0.05] blur-[120px]"
        aria-hidden="true"
      />

      {/* Interactive 3D Centerpiece — balanced right/background composition */}
      <div className="pointer-events-auto relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Editorial Typography Column */}
        <div className="relative z-10 order-2 lg:order-1 lg:col-span-7">
          {/* Availability / currently learning pill */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease }}
            className="mb-8 inline-flex items-center gap-2.5 border border-white/12 bg-white/[0.025] px-3.5 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              {!reducedMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#60A5FA] opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3B82F6]" />
            </span>
            <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[#D4D8E0] uppercase">
              {PROFILE.availability}
            </span>
          </motion.div>

          {/* Name with distinctive editorial typography */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease }}
            className="mb-4 flex items-center gap-4"
          >
            <span className="h-px w-8 bg-[#3B82F6]" aria-hidden="true" />
            <p className="font-serif-accent text-2xl tracking-wide text-[#D4D8E0] italic sm:text-3xl">
              {PROFILE.name}
            </p>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={reducedMotion ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="font-display text-[clamp(1.8rem,7.2vw,5.25rem)] leading-[0.98] font-extrabold tracking-[-0.03em] text-[#F4F6FA] uppercase sm:text-[clamp(2.75rem,5.8vw,5.25rem)] sm:leading-[0.95]"
          >
            BUILDING{' '}
            <span className="bg-gradient-to-r from-[#F4F6FA] via-[#D4D8E0] to-[#60A5FA] bg-clip-text text-transparent">
              INTELLIGENT
            </span>{' '}
            EXPERIENCES.
          </motion.h1>

          {/* Supporting Introduction */}
          <motion.p
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease }}
            className="mt-7 max-w-xl text-base leading-relaxed text-[#9CA3B4] sm:text-lg"
          >
            {PROFILE.supportingText}
          </motion.p>

          {/* Primary & Secondary Actions */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 border border-[#3B82F6] bg-[#3B82F6] px-6 py-3.5 text-sm font-semibold tracking-wide text-white transition-all hover:bg-[#2563EB] hover:shadow-[0_0_28px_rgba(59,130,246,0.35)]"
            >
              <span>Explore My Work</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/15 bg-white/[0.02] px-6 py-3.5 text-sm font-medium text-[#F4F6FA] transition-colors hover:border-white/35 hover:bg-white/[0.05]"
            >
              <span>Let&apos;s Connect</span>
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-3.5 font-mono-tech text-xs tracking-[0.14em] text-[#9CA3B4] uppercase transition-colors hover:text-[#60A5FA]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Editorial metadata strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            className="mt-14 grid max-w-lg grid-cols-2 gap-6 border-t border-white/[0.08] pt-6 sm:grid-cols-3"
          >
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#646D80] uppercase">
                Discipline
              </p>
              <p className="mt-1 text-sm font-medium text-[#D4D8E0]">B.E. / B.Tech CSE</p>
            </div>
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#646D80] uppercase">
                Focus Areas
              </p>
              <p className="mt-1 text-sm font-medium text-[#D4D8E0]">AI · LLM · Agentic</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="font-mono-tech text-[10px] tracking-[0.18em] text-[#646D80] uppercase">
                Status
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Building &amp; Learning</span>
              </p>
            </div>
          </motion.div>
        </div>

        {/* 3D Interactive Sculpture Column */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
          className="relative order-1 h-[310px] w-full sm:h-[380px] lg:order-2 lg:col-span-5 lg:h-[540px]"
        >
          <div
            className="pointer-events-none absolute inset-10 rounded-full bg-radial from-[#3B82F6]/15 via-[#3B82F6]/5 to-transparent blur-2xl"
            aria-hidden="true"
          />
          <SceneErrorBoundary fallback={<SculptureFallback />}>
            <Suspense fallback={<SculptureFallback />}>
              <HeroSculpture3D reducedMotion={reducedMotion} isMobile={isMobile} />
            </Suspense>
          </SceneErrorBoundary>

          {/* Subtle technical caption */}
          <div className="pointer-events-none absolute right-2 bottom-2 hidden items-center gap-2 border border-white/[0.08] bg-[#07080B]/75 px-3 py-1.5 backdrop-blur-sm sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#60A5FA]" />
            <span className="font-mono-tech text-[10px] tracking-[0.16em] text-[#9CA3B4] uppercase">
              Interactive 3D Lattice · Move Cursor
            </span>
          </div>
        </motion.div>
      </div>

      {/* Subtle scroll indicator */}
      <a
        href="#about"
        aria-label="Scroll to About section"
        className="group absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#646D80] transition-colors hover:text-[#D4D8E0] md:flex"
      >
        <span className="font-mono-tech text-[10px] tracking-[0.24em] uppercase">Scroll</span>
        <span className="h-8 w-px overflow-hidden bg-white/10">
          {!reducedMotion && (
            <motion.span
              animate={{ y: ['-100%', '100%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-4 w-full bg-[#60A5FA]"
            />
          )}
        </span>
      </a>
    </section>
  );
}
