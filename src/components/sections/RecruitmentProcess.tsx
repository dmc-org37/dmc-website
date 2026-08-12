import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const STEPS = [
  {
    number: '01',
    title: 'Understand',
    description:
      "Understand the client's hiring requirements and role expectations.",
  },
  {
    number: '02',
    title: 'Identify',
    description:
      'Identify qualified candidates through our professional network and recruitment expertise.',
  },
  {
    number: '03',
    title: 'Match',
    description:
      'Match candidates with opportunities based on skills, experience, and organizational requirements.',
  },
  {
    number: '04',
    title: 'Connect',
    description:
      'Facilitate the connection between qualified professionals and organizations.',
  },
]

export function RecruitmentProcess() {
  const reduced = usePrefersReducedMotion()

  return (
    <section className="section-pad bg-white" aria-labelledby="process-heading">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Recruitment Process"
          title="A Clear Path From Requirement to Connection"
          description="Our recruitment approach is structured, collaborative, and focused on the right fit for both organizations and candidates."
          align="center"
          className="mb-14"
        />

        <ol className="relative mx-auto grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting line on large screens */}
          <div
            className="pointer-events-none absolute top-8 right-[12%] left-[12%] hidden h-px bg-gradient-to-r from-medical-400 via-teal-500 to-medical-400 lg:block"
            aria-hidden
          />

          {STEPS.map((step, i) => (
            <motion.li
              key={step.number}
              className="relative"
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="relative z-10 mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-teal-600/30 bg-surface-50 font-serif text-xl font-bold text-navy-900 shadow-sm">
                <span className="bg-gradient-to-br from-medical-600 to-teal-600 bg-clip-text text-transparent">
                  {step.number}
                </span>
              </div>
              <h3 className="text-lg font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
