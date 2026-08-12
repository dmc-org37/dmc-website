import { motion } from 'framer-motion'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}: SectionHeadingProps) {
  const reduced = usePrefersReducedMotion()
  const alignClass = align === 'center' ? 'mx-auto text-center' : 'text-left'

  return (
    <motion.div
      className={`max-w-3xl ${alignClass} ${className}`}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-semibold tracking-[0.18em] uppercase ${
            light ? 'text-teal-400' : 'text-teal-700'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-balance text-[clamp(1.75rem,3.5vw,2.75rem)] leading-tight font-bold tracking-tight ${
          light ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[clamp(1rem,1.4vw,1.125rem)] leading-relaxed ${
            light ? 'text-white/75' : 'text-ink-500'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
