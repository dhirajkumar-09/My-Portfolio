import { m } from 'framer-motion';

export default function SectionHeader({ title, align = 'left', headingId }) {
  const alignment = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start';

  return (
    <m.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className={`mb-10 flex flex-col gap-3 sm:mb-12 ${alignment}`}
    >
      <div
        aria-hidden="true"
        className="h-[2px] w-12 rounded-full bg-gradient-to-r from-[#792BFF] via-[#19BFFF] to-[#D65BFF]"
      />
      <h2
        id={headingId}
        className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl"
      >
        {title}
      </h2>
    </m.div>
  );
}
