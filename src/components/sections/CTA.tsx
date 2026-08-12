import { motion } from 'framer-motion'
import { Button } from '../ui/Button'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function CTA() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="relative overflow-hidden" aria-labelledby="cta-heading">
      <div className="gradient-cta relative section-pad">
        {!reduced && (
          <motion.div
            className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl"
            aria-hidden
            animate={{ x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        {!reduced && (
          <motion.div
            className="pointer-events-none absolute right-1/5 -bottom-16 h-64 w-64 rounded-full bg-medical-400/20 blur-3xl"
            aria-hidden
            animate={{ x: [0, -40, 0], y: [0, -25, 0] }}
            transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <div className="container-narrow relative z-10 text-center">
          <motion.h2
            id="cta-heading"
            className="text-balance text-[clamp(1.75rem,3.5vw,2.75rem)] font-bold tracking-tight text-white"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            Let&apos;s Build a Better Way Forward
          </motion.h2>
          <motion.p
            className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Whether you need support for your medical practice or professional recruitment solutions
            for your organization, DMC is ready to help.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Button href="#contact" variant="light" size="lg" showArrow>
              Discuss Your Needs
            </Button>
            <Button href="#contact" variant="outline" size="lg">
              Contact DMC
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
