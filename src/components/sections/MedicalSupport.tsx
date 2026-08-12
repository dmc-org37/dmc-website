import { motion } from 'framer-motion'
import {
  CalendarCheck,
  ClipboardCheck,
  FileCheck2,
  FolderKanban,
  ShieldCheck,
  Workflow,
} from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const SERVICES = [
  {
    icon: ShieldCheck,
    title: 'Surgical Authorization & Benefits',
    description:
      'Support practices with authorization and benefits-related processes to help ensure surgical procedures are properly coordinated.',
  },
  {
    icon: FileCheck2,
    title: 'Surgical Authorization Management',
    description:
      'Professional management of surgical authorization workflows, documentation, and coordination.',
  },
  {
    icon: CalendarCheck,
    title: 'Surgical Scheduling / Booking',
    description:
      'Help practices organize and coordinate surgical scheduling and booking processes efficiently.',
  },
  {
    icon: ClipboardCheck,
    title: "Workers' Compensation Processing",
    description:
      'Administrative support for workers’ compensation-related processing and coordination.',
  },
  {
    icon: Workflow,
    title: 'Practice Workflow Optimization',
    description:
      'Identify opportunities to improve administrative processes, reduce inefficiencies, and create smoother practice workflows.',
  },
  {
    icon: FolderKanban,
    title: 'Administrative Support',
    description:
      'Reliable administrative assistance designed to help medical practices manage day-to-day operational requirements.',
  },
]

export function MedicalSupport() {
  const reduced = usePrefersReducedMotion()

  return (
    <section
      id="medical-services"
      className="section-pad bg-surface-50"
      aria-labelledby="medical-heading"
    >
      <div className="container-wide">
        <SectionHeading
          eyebrow="Medical Practice Support"
          title="Supporting Medical Practices With Reliable Operational Solutions"
          description="DMC supports medical practices with specialized administrative and operational services designed to simplify workflows, improve coordination, and help practices focus on delivering quality patient care."
          className="mb-12"
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <motion.article
              key={service.title}
              className="group relative overflow-hidden rounded-2xl border border-surface-200 bg-white p-6 transition duration-300 hover:-translate-y-1.5 hover:border-medical-400/40 hover:shadow-xl hover:shadow-medical-500/10"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-medical-400/0 to-transparent transition duration-300 group-hover:via-medical-400/80"
                aria-hidden
              />
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-navy-900 to-navy-700 text-medical-300 transition duration-300 group-hover:scale-105 group-hover:from-medical-600 group-hover:to-teal-700 group-hover:text-white">
                <service.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="text-lg font-bold text-navy-900">{service.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{service.description}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
