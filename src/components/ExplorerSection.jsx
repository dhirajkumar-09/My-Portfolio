import { ArrowUpRight, Code2, GraduationCap, Users } from 'lucide-react';
import { m, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import AnimatedCounter from './AnimatedCounter';
import { portfolioData } from '../data/portfolio';

export default function ExplorerSection() {
  const shouldReduceMotion = useReducedMotion();
  const { explorer } = portfolioData;

  return (
    <section
      id="explorer"
      aria-labelledby="explorer-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader title={explorer.title} headingId="explorer-heading" />

        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial narrative */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="relative pl-5 sm:pl-7 lg:col-span-6"
          >
            <m.div
              aria-hidden="true"
              initial={shouldReduceMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: 'top' }}
              className="absolute bottom-1 left-0 top-1 w-[3px] rounded-full bg-gradient-to-b from-[#792BFF] via-[#19BFFF] to-[#D65BFF]"
            />
            <p className="text-xl leading-[1.65] font-light text-white/95 sm:text-2xl">
              {explorer.bio}
            </p>
          </m.div>

          {/* Architectural dossier ledger */}
          <m.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="studio-panel overflow-hidden rounded-2xl divide-y divide-white/[0.08] lg:col-span-6"
          >
            <article className="group flex flex-wrap items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-white/[0.025] sm:px-6">
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#792BFF]/40 bg-[#792BFF]/12 text-[#D65BFF] transition-transform duration-300 group-hover:scale-105">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-white sm:text-base">
                    {explorer.education.degree}
                  </h3>
                  <p className="mt-1 text-xs text-[#C7D0EB] sm:text-sm">
                    {explorer.education.institution}
                  </p>
                </div>
              </div>
              <span className="shrink-0 rounded-md border border-[#19BFFF]/30 bg-[#19BFFF]/10 px-2.5 py-1 font-mono text-xs font-medium text-[#7CE0FF]">
                {explorer.education.period}
              </span>
            </article>

            <article className="group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-white/[0.025] sm:px-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D65BFF]/40 bg-[#D65BFF]/12 text-[#D65BFF] transition-transform duration-300 group-hover:scale-105">
                <Users className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-sm font-bold text-white sm:text-base">
                {explorer.club.role}
              </h3>
            </article>

            <a
              href={explorer.leetcode.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-between gap-4 px-5 py-5 transition-colors hover:bg-[#19BFFF]/[0.06] sm:px-6"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#19BFFF]/45 bg-[#19BFFF]/12 text-[#19BFFF] transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3">
                  <Code2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-xl font-bold text-[#7CE0FF] sm:text-2xl">
                    <AnimatedCounter value={150} suffix="+" />
                  </p>
                  <p className="text-xs font-medium text-[#E2E8FA] sm:text-sm">
                    {explorer.leetcode.label}
                  </p>
                </div>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-[#B8C0E0] transition-all group-hover:border-[#19BFFF]/50 group-hover:bg-[#19BFFF]/15 group-hover:text-[#19BFFF]">
                <ArrowUpRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </a>
          </m.div>
        </div>
      </div>
    </section>
  );
}
