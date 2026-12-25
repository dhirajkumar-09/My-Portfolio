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
  Palette,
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

  const standardCategories = equipment.categories.filter((c) => c.id !== 'core');
  const coreCategory = equipment.categories.find((c) => c.id === 'core');

  return (
    <section
      id="equipment"
      aria-labelledby="equipment-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader title={equipment.title} headingId="equipment-heading" />

        <m.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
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
                  id="dsaSignalPath"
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
      </div>
    </section>
  );
}
