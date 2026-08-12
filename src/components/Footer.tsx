import { Mail, Phone } from 'lucide-react'

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#medical-services', label: 'Medical Services' },
  { href: '#recruitment', label: 'Recruitment' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 text-white">
      <div className="container-wide section-pad !py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-medical-400 to-teal-600 font-serif text-lg font-bold">
                DMC
              </span>
              <div>
                <p className="font-bold tracking-wide">DMC</p>
                <p className="text-xs text-white/55">Dynamic Management & Consultations, LLC</p>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-white/65">
              Professional medical practice support and recruitment solutions designed around the
              needs of organizations and their teams.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white/90 uppercase">
              Navigate
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-white/60 transition hover:text-teal-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold tracking-wider text-white/90 uppercase">
              Contact
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="tel:+16466768218"
                  className="inline-flex items-center gap-2.5 text-sm text-white/60 transition hover:text-teal-400"
                >
                  <Phone className="h-4 w-4 shrink-0 text-teal-400" aria-hidden />
                  +1 646 676-8218
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@dmanagementconsult.com"
                  className="inline-flex items-center gap-2.5 text-sm break-all text-white/60 transition hover:text-teal-400"
                >
                  <Mail className="h-4 w-4 shrink-0 text-teal-400" aria-hidden />
                  info@dmanagementconsult.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/45">
            © 2026 Dynamic Management & Consultations, LLC. All rights reserved.
          </p>
          <p className="text-xs text-white/35">Medical Practice Support · Recruitment & Staffing</p>
        </div>
      </div>
    </footer>
  )
}
