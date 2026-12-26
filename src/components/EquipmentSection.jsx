import { useState } from 'react';
import {
  Atom,
  Binary,
  Braces,
  Code2,
  Coffee,
  FileCode2,
  Flame,
  GitBranch,
  Laptop,
  LayoutGrid,
  Palette,
  RotateCcw,
  Terminal,
  Wind,
} from 'lucide-react';
import { m, useReducedMotion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { GitHubIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

const ITEM_ICONS = {
  C: Terminal,
  Java: Coffee,
  Python: Code2,
  JavaScript: Braces,
  React: Atom,
  HTML: FileCode2,
  CSS: Palette,
  'Tailwind CSS': Wind,
  Git: GitBranch,
  GitHub: GitHubIcon,
  Firebase: Flame,
  'VS Code': Laptop,
  'Data Structures and Algorithms': Binary,
};

export default function EquipmentSection() {
  const shouldReduceMotion = useReducedMotion();
  const { equipment } = portfolioData;

  const [viewMode, setViewMode] = useState('workbench');
  const [cliFilter, setCliFilter] = useState('all');
  const [cliSeed, setCliSeed] = useState(0);

  const standardCategories = equipment.categories.filter((c) => c.id !== 'core');
  const coreCategory = equipment.categories.find((c) => c.id === 'core');

  const visibleCliCategories =
    cliFilter === 'all'
      ? equipment.categories
      : equipment.categories.filter((c) => c.id === cliFilter);

  const totalSkillsCount = equipment.categories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <section
      id="equipment"
      aria-labelledby="equipment-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader title={equipment.title} headingId="equipment-heading" />

          {/* Mode Toggle: Visual Workbench vs Blueprint Terminal CLI */}
          <div
            role="group"
            aria-label="Equipment display mode"
            className="mb-8 inline-flex self-start rounded-full border border-white/15 bg-[#080B20]/90 p-1 sm:mb-12 sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('workbench')}
              aria-pressed={viewMode === 'workbench'}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                viewMode === 'workbench'
                  ? 'bg-gradient-to-r from-[#792BFF]/50 to-[#19BFFF]/35 text-white shadow-[0_0_16px_-4px_rgba(25,191,255,0.5)]'
                  : 'text-[#B8C0E0] hover:text-white'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Workbench
            </button>
            <button
              type="button"
              onClick={() => setViewMode('cli')}
              aria-pressed={viewMode === 'cli'}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                viewMode === 'cli'
                  ? 'bg-gradient-to-r from-[#792BFF]/50 to-[#19BFFF]/35 text-white shadow-[0_0_16px_-4px_rgba(25,191,255,0.5)]'
                  : 'text-[#B8C0E0] hover:text-white'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              Terminal CLI
            </button>
          </div>
        </div>

        {viewMode === 'workbench' ? (
          <m.div
            key="workbench-view"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="studio-panel overflow-hidden rounded-2xl"
          >
            {/* Three hairline-separated equipment tracks */}
            <div className="grid divide-y divide-white/[0.08] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {standardCategories.map((category, catIdx) => (
                <div key={category.id} className="p-6 sm:p-7">
                  <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-3.5">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{
                          backgroundColor: category.accent,
                          boxShadow: `0 0 10px ${category.accent}`,
                        }}
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-sm font-bold tracking-wide text-white sm:text-base">
                        {category.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] text-[#8E98BC]">
                      0{catIdx + 1}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                    {category.items.map((name) => {
                      const IconComponent = ITEM_ICONS[name] || Code2;

                      return (
                        <div
                          key={name}
                          className="group flex items-center gap-3.5 rounded-xl border border-white/[0.07] bg-white/[0.025] px-4 py-3 transition duration-200 hover:translate-x-1 hover:border-[#19BFFF]/40 hover:bg-[#0D1132]"
                        >
                          <span
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#07091B] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
                            style={{
                              color: category.accent,
                              boxShadow: `0 0 16px -8px ${category.accent}`,
                            }}
                          >
                            <IconComponent className="h-4.5 w-4.5" aria-hidden="true" />
                          </span>
                          <span className="text-sm font-medium text-white">
                            {name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Core Discipline Strip */}
            {coreCategory && (
              <div className="flex flex-col justify-between gap-5 border-t border-white/[0.08] bg-white/[0.015] px-6 py-5 sm:flex-row sm:items-center sm:px-7 sm:py-6">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#19BFFF]/40 bg-[#19BFFF]/12 text-[#19BFFF] shadow-[0_0_20px_-8px_rgba(25,191,255,0.65)]">
                    <Binary className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-mono text-[11px] font-semibold tracking-[0.2em] text-[#7CE0FF] uppercase">
                      {coreCategory.title}
                    </h3>
                    <p className="font-display mt-0.5 text-base font-bold text-white sm:text-lg">
                      {coreCategory.items[0]}
                    </p>
                  </div>
                </div>

                <svg
                  aria-hidden="true"
                  width="200"
                  height="52"
                  viewBox="0 0 200 52"
                  fill="none"
                  className="hidden shrink-0 sm:block"
                >
                  <m.path
                    d="M14 38 L56 14 L102 36 L146 12 L186 32"
                    stroke="url(#dsaGraph)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={shouldReduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 1.0, ease: 'easeOut' }}
                  />
                  <circle cx="14" cy="38" r="4" fill="#792BFF" stroke="#FFFFFF" strokeWidth="1.2" />
                  <circle cx="56" cy="14" r="4" fill="#19BFFF" stroke="#FFFFFF" strokeWidth="1.2" />
                  <circle cx="102" cy="36" r="4" fill="#D65BFF" stroke="#FFFFFF" strokeWidth="1.2" />
                  <circle cx="146" cy="12" r="4" fill="#19BFFF" stroke="#FFFFFF" strokeWidth="1.2" />
                  <circle cx="186" cy="32" r="4" fill="#792BFF" stroke="#FFFFFF" strokeWidth="1.2" />

                  <defs>
                    <linearGradient id="dsaGraph" x1="14" y1="25" x2="186" y2="25" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#792BFF" />
                      <stop offset="0.5" stopColor="#19BFFF" />
                      <stop offset="1" stopColor="#D65BFF" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            )}
          </m.div>
        ) : (
          <m.div
            key={`cli-${cliFilter}-${cliSeed}`}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="studio-panel overflow-hidden rounded-2xl border border-[#19BFFF]/25 bg-[#040611]"
          >
            {/* Terminal Window Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#090D22] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#D65BFF]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#792BFF]/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#19BFFF]/85" />
                </div>
                <span className="font-mono text-xs text-[#A8B8E6]">
                  dhiraj@orbit:~/equipment
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {['all', ...equipment.categories.map((c) => c.id)].map((filterId) => (
                  <button
                    key={filterId}
                    type="button"
                    onClick={() => setCliFilter(filterId)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                      cliFilter === filterId
                        ? 'border border-[#19BFFF]/55 bg-[#19BFFF]/15 text-[#7CE0FF]'
                        : 'border border-white/10 bg-white/[0.03] text-[#98A6CE] hover:text-white'
                    }`}
                  >
                    --{filterId}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCliSeed((s) => s + 1)}
                  aria-label="Replay CLI command output"
                  className="ml-1 inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#98A6CE] transition hover:border-[#19BFFF]/50 hover:text-white"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Replay
                </button>
              </div>
            </div>

            {/* Scoped Blueprint CLI Output (zero global grid leak) */}
            <div
              className="space-y-6 p-6 font-mono sm:p-8"
              style={{
                backgroundImage:
                  'linear-gradient(rgba(25,191,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(25,191,255,0.04) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            >
              <div className="space-y-1 text-xs sm:text-sm">
                <p className="text-[#7CE0FF]">
                  <span className="text-[#D65BFF]">$</span> inspect-equipment --{cliFilter}
                </p>
                <p className="text-[#94A3CE]">
                  &gt; {totalSkillsCount} modules indexed across {equipment.categories.length} tracks
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                {visibleCliCategories.map((category, cIdx) => (
                  <div
                    key={category.id}
                    className="rounded-xl border border-white/10 bg-[#06091A]/90 p-5"
                  >
                    <p className="mb-3.5 text-xs font-semibold tracking-wider text-[#9BB0EA]">
                      $ ls {category.id}/
                    </p>
                    <div className="flex flex-wrap gap-2.5">
                      {category.items.map((name, iIdx) => {
                        const IconComponent = ITEM_ICONS[name] || Code2;
                        return (
                          <m.span
                            key={name}
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, delay: cIdx * 0.06 + iIdx * 0.04 }}
                            className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 font-sans text-xs font-medium text-white transition hover:border-[#19BFFF]/55 hover:bg-[#19BFFF]/12"
                          >
                            <IconComponent
                              className="h-3.5 w-3.5"
                              style={{ color: category.accent }}
                              aria-hidden="true"
                            />
                            {name}
                          </m.span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </div>
    </section>
  );
}
