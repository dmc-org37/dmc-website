import { motion } from 'framer-motion'
import { ArrowRight, Building2, UserRound } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

export function Recruitment() {
  const reduced = usePrefersReducedMotion()

  return (
    <section
      id="recruitment"
      className="section-pad relative overflow-hidden bg-navy-900"
      aria-labelledby="recruitment-heading"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-teal-600/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-medical-500/10 blur-3xl" />
      </div>

      <div className="container-wide relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Recruitment & Staffing"
              title="Comprehensive Recruitment Solutions Across Industries"
              light
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-base leading-relaxed text-white/70">
                We provide professional recruitment and staffing solutions across a wide range of
                industries, including Information Technology, Engineering, Warehouse & Logistics,
                Nuclear, Healthcare, and Legal services.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                Our team of experienced recruitment professionals is committed to identifying highly
                qualified candidates who match our clients’ specific requirements.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-base leading-relaxed text-white/70">
                With industry expertise and a strong talent network, we successfully place candidates
                across diverse roles and sectors, helping businesses build reliable and
                high-performing teams.
              </p>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-8">
                <Button href="#contact" variant="primary" size="lg" showArrow>
                  Discuss Hiring Needs
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Matching visualization */}
          <Reveal delay={0.15}>
            <div
              className="relative mx-auto flex max-w-md flex-col items-center gap-0 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
              aria-hidden
            >
              <div className="flex w-full items-center justify-between gap-4">
                <motion.div
                  className="flex flex-col items-center gap-2"
                  animate={reduced ? undefined : { y: [0, -4, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-medical-400/40 bg-medical-500/20 text-medical-300">
                    <UserRound className="h-7 w-7" />
                  </div>
                  <span className="text-xs font-semibold text-white/70">Candidate</span>
                </motion.div>

                <div className="flex flex-1 flex-col items-center gap-1">
                  <motion.div
                    className="h-0.5 w-full origin-left rounded-full bg-gradient-to-r from-medical-400 to-teal-400"
                    animate={reduced ? undefined : { scaleX: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                  <ArrowRight className="h-4 w-4 text-teal-400" />
                </div>

                <motion.div
                  className="flex flex-col items-center gap-2"
                  animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-medical-500 to-teal-600 font-serif text-lg font-bold text-white shadow-lg shadow-teal-600/30">
                    DMC
                  </div>
                  <span className="text-xs font-semibold text-teal-300">Match</span>
                </motion.div>

                <div className="flex flex-1 flex-col items-center gap-1">
                  <motion.div
                    className="h-0.5 w-full origin-left rounded-full bg-gradient-to-r from-teal-400 to-medical-400"
                    animate={reduced ? undefined : { scaleX: [0.4, 1, 0.4], opacity: [0.4, 1, 0.4] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  />
                  <ArrowRight className="h-4 w-4 text-medical-300" />
                </div>

                <motion.div
                  className="flex flex-col items-center gap-2"
                  animate={reduced ? undefined : { y: [0, 4, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-teal-400/40 bg-teal-600/20 text-teal-300">
                    <Building2 className="h-7 w-7" />
                  </div>
                  <span className="text-xs font-semibold text-white/70">Company</span>
                </motion.div>
              </div>

              <p className="mt-8 text-center text-sm leading-relaxed text-white/55">
                Candidate → DMC → Company — connecting qualified professionals with organizations
                that need them.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
