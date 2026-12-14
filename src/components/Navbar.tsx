import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Work', href: '#projects' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Exploring', href: '#exploring' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'border-b border-white/[0.08] bg-[#07080B]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
      >
        <a
          href="#hero"
          className="group flex items-center gap-3 text-sm font-medium tracking-tight text-[#F4F6FA]"
        >
          <span className="flex h-7 w-7 items-center justify-center border border-white/15 bg-white/[0.03] font-mono-tech text-[11px] tracking-wider text-[#60A5FA] transition-colors group-hover:border-[#3B82F6]/60 group-hover:text-white">
            YK
          </span>
          <span className="font-display text-xs font-bold tracking-[0.18em] uppercase sm:text-sm">
            {PROFILE.shortName}
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono-tech text-[11px] tracking-[0.16em] text-[#9CA3B4] uppercase transition-colors hover:text-[#F4F6FA]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 border border-white/12 bg-white/[0.02] px-3.5 py-1.5 font-mono-tech text-[11px] tracking-[0.14em] text-[#D4D8E0] uppercase transition-all hover:border-[#3B82F6]/60 hover:bg-[#3B82F6]/10 hover:text-white sm:inline-flex"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#60A5FA]" />
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center border border-white/15 bg-white/[0.03] text-[#F4F6FA] transition-colors hover:border-white/30 lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="border-b border-white/10 bg-[#0B0D12]/95 px-5 py-6 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((item, idx) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-white/[0.06] pb-3 font-display text-lg font-semibold tracking-wide text-[#F4F6FA] transition-colors hover:text-[#60A5FA]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono-tech text-xs text-[#646D80]">0{idx + 1}</span>
                </a>
              ))}
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-between border border-white/15 bg-white/[0.03] px-4 py-3 font-mono-tech text-xs tracking-[0.16em] text-[#D4D8E0] uppercase"
              >
                <span>GitHub — {PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-4 w-4 text-[#60A5FA]" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
