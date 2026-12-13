import { motion } from 'framer-motion';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  gradient?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  gradient = false,
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'text-center max-w-2xl mx-auto mb-14' : 'max-w-2xl mb-14'}
    >
      <div
        className={`inline-flex items-center gap-2.5 font-mono text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-zinc-500 ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="h-px w-5 bg-zinc-700" aria-hidden="true" />
        <span>{eyebrow}</span>
        {isCentered && <span className="h-px w-5 bg-zinc-700" aria-hidden="true" />}
      </div>

      <h2
        className={`mt-3 text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight ${
          gradient ? 'gradient-text' : 'text-white'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-zinc-400">
          {description}
        </p>
      )}
    </motion.div>
  );
}
