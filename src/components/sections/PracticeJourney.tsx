import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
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

const STAGES = [
  {
    id: 'authorization',
    label: 'Authorization',
    icon: ShieldCheck,
    title: 'Surgical Authorization',
    description:
      'Coordinate authorization workflows so surgical procedures are properly documented and approved before scheduling.',
  },
  {
    id: 'benefits',
    label: 'Benefits',
    icon: FileCheck2,
    title: 'Benefits Coordination',
    description:
      'Support benefits-related processes that help practices confirm coverage and reduce administrative delays.',
  },
  {
    id: 'scheduling',
    label: 'Scheduling',
    icon: CalendarCheck,
    title: 'Surgical Scheduling',
    description:
      'Organize booking and scheduling coordination so procedures move forward with clearer timelines and communication.',
  },
  {
    id: 'processing',
    label: 'Processing',
    icon: ClipboardCheck,
    title: "Workers' Comp Processing",
    description:
      'Provide administrative support for workers’ compensation processing and related practice coordination.',
  },
  {
    id: 'workflow',
    label: 'Workflow',
    icon: Workflow,
    title: 'Workflow Optimization',
    description:
      'Identify process improvements that reduce friction across administrative and operational handoffs.',
  },
  {
    id: 'admin',
    label: 'Admin Support',
    icon: FolderKanban,
    title: 'Administrative Support',
    description:
      'Reliable day-to-day operational assistance that helps practices stay organized and focused on patient care.',
  },
]

export function PracticeJourney() {
  const [active, setActive] = useState(0)
  const reduced = usePrefersReducedMotion()
  const current = STAGES[active]

  return (
    <section className="section-pad bg-white" aria-labelledby="journey-heading">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Practice Support Journey"
          title="From Authorization to Ongoing Operational Support"
          description="Explore how DMC supports medical practices across each stage of the administrative journey."
          align="center"
          className="mb-12"
        />

        <div className="mx-auto max-w-5xl">
          {/* Desktop timeline */}
          <div className="mb-10 hidden lg:block" role="tablist" aria-label="Practice support stages">
            <div className="relative flex justify-between">
              <div className="absolute top-6 right-8 left-8 h-0.5 bg-surface-200" aria-hidden>
                <motion.div
                  className="h-full origin-left bg-gradient-to-r from-medical-500 to-teal-600"
                  animate={{ scaleX: (active + 1) / STAGES.length }}
                  transition={{ duration: reduced ? 0 : 0.4, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
              {STAGES.map((stage, i) => {
                const isActive = i === active
                const Icon = stage.icon
                return (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="journey-panel"
                    className="relative z-10 flex w-24 flex-col items-center gap-2"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => setActive(i)}
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-full border-2 transition duration-300 ${
                        isActive
                          ? 'border-teal-600 bg-teal-600 text-white shadow-lg shadow-teal-600/30'
                          : i < active
                            ? 'border-medical-500 bg-medical-500 text-white'
                            : 'border-surface-200 bg-white text-ink-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span
                      className={`text-center text-xs font-semibold ${
                        isActive ? 'text-navy-900' : 'text-ink-400'
                      }`}
                    >
                      {stage.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Mobile / tablet selector */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-2 lg:hidden" role="tablist">
            {STAGES.map((stage, i) => (
              <button
                key={stage.id}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition ${
                  i === active
                    ? 'bg-navy-900 text-white'
                    : 'bg-surface-100 text-ink-500 hover:bg-surface-200'
                }`}
              >
                {stage.label}
              </button>
            ))}
          </div>

          <div
            id="journey-panel"
            role="tabpanel"
            className="overflow-hidden rounded-2xl border border-surface-200 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-700 p-6 sm:p-8 lg:p-10"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="grid items-center gap-8 lg:grid-cols-[1fr_auto]"
              >
                <div>
                  <p className="mb-2 text-xs font-semibold tracking-[0.18em] text-teal-400 uppercase">
                    Stage {String(active + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-2xl font-bold text-white sm:text-3xl">{current.title}</h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-white/70">
                    {current.description}
                  </p>
                </div>
                <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-teal-300 backdrop-blur-sm sm:h-32 sm:w-32">
                  <current.icon className="h-12 w-12 sm:h-14 sm:w-14" aria-hidden />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
