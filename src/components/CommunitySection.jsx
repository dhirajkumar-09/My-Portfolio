import { useRef } from 'react';
import { ExternalLink, GitMerge, Orbit, RefreshCw, Rocket } from 'lucide-react';
import { m, useInView, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import AnimatedCounter from './AnimatedCounter';
import { useGitHubMergedPRs } from '../hooks/useGitHubMergedPRs';
import { portfolioData } from '../data/portfolio';

const MILESTONE_ICONS = [Orbit, GitMerge, Rocket];
const REPO_COLORS = ['#792BFF', '#19BFFF', '#D65BFF', '#68E1FD', '#9E7BFF'];

export default function CommunitySection() {
  const shouldReduceMotion = useReducedMotion();
  const timelineRef = useRef(null);
  const isInView = useInView(timelineRef, { once: true, amount: 0.25 });
  const { community } = portfolioData;
  const {
    totalMergedPRs,
    breakdown,
    isLive,
    isRefreshing,
    refresh,
  } = useGitHubMergedPRs();

  return (
    <section
      id="community"
      aria-labelledby="community-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader title={community.title} headingId="community-heading" />

        <div ref={timelineRef} className="relative pl-8 sm:pl-14">
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-[15px] top-4 w-[2px] rounded-full bg-white/10 sm:left-[23px]"
          />

          <m.div
            aria-hidden="true"
            initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
            animate={
              shouldReduceMotion || isInView ? { scaleY: 1 } : { scaleY: 0 }
            }
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top' }}
            className="absolute bottom-4 left-[15px] top-4 w-[2px] rounded-full bg-gradient-to-b from-[#792BFF] via-[#19BFFF] to-[#D65BFF] shadow-[0_0_16px_rgba(25,191,255,0.85)] sm:left-[23px]"
          />

          <ol className="flex flex-col gap-7">
            {community.milestones.map((milestone, idx) => {
              const Icon = MILESTONE_ICONS[idx] || Orbit;
              const isPRMilestone = Boolean(milestone.breakdown);
              const activeBreakdown = isPRMilestone ? breakdown : null;

              return (
                <m.li
                  key={milestone.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.48, delay: idx * 0.14 }}
                  className="relative"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-8 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-[#19BFFF]/70 bg-[#050510] shadow-[0_0_20px_rgba(121,43,255,0.65)] sm:-left-14 sm:h-12 sm:w-12"
                  >
                    <Icon
                      className="h-4 w-4 sm:h-5 sm:w-5"
                      style={{ color: milestone.accent }}
                    />
                  </span>

                  <div className="studio-panel rounded-2xl p-6 sm:p-8">
                    {isPRMilestone ? (
                      <>
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <span className="inline-flex items-center gap-2 rounded-full border border-[#19BFFF]/35 bg-[#19BFFF]/10 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#7CE0FF] uppercase">
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${
                                isLive
                                  ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]'
                                  : 'bg-[#19BFFF]'
                              }`}
                            />
                            {isLive ? 'Live · GitHub' : milestone.label}
                          </span>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={refresh}
                              disabled={isRefreshing}
                              aria-label="Sync live merged pull requests from GitHub"
                              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#C7D0EB] transition hover:border-[#19BFFF]/60 hover:text-white disabled:opacity-60"
                            >
                              <RefreshCw
                                className={`h-3 w-3 text-[#19BFFF] ${
                                  isRefreshing ? 'animate-spin' : ''
                                }`}
                                aria-hidden="true"
                              />
                              Sync
                            </button>

                            <a
                              href="https://github.com/pulls?q=is%3Apr+author%3Adhirajkumar-09+is%3Amerged"
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="View merged pull requests on GitHub"
                              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#C7D0EB] transition hover:border-[#19BFFF]/60 hover:text-white"
                            >
                              GitHub
                              <ExternalLink className="h-3 w-3 text-[#19BFFF]" aria-hidden="true" />
                            </a>
                          </div>
                        </div>

                        <h3 className="font-display mt-3.5 text-lg font-bold text-white sm:text-xl">
                          <AnimatedCounter value={totalMergedPRs} /> merged pull requests
                        </h3>

                        <div className="mt-5 space-y-4">
                          <div
                            aria-hidden="true"
                            className="flex h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06] p-[1px]"
                          >
                            {activeBreakdown.map((entry, repoIdx) => {
                              const total =
                                totalMergedPRs ||
                                activeBreakdown.reduce((sum, item) => sum + item.count, 0);
                              return (
                                <m.div
                                  key={entry.repo}
                                  initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                                  whileInView={{ scaleX: 1 }}
                                  viewport={{ once: true, amount: 0.3 }}
                                  transition={{ duration: 0.7, delay: 0.12 + repoIdx * 0.08 }}
                                  style={{
                                    width: `${(entry.count / total) * 100}%`,
                                    backgroundColor: REPO_COLORS[repoIdx % REPO_COLORS.length],
                                    transformOrigin: 'left',
                                  }}
                                  className="h-full shrink-0 first:rounded-l-full last:rounded-r-full"
                                />
                              );
                            })}
                          </div>

                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {activeBreakdown.map((entry, repoIdx) => {
                              const color = REPO_COLORS[repoIdx % REPO_COLORS.length];
                              return (
                                <div
                                  key={entry.repo}
                                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#06071A]/90 px-4 py-3.5 transition hover:-translate-y-0.5 hover:border-[#19BFFF]/45"
                                >
                                  <div className="flex min-w-0 items-center gap-2.5">
                                    <span
                                      aria-hidden="true"
                                      className="h-2 w-2 shrink-0 rounded-full"
                                      style={{ backgroundColor: color }}
                                    />
                                    <span className="truncate font-mono text-xs text-[#E4E9FA] sm:text-sm">
                                      {entry.repo}
                                    </span>
                                  </div>
                                  <span className="ml-3 shrink-0 rounded-full border border-[#19BFFF]/40 bg-[#19BFFF]/12 px-2.5 py-0.5 font-display text-xs font-bold text-[#7CE0FF]">
                                    {entry.count}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </>
                    ) : (
                      <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                        {milestone.title}
                      </h3>
                    )}
                  </div>
                </m.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
