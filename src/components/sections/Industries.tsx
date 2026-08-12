import { motion } from 'framer-motion'
import {
  Atom,
  Cpu,
  HeartPulse,
  Scale,
  Settings2,
  Warehouse,
} from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const INDUSTRIES = [
  {
    icon: Cpu,
    title: 'Information Technology',
    description: 'Technology professionals aligned with evolving digital and infrastructure needs.',
  },
  {
    icon: Settings2,
    title: 'Engineering',
    description: 'Engineering talent to support technical projects and operational excellence.',
  },
  {
    icon: Warehouse,
    title: 'Warehouse & Logistics',
    description: 'Staffing support for logistics, distribution, and warehouse operations.',
  },
  {
    icon: Atom,
    title: 'Nuclear',
    description: 'Specialized recruitment for roles requiring precision and industry awareness.',
  },
  {
    icon: HeartPulse,
    title: 'Healthcare',
    description: 'Connecting healthcare organizations with qualified professionals.',
  },
  {
    icon: Scale,
    title: 'Legal Services',
    description: 'Recruitment support for legal teams and professional service environments.',
  },
]

export function Industries() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="section-pad bg-surface-50" aria-labelledby="industries-heading">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Recruitment Expertise Across Multiple Sectors"
          description="DMC supports hiring needs across a diverse range of industries with focused recruitment and staffing solutions."
          align="center"
          className="mb-12"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, i) => (
            <motion.article
              key={industry.title}
              className="group relative overflow-hidden rounded-2xl border border-surface-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-teal-600/35 hover:shadow-xl hover:shadow-navy-900/5"
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <div
                className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-medical-500 to-teal-600 transition-all duration-300 group-hover:w-full"
                aria-hidden
              />
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-teal-400 transition duration-300 group-hover:rotate-3 group-hover:scale-105 group-hover:bg-teal-600 group-hover:text-white">
                <industry.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="text-lg font-bold text-navy-900">{industry.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{industry.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
