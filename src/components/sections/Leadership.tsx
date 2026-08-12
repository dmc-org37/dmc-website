import { motion } from 'framer-motion'
import { SectionHeading } from '../ui/SectionHeading'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const LEADERS = [
  {
    name: 'Janet Sarrao',
    role: 'Founder',
    initials: 'JS',
    bio: 'Janet Sarrao is the Founder of Dynamic Management & Consultations, LLC, leading the company with a focus on professional service, operational support, and client-centered solutions.',
    accent: 'from-medical-500 to-medical-600',
  },
  {
    name: 'Arslan Hanif',
    role: 'Client Success Director',
    initials: 'AH',
    bio: "Arslan Hanif is the Client Success Director of Dynamic Management & Consultations, LLC, supporting the company's growth and its commitment to delivering professional solutions across healthcare, recruitment, and business operations.",
    accent: 'from-teal-600 to-teal-700',
  },
]

export function Leadership() {
  const reduced = usePrefersReducedMotion()

  return (
    <section id="leadership" className="section-pad bg-white" aria-labelledby="leadership-heading">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Leadership"
          title="Guided by Experience and Commitment"
          description="DMC is led by founders dedicated to professional service, operational excellence, and meaningful client partnerships."
          align="center"
          className="mb-12"
        />

        <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
          {LEADERS.map((leader, i) => (
            <motion.article
              key={leader.name}
              className="rounded-2xl border border-surface-200 bg-surface-50 p-7 transition duration-300 hover:border-teal-600/25 hover:bg-white hover:shadow-lg hover:shadow-navy-900/5"
              initial={reduced ? false : { opacity: 0, y: 24 }}
              whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="mb-5 flex items-center gap-4">
                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${leader.accent} font-serif text-xl font-bold text-white shadow-md`}
                  aria-hidden
                >
                  {leader.initials}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-navy-900">{leader.name}</h3>
                  <p className="text-sm font-semibold tracking-wide text-teal-700 uppercase">
                    {leader.role}
                  </p>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-ink-500">{leader.bio}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
