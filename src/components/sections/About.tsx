import { motion } from 'framer-motion'
import { Briefcase, ClipboardList, HeartPulse, Users } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const VALUES = [
  {
    icon: HeartPulse,
    title: 'Healthcare Support',
    text: 'Specialized operational assistance for medical practices.',
  },
  {
    icon: Users,
    title: 'Recruitment Expertise',
    text: 'Connecting organizations with qualified professionals.',
  },
  {
    icon: ClipboardList,
    title: 'Administrative Solutions',
    text: 'Practical support that simplifies day-to-day workflows.',
  },
  {
    icon: Briefcase,
    title: 'Industry Knowledge',
    text: 'Insight across healthcare, technology, and professional sectors.',
  },
]

export function About() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="about" className="section-pad bg-white" aria-labelledby="about-heading">
      <div className="container-wide">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="About DMC"
              title="Professional Support. Practical Solutions."
              description="Dynamic Management & Consultations, LLC (DMC) is committed to supporting organizations through reliable operational, administrative, medical practice, and recruitment solutions."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-500">
                We work alongside our clients to simplify processes, improve workflow, connect
                organizations with qualified professionals, and create the operational foundation
                needed for long-term success.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 max-w-xl border-l-2 border-teal-600 pl-4 text-sm font-medium text-navy-800">
                Two complementary strengths: medical practice support and recruitment & staffing —
                delivered with enterprise-level professionalism.
              </p>
            </Reveal>
          </div>

          <div className="relative">
            <div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-medical-400/10 via-transparent to-teal-600/10"
              aria-hidden
            />
            <div className="relative grid gap-4 sm:grid-cols-2">
              {VALUES.map((item, i) => (
                <motion.div
                  key={item.title}
                  className="rounded-2xl border border-surface-200 bg-surface-50 p-5 transition duration-300 hover:-translate-y-1 hover:border-teal-600/30 hover:bg-white hover:shadow-lg hover:shadow-navy-900/5"
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                >
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-teal-400">
                    <item.icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="text-sm font-bold text-navy-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-500">{item.text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
