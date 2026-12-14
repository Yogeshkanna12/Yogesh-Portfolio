import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [launched, setLaunched] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleComposeSubmit = (e: FormEvent) => {
    e.preventDefault();
    const finalSubject = encodeURIComponent(
      subject.trim() || 'Portfolio Inquiry — Collaboration / Project Idea'
    );
    const finalBody = encodeURIComponent(
      message.trim() || 'Hi Yogesh, I visited your portfolio and would like to connect.'
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${finalSubject}&body=${finalBody}`;
    setLaunched(true);
    window.setTimeout(() => setLaunched(false), 3000);
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div
        className="pointer-events-none absolute right-0 bottom-0 h-96 w-96 rounded-full bg-[#3B82F6]/[0.07] blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Callout */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono-tech text-xs tracking-[0.22em] text-[#60A5FA] uppercase">
              06 // Contact
            </p>
            <h2 className="mt-4 font-display text-4xl leading-[0.98] font-bold tracking-[-0.025em] text-[#F4F6FA] uppercase sm:text-5xl lg:text-6xl">
              HAVE AN IDEA? LET&apos;S BUILD SOMETHING.
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#9CA3B4]">
              Open to collaborating on AI/ML experiments, full-stack student projects, hackathons,
              and thoughtful software engineering opportunities.
            </p>

            {/* Direct Channels */}
            <div className="mt-10 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4 border border-white/12 bg-white/[0.02] p-4 sm:p-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center border border-white/12 bg-[#0D1017] text-[#60A5FA]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#646D80] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-medium text-[#F4F6FA] transition-colors hover:text-[#60A5FA] sm:text-base"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono-tech text-[11px] tracking-wider text-[#D4D8E0] uppercase transition-colors hover:border-[#3B82F6] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between border border-white/12 bg-white/[0.02] p-4 transition-colors hover:border-[#3B82F6]/50 sm:p-5"
              >
                <div>
                  <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#646D80] uppercase">
                    GitHub Profile
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F6FA] sm:text-base">
                    {PROFILE.githubUrl}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#9CA3B4] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#60A5FA]" />
              </a>
            </div>
          </motion.div>

          {/* Right Direct Mail Composer */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-editorial p-6 sm:p-8 lg:col-span-6"
          >
            <div className="border-b border-white/[0.08] pb-4">
              <p className="font-mono-tech text-xs tracking-[0.16em] text-[#60A5FA] uppercase">
                Quick Brief Composer
              </p>
              <p className="mt-1 text-sm text-[#9CA3B4]">
                Draft your note below to open directly in your default email client.
              </p>
            </div>

            <form onSubmit={handleComposeSubmit} className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono-tech text-[11px] tracking-[0.14em] text-[#9CA3B4] uppercase"
                >
                  Topic / Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g., AI Project Collaboration or Hackathon Team"
                  className="mt-2 w-full border border-white/12 bg-[#07080B]/80 px-4 py-3 text-sm text-[#F4F6FA] placeholder-[#646D80] transition-colors focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-tech text-[11px] tracking-[0.14em] text-[#9CA3B4] uppercase"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about what you're building or exploring..."
                  className="mt-2 w-full resize-none border border-white/12 bg-[#07080B]/80 px-4 py-3 text-sm text-[#F4F6FA] placeholder-[#646D80] transition-colors focus:border-[#3B82F6] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2.5 border border-[#3B82F6] bg-[#3B82F6] px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-[#2563EB] hover:shadow-[0_0_24px_rgba(59,130,246,0.3)]"
                >
                  <Send className="h-4 w-4" />
                  <span>Compose Email</span>
                </button>

                {launched && (
                  <span className="font-mono-tech text-xs text-emerald-400">
                    Opening email client...
                  </span>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
