import { type FormEvent, useState } from 'react'
import { CheckCircle2, Loader2, Mail, Phone, AlertCircle } from 'lucide-react'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'

const SERVICE_OPTIONS = [
  'Medical Practice Support',
  'Surgical Authorization',
  'Surgical Scheduling',
  "Workers' Compensation Processing",
  'Practice Workflow Optimization',
  'Administrative Support',
  'Recruitment & Staffing',
  'Other',
] as const

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

interface FormData {
  fullName: string
  email: string
  phone: string
  company: string
  service: string
  message: string
}

interface FormErrors {
  fullName?: string
  email?: string
  phone?: string
  service?: string
  message?: string
}

const INITIAL: FormData = {
  fullName: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  message: '',
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}

  if (!data.fullName.trim()) {
    errors.fullName = 'Please enter your full name.'
  } else if (data.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.'
  }

  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (data.phone.trim() && !/^[\d\s()+.-]{7,20}$/.test(data.phone.trim())) {
    errors.phone = 'Please enter a valid phone number.'
  }

  if (!data.service) {
    errors.service = 'Please select a service.'
  }

  if (!data.message.trim()) {
    errors.message = 'Please include a brief message.'
  } else if (data.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return errors
}

/**
 * Frontend contact form ready for Formspree / Resend / EmailJS / custom API.
 * Replace `submitInquiry` with your backend endpoint when available.
 */
async function submitInquiry(data: FormData): Promise<void> {
  // Simulate network latency for UX states.
  // When connecting a real service, replace this with fetch() to your endpoint.
  await new Promise((resolve) => setTimeout(resolve, 900))

  // Persist locally for development/demo; remove when backend is connected.
  const existing = JSON.parse(sessionStorage.getItem('dmc-inquiries') || '[]') as FormData[]
  existing.push({ ...data })
  sessionStorage.setItem('dmc-inquiries', JSON.stringify(existing))
}

export function Contact() {
  const [form, setForm] = useState<FormData>(INITIAL)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({})

  const update = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (touched[field]) {
      setErrors(validate({ ...form, [field]: value }))
    }
  }

  const onBlur = (field: keyof FormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validate(form))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    setTouched({
      fullName: true,
      email: true,
      phone: true,
      service: true,
      message: true,
    })

    if (Object.keys(nextErrors).length > 0) return

    setStatus('loading')
    try {
      await submitInquiry(form)
      setStatus('success')
      setForm(INITIAL)
      setTouched({})
      setErrors({})
    } catch {
      setStatus('error')
    }
  }

  const inputClass = (hasError?: string) =>
    `w-full rounded-lg border bg-white px-4 py-3 text-sm text-navy-900 transition duration-200 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-teal-600/30 ${
      hasError
        ? 'border-red-400 focus:border-red-400'
        : 'border-surface-200 focus:border-teal-600'
    }`

  return (
    <section id="contact" className="section-pad bg-surface-50" aria-labelledby="contact-heading">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          <div className="lg:col-span-2">
            <SectionHeading
              eyebrow="Contact"
              title="Let's Connect"
              description="Reach out to discuss medical practice support or recruitment needs for your organization."
            />

            <Reveal delay={0.1}>
              <div className="mt-8 space-y-5">
                <p className="font-semibold text-navy-900">
                  Dynamic Management & Consultations, LLC
                </p>
                <a
                  href="tel:+16466768218"
                  className="flex items-start gap-3 text-ink-500 transition hover:text-teal-700"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-teal-400">
                    <Phone className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wider text-ink-400 uppercase">
                      Phone
                    </span>
                    <span className="text-base font-medium text-navy-900">+1 646 676-8218</span>
                  </span>
                </a>
                <a
                  href="mailto:info@dmanagementconsult.com"
                  className="flex items-start gap-3 text-ink-500 transition hover:text-teal-700"
                >
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-teal-400">
                    <Mail className="h-4 w-4" aria-hidden />
                  </span>
                  <span>
                    <span className="block text-xs font-semibold tracking-wider text-ink-400 uppercase">
                      Email
                    </span>
                    <span className="text-base font-medium break-all text-navy-900">
                      info@dmanagementconsult.com
                    </span>
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <div className="rounded-2xl border border-surface-200 bg-white p-6 shadow-sm sm:p-8">
              {status === 'success' ? (
                <div className="flex flex-col items-center py-10 text-center" role="status">
                  <CheckCircle2 className="mb-4 h-14 w-14 text-teal-600" aria-hidden />
                  <h3 className="text-xl font-bold text-navy-900">Inquiry Received</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-500">
                    Thank you for reaching out. Your inquiry has been recorded. For the fastest
                    response, you can also call or email us directly using the contact details on
                    this page.
                  </p>
                  <button
                    type="button"
                    className="mt-6 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800"
                    onClick={() => setStatus('idle')}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="fullName" className="mb-1.5 block text-sm font-semibold text-navy-900">
                        Full Name <span className="text-teal-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.fullName}
                        onChange={(e) => update('fullName', e.target.value)}
                        onBlur={() => onBlur('fullName')}
                        className={inputClass(errors.fullName)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        placeholder="Jane Smith"
                      />
                      {errors.fullName && (
                        <p id="fullName-error" className="mt-1.5 text-xs text-red-600" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-1.5 block text-sm font-semibold text-navy-900">
                        Email Address <span className="text-teal-600">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        onBlur={() => onBlur('email')}
                        className={inputClass(errors.email)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="you@company.com"
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1.5 text-xs text-red-600" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-navy-900">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => update('phone', e.target.value)}
                        onBlur={() => onBlur('phone')}
                        className={inputClass(errors.phone)}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'phone-error' : undefined}
                        placeholder="+1 555 000-0000"
                      />
                      {errors.phone && (
                        <p id="phone-error" className="mt-1.5 text-xs text-red-600" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="company" className="mb-1.5 block text-sm font-semibold text-navy-900">
                        Company / Organization
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        value={form.company}
                        onChange={(e) => update('company', e.target.value)}
                        className={inputClass()}
                        placeholder="Organization name"
                      />
                    </div>

                    <div>
                      <label htmlFor="service" className="mb-1.5 block text-sm font-semibold text-navy-900">
                        Service Needed <span className="text-teal-600">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        required
                        value={form.service}
                        onChange={(e) => update('service', e.target.value)}
                        onBlur={() => onBlur('service')}
                        className={inputClass(errors.service)}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p id="service-error" className="mt-1.5 text-xs text-red-600" role="alert">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-navy-900">
                        Message <span className="text-teal-600">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={(e) => update('message', e.target.value)}
                        onBlur={() => onBlur('message')}
                        className={`${inputClass(errors.message)} resize-y`}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        placeholder="Tell us briefly about your needs..."
                      />
                      {errors.message && (
                        <p id="message-error" className="mt-1.5 text-xs text-red-600" role="alert">
                          {errors.message}
                        </p>
                      )}
                    </div>
                  </div>

                  {status === 'error' && (
                    <div
                      className="mt-5 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                      role="alert"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                      Something went wrong while submitting. Please try again or email us directly.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="group mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teal-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-600/25 transition duration-300 hover:-translate-y-0.5 hover:bg-teal-500 disabled:pointer-events-none disabled:opacity-70 sm:w-auto"
                  >
                    {status === 'loading' ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
                        Sending...
                      </>
                    ) : (
                      'Send Inquiry'
                    )}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
