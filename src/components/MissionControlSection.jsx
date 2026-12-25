import { useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail } from 'lucide-react';
import { m, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

const CHANNEL_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: LeetCodeIcon,
  email: Mail,
};

export default function MissionControlSection() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const { missionControl, meta } = portfolioData;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(missionControl.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = missionControl.email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2200);
      } else {
        window.location.href = `mailto:${missionControl.email}`;
      }
    }
  };

  return (
    <>
      <section
        id="mission-control"
        aria-labelledby="mission-control-heading"
        className="relative scroll-mt-20 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeader
            title={missionControl.title}
            headingId="mission-control-heading"
          />

          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="studio-panel relative overflow-hidden rounded-2xl"
          >
            {/* Subtle celestial reticle */}
            <svg
              aria-hidden="true"
              width="340"
              height="340"
              viewBox="0 0 340 340"
              fill="none"
              className="pointer-events-none absolute -right-24 -top-28 opacity-20"
            >
              <circle cx="170" cy="170" r="150" stroke="#19BFFF" strokeWidth="1" strokeDasharray="4 8" />
              <circle cx="170" cy="170" r="105" stroke="#792BFF" strokeWidth="1" />
              <circle cx="170" cy="170" r="60" stroke="#D65BFF" strokeWidth="1" strokeDasharray="2 6" />
            </svg>

            {/* Statement & Primary Actions */}
            <div className="relative flex flex-col justify-between gap-6 border-b border-white/[0.08] p-6 sm:p-10 lg:flex-row lg:items-center">
              <p className="font-display max-w-xl text-2xl font-bold leading-snug text-white sm:text-3xl">
                <span className="gradient-text">{missionControl.quote}</span>
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-[#19BFFF]/45 bg-[#0A0D27]/90 px-5 py-3 text-xs font-semibold text-white transition hover:border-[#19BFFF] hover:bg-[#19BFFF]/15 sm:text-sm"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#19BFFF]" aria-hidden="true" />
                      Copied Email
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-[#19BFFF]" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>

                <a
                  href={missionControl.resumeUrl}
                  download="Dhiraj_Kumar_Resume.pdf"
                  className="cta-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-semibold text-white transition hover:scale-[1.02] sm:text-sm"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </div>

            {/* Clean Hairline Channels Matrix (avoids boxed card-inside-card clutter) */}
            <div className="relative grid divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0">
              {missionControl.channels.map((channel, idx) => {
                const Icon = CHANNEL_ICONS[channel.id] || Mail;
                const isExternal = !channel.href.startsWith('mailto:');
                const borderClasses = [
                  idx % 2 === 0 ? 'sm:border-r sm:border-white/[0.08]' : '',
                  idx < 2 ? 'sm:border-b sm:border-white/[0.08]' : '',
                ]
                  .filter(Boolean)
                  .join(' ');

                return (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    className={`group relative flex items-center justify-between gap-4 px-6 py-5 transition-colors hover:bg-white/[0.03] sm:px-8 sm:py-6 ${borderClasses}`}
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-[#07091B] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3"
                        style={{
                          color: channel.accent,
                          boxShadow: `0 0 18px -8px ${channel.accent}`,
                        }}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-semibold text-white">
                          {channel.label}
                        </p>
                        <p className="truncate text-xs text-[#B8C0E0] sm:text-sm">
                          {channel.handle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#B8C0E0] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#19BFFF]"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </m.div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/[0.08] bg-[#050510]/95 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <p className="font-sans text-xs font-bold text-white sm:text-sm">
            {meta.name}
          </p>
          <a
            href="#launch"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 py-1.5 text-xs font-medium text-white transition hover:border-[#19BFFF] hover:text-[#19BFFF]"
          >
            Launch
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
