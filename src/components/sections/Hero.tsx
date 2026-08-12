import { motion } from 'framer-motion'
import { Activity, Building2, Network, Users } from 'lucide-react'
import { Button } from '../ui/Button'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

const FLOATING_ICONS = [
  { Icon: Activity, className: 'top-[18%] right-[18%]', delay: 0 },
  { Icon: Building2, className: 'top-[42%] right-[8%]', delay: 0.4 },
  { Icon: Users, className: 'bottom-[28%] right-[22%]', delay: 0.8 },
  { Icon: Network, className: 'top-[28%] right-[38%]', delay: 1.2 },
]

export function Hero() {
  const reduced = usePrefersReducedMotion()

  return (
    <section
      id="home"
      className="gradient-hero relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
      aria-labelledby="hero-heading"
    >
      {/* Animated ambient orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {!reduced && (
          <>
            <motion.div
              className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-medical-500/20 blur-3xl"
              animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-teal-600/15 blur-3xl"
              animate={{ x: [0, -35, 0], y: [0, 25, 0], scale: [1, 1.15, 1] }}
              transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at center, black 20%, transparent 75%)',
          }}
        />
      </div>

      <div className="container-wide relative z-10 grid items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <div className="lg:col-span-7">
          <motion.p
            className="mb-5 text-xs font-semibold tracking-[0.2em] text-teal-400 uppercase"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Dynamic Management & Consultations, LLC
          </motion.p>

          <motion.h1
            id="hero-heading"
            className="text-balance text-[clamp(2.15rem,5vw,3.75rem)] leading-[1.1] font-bold tracking-tight text-white"
            initial={reduced ? false : { opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Supporting Healthcare Practices.{' '}
            <span className="bg-gradient-to-r from-medical-300 to-teal-400 bg-clip-text text-transparent">
              Building Stronger Teams.
            </span>
          </motion.h1>

          <motion.p
            className="mt-5 max-w-xl text-[clamp(0.95rem,1.5vw,1.1rem)] font-medium text-medical-300"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
          >
            Professional Medical Practice Support & Recruitment Solutions
          </motion.p>

          <motion.p
            className="mt-5 max-w-xl text-[clamp(0.95rem,1.3vw,1.05rem)] leading-relaxed text-white/70"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            Dynamic Management & Consultations, LLC (DMC) provides professional medical practice
            support, administrative solutions, and comprehensive recruitment services designed to
            help organizations operate more efficiently and build stronger teams.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap gap-3"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
          >
            <Button href="#medical-services" variant="primary" size="lg" showArrow>
              Explore Our Services
            </Button>
            <Button href="#contact" variant="outline" size="lg">
              Contact DMC
            </Button>
          </motion.div>
        </div>

        {/* Abstract network visual */}
        <div className="relative hidden min-h-[380px] lg:col-span-5 lg:block" aria-hidden>
          <div className="absolute inset-0 flex items-center justify-center">
            <svg viewBox="0 0 400 400" className="h-full w-full max-w-md">
              <defs>
                <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4a9fc9" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.8" />
                </linearGradient>
              </defs>

              {!reduced && (
                <motion.circle
                  cx="200"
                  cy="200"
                  r="110"
                  fill="none"
                  stroke="rgba(74,159,201,0.2)"
                  strokeWidth="1"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '200px 200px' }}
                />
              )}
              <circle cx="200" cy="200" r="70" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.12)" />
              <circle cx="200" cy="200" r="36" fill="url(#lineGrad)" opacity="0.9" />
              <text
                x="200"
                y="206"
                textAnchor="middle"
                fill="white"
                fontSize="14"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                DMC
              </text>

              {[
                { x: 90, y: 100, label: 'Healthcare' },
                { x: 310, y: 110, label: 'Operations' },
                { x: 320, y: 290, label: 'People' },
                { x: 80, y: 280, label: 'Business' },
              ].map((node, i) => (
                <g key={node.label}>
                  <motion.line
                    x1="200"
                    y1="200"
                    x2={node.x}
                    y2={node.y}
                    stroke="url(#lineGrad)"
                    strokeWidth="1.5"
                    strokeOpacity="0.5"
                    initial={reduced ? false : { pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.2, delay: 0.6 + i * 0.15 }}
                  />
                  <motion.circle
                    cx={node.x}
                    cy={node.y}
                    r="28"
                    fill="rgba(11,29,54,0.85)"
                    stroke="rgba(74,159,201,0.5)"
                    strokeWidth="1.5"
                    initial={reduced ? false : { scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.12 }}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill="rgba(255,255,255,0.85)"
                    fontSize="9"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          {FLOATING_ICONS.map(({ Icon, className, delay }) => (
            <motion.div
              key={className}
              className={`absolute ${className} flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-teal-300 backdrop-blur-sm`}
              animate={
                reduced
                  ? undefined
                  : { y: [0, -8, 0], opacity: [0.7, 1, 0.7] }
              }
              transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
            >
              <Icon className="h-5 w-5" />
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
