import { ExternalLink } from 'lucide-react';
import { m, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { GitHubIcon } from './BrandIcons';
import { portfolioData } from '../data/portfolio';

function MissionCard({ project, index, shouldReduceMotion }) {
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const displayUrl = (project.liveUrl || project.codeUrl).replace(/^https?:\/\//, '');

  const handlePointerMove = (event) => {
    if (shouldReduceMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;
    event.currentTarget.style.setProperty('--mx', `${px}%`);
    event.currentTarget.style.setProperty('--my', `${py}%`);

    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    rawRotateX.set(-relY * 7);
    rawRotateY.set(relX * 7);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <m.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      style={{ perspective: 1000 }}
      className="h-full"
    >
      <m.article
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={
          shouldReduceMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: 'preserve-3d' }
        }
        className="group relative h-full rounded-2xl p-[1.5px]"
      >
        {/* Orbit-glow border active on hover/focus */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl opacity-30 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
        >
          <div className="orbit-glow-ring absolute -inset-[55%]" />
        </div>

        <div
          style={{
            backgroundImage:
              'radial-gradient(320px circle at var(--mx, 50%) var(--my, 20%), rgba(25, 191, 255, 0.14), transparent 65%), linear-gradient(125deg, rgba(255,255,255,0.03) 0%, transparent 45%, rgba(214,91,255,0.04) 100%)',
          }}
          className="relative flex h-full flex-col overflow-hidden rounded-[calc(1rem-1.5px)] border border-white/10 bg-[#07091B] shadow-[0_1px_0_0_rgba(255,255,255,0.1)_inset]"
        >
          {/* Minimal browser window bar + real first-page screenshot */}
          <div className="flex items-center justify-between gap-3 border-b border-white/[0.07] bg-[#090B20] px-4 py-2.5">
            <div className="flex items-center gap-2" aria-hidden="true">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-[#D65BFF]/80" />
                <span className="h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-[#792BFF]/85" />
                <span className="h-2 w-2 rounded-full bg-white/20 transition-colors group-hover:bg-[#19BFFF]/85" />
              </div>
              <span className="font-mono text-[10px] font-semibold text-[#7CE0FF]/75">
                0{index + 1}
              </span>
            </div>
            <span className="truncate font-mono text-[11px] text-[#98A4CC]">
              {displayUrl}
            </span>
          </div>

          <div className="relative overflow-hidden border-b border-white/[0.08] bg-[#050510]">
            <img
              src={project.previewImage}
              alt={project.previewAlt}
              width="640"
              height="360"
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07091B] via-transparent to-transparent opacity-65"
            />
            {!shouldReduceMotion && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-[450%]"
              />
            )}
          </div>

          <div className="flex flex-1 flex-col p-6">
            <h3 className="font-display text-lg font-bold text-white sm:text-xl">
              {project.title}
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#C7D0EB]">
              {project.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
              {project.tech.map((tag) => (
                <li
                  key={tag}
                  className="rounded-md border border-white/10 bg-white/[0.035] px-2.5 py-1 text-[11px] font-medium text-[#DCE3FA] transition-colors group-hover:border-white/20"
                >
                  {tag}
                </li>
              ))}
            </ul>

            <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
              <a
                href={project.codeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-4 py-2 text-xs font-semibold text-white transition hover:border-[#19BFFF] hover:bg-[#19BFFF]/12"
              >
                <GitHubIcon className="h-4 w-4 text-[#19BFFF]" />
                Code
              </a>

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cta-primary inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:scale-[1.03]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_8px_#6ee7b7]"
                  />
                  Live
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </m.article>
    </m.div>
  );
}

export default function MissionsSection() {
  const shouldReduceMotion = useReducedMotion();
  const { missions } = portfolioData;

  return (
    <section
      id="missions"
      aria-labelledby="missions-heading"
      className="relative scroll-mt-20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader title={missions.title} headingId="missions-heading" />

        <div className="grid gap-7 md:grid-cols-2">
          {missions.projects.map((project, index) => (
            <MissionCard
              key={project.id}
              project={project}
              index={index}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
