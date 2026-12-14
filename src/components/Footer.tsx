import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#06070A] py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <div>
          <p className="font-display text-sm font-bold tracking-[0.16em] text-[#F4F6FA] uppercase">
            {PROFILE.name}
          </p>
          <p className="mt-1 font-mono-tech text-[11px] text-[#646D80]">
            Computer Science Undergraduate · Software &amp; AI Systems
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`mailto:${PROFILE.email}`}
            className="font-mono-tech text-xs text-[#9CA3B4] transition-colors hover:text-[#60A5FA]"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono-tech text-xs text-[#9CA3B4] transition-colors hover:text-[#60A5FA]"
          >
            GitHub
          </a>
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex h-8 w-8 items-center justify-center border border-white/12 text-[#9CA3B4] transition-colors hover:border-[#3B82F6] hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
