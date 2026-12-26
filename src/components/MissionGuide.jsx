import { useEffect, useState } from 'react';
import { ArrowUpRight, Bot, Download, Sparkles, X } from 'lucide-react';
import { portfolioData } from '../data/portfolio';
import { useGitHubMergedPRs } from '../hooks/useGitHubMergedPRs';

const TOPICS = [
  { id: 'about', label: 'About Dhiraj' },
  { id: 'projects', label: 'Featured Missions' },
  { id: 'prs', label: 'Live GitHub PRs' },
  { id: 'stack', label: 'Tech Equipment' },
  { id: 'contact', label: 'Contact & Resume' },
];

export default function MissionGuide() {
  const [open, setOpen] = useState(false);
  const [topicId, setTopicId] = useState('about');
  const { totalMergedPRs, breakdown, isLive } = useGitHubMergedPRs();

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const scrollToSection = (sectionId) => {
    setOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  const renderReply = () => {
    const { explorer, equipment, missions, missionControl } = portfolioData;

    switch (topicId) {
      case 'about':
        return {
          title: 'Dhiraj Kumar — Explorer Brief',
          body: `${explorer.bio} Currently pursuing ${explorer.education.degree} at ${explorer.education.institution} (${explorer.education.period}), active in ${explorer.club.role}, with ${explorer.leetcode.count} ${explorer.leetcode.label}.`,
          action: { label: 'Jump to Explorer', section: 'explorer' },
        };
      case 'projects':
        return {
          title: `${missions.projects.length} Missions Completed`,
          body: missions.projects
            .map((p) => `${p.title} (${p.tech.slice(0, 3).join(', ')})`)
            .join(' · '),
          action: { label: 'Inspect Missions', section: 'missions' },
        };
      case 'prs': {
        const topRepos = breakdown
          .slice(0, 3)
          .map((r) => `${r.repo} (${r.count})`)
          .join(', ');
        return {
          title: `${totalMergedPRs} Merged Pull Requests${isLive ? ' · Live Sync' : ''}`,
          body: `Kharagpur Winter of Code 2026 contributor. Top repositories: ${topRepos}.`,
          action: { label: 'View PR Breakdown', section: 'community' },
        };
      }
      case 'stack':
        return {
          title: 'Mission Equipment Stack',
          body: equipment.categories
            .map((cat) => `${cat.title}: ${cat.items.join(', ')}`)
            .join(' | '),
          action: { label: 'Open Workbench / CLI', section: 'equipment' },
        };
      case 'contact':
        return {
          title: 'Direct Transmission Channels',
          body: `Email: ${missionControl.email} · GitHub, LinkedIn, and LeetCode (150+ Solved) are linked in Mission Control.`,
          action: { label: 'Go to Mission Control', section: 'mission-control' },
        };
      default:
        return null;
    }
  };

  const reply = renderReply();

  return (
    <div className="fixed bottom-4 right-4 z-30 sm:bottom-6 sm:right-6">
      {open && (
        <div
          role="dialog"
          aria-label="Mission Guide assistant"
          className="mb-3 w-[calc(100vw-2rem)] max-w-sm overflow-hidden rounded-2xl border border-[#19BFFF]/40 bg-[#07091D]/95 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_32px_-12px_rgba(25,191,255,0.45)] backdrop-blur-xl"
        >
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B0F2B]/90 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#19BFFF]/50 bg-[#19BFFF]/15 text-[#7CE0FF]">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-xs font-bold text-white">
                  Mission Guide
                </p>
                <p className="font-mono text-[10px] text-[#9FB2DF]">
                  Portfolio Navigator
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Mission Guide"
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#B8C0E0] transition hover:border-[#19BFFF] hover:text-white"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-4 p-4">
            {/* Active Brief Card */}
            {reply && (
              <div className="rounded-xl border border-white/10 bg-[#050614] p-3.5">
                <p className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#7CE0FF]">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  {reply.title}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#D7E0FA]">
                  {reply.body}
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollToSection(reply.action.section)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#19BFFF]/45 bg-[#19BFFF]/15 px-3 py-1 text-[11px] font-semibold text-white transition hover:bg-[#19BFFF]/25"
                  >
                    {reply.action.label}
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>

                  {topicId === 'contact' && (
                    <a
                      href={portfolioData.meta.resumeUrl}
                      download="Dhiraj_Kumar_Resume.pdf"
                      className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold text-white transition hover:border-[#D65BFF]"
                    >
                      <Download className="h-3 w-3 text-[#D65BFF]" aria-hidden="true" />
                      Resume
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* Quick Prompt Chips */}
            <div>
              <p className="mb-2 font-mono text-[10px] tracking-[0.16em] text-[#9FB2DF] uppercase">
                Ask About
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TOPICS.map((topic) => {
                  const isActive = topic.id === topicId;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setTopicId(topic.id)}
                      className={`rounded-full px-3 py-1 text-[11px] font-medium transition ${
                        isActive
                          ? 'border border-[#19BFFF]/60 bg-[#19BFFF]/20 text-white'
                          : 'border border-white/12 bg-white/[0.03] text-[#B8C0E0] hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {topic.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Guide Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={open ? 'Close Mission Guide' : 'Open Mission Guide'}
        className="group ml-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#19BFFF]/55 bg-[#090D26]/95 text-[#7CE0FF] shadow-[0_8px_28px_rgba(0,0,0,0.65),0_0_22px_-6px_rgba(25,191,255,0.7)] transition hover:scale-105 hover:border-white hover:text-white"
      >
        {open ? (
          <X className="h-5 w-5" aria-hidden="true" />
        ) : (
          <Bot className="h-5 w-5 transition-transform group-hover:rotate-6" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
