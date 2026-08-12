import { motion } from 'framer-motion'
import {
  Handshake,
  Layers,
  Shield,
  Target,
  UserCheck,
  Workflow,
} from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const BENEFITS = [
  {
    icon: Layers,
    title: 'Industry Expertise',
    description:
      'Professional recruitment and operational support across diverse industries.',
  },
  {
    icon: Target,
    title: 'Personalized Solutions',
    description: "Solutions designed around each client's specific requirements.",
  },
  {
    icon: Shield,
    title: 'Reliable Support',
    description: 'Consistent communication and dependable administrative assistance.',
  },
  {
    icon: UserCheck,
    title: 'Qualified Talent',
    description:
      'Focused recruitment efforts to identify candidates aligned with client needs.',
  },
  {
    icon: Workflow,
    title: 'Operational Efficiency',
    description:
      'Support designed to help organizations improve workflows and reduce administrative complexity.',
  },
  {
    icon: Handshake,
    title: 'Professional Partnership',
    description:
      'We work alongside clients as a trusted extension of their organization.',
  },
]

export function WhyChoose() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="why-dmc" className="section-pad bg-surface-50" aria-labelledby="why-heading">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Why Choose DMC"
          title="Why Organizations Choose DMC"
          description="We combine operational reliability with recruitment expertise to support organizations that need both efficiency and the right people."
          align="center"
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map((benefit, i) => (
            <motion.article
              key={benefit.title}
              className="rounded-2xl border border-surface-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-navy-900/15 hover:shadow-lg hover:shadow-navy-900/5"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-gradient-to-br from-navy-900 to-navy-700 text-teal-300">
                <benefit.icon className="h-5 w-5" aria-hidden />
              </div>
              <h3 className="text-lg font-bold text-navy-900">{benefit.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{benefit.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
