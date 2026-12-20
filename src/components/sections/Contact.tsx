import { useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import { Mail, Phone, Send, CircleCheck, Info, LoaderCircle } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import contactImg from '../../assets/images/svn-peb-frame-erection.jpg'
import Reveal from '../ui/Reveal'
import { company, telHref, formatPhone } from '../../data/company'
import { validateField, validateForm, type EnquiryErrors, type EnquiryForm } from '../../utils/validation'

const emptyForm: EnquiryForm = { name: '', email: '', phone: '', subject: '', message: '' }

type FieldProps = {
  id: keyof EnquiryForm
  label: string
  value: string
  error?: string
  type?: string
  placeholder: string
  autoComplete?: string
  inputMode?: 'text' | 'email' | 'tel'
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  textarea?: boolean
  className?: string
}

function Field({ id, label, value, error, type = 'text', placeholder, autoComplete, inputMode, onChange, onBlur, textarea, className = '' }: FieldProps) {
  const errorId = `${id}-error`
  const common = {
    id,
    name: id,
    value,
    placeholder,
    onChange,
    onBlur,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': error ? errorId : undefined,
    'aria-required': true,
    className: 'form-input',
  }
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-navy-900">
        {label} <span className="text-brand-orange" aria-hidden="true">*</span>
      </label>
      {textarea ? (
        <textarea {...common} rows={5} maxLength={1000} className="form-input resize-y" />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} inputMode={inputMode} />
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState<EnquiryForm>(emptyForm)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryForm, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle')
  const [submittedName, setSubmittedName] = useState('')
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as keyof EnquiryForm
    setForm((f) => ({ ...f, [field]: e.target.value }))
    if (touched[field]) setErrors((er) => ({ ...er, [field]: validateField(field, e.target.value) }))
  }

  const handleBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as keyof EnquiryForm
    setTouched((t) => ({ ...t, [field]: true }))
    setErrors((er) => ({ ...er, [field]: validateField(field, e.target.value) }))
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const result = validateForm(form)
    setErrors(result)
    setTouched({ name: true, email: true, phone: true, subject: true, message: true })
    const firstError = Object.keys(result)[0]
    if (firstError) {
      formRef.current?.querySelector<HTMLElement>(`#${firstError}`)?.focus()
      return
    }
    // Frontend-only demo: simulate a short submission delay. No data leaves the browser.
    setStatus('submitting')
    window.setTimeout(() => {
      setSubmittedName(form.name.trim().split(' ')[0])
      setStatus('success')
      setForm(emptyForm)
      setTouched({})
      setErrors({})
      window.setTimeout(() => successRef.current?.focus(), 50)
    }, 900)
  }

  const fieldProps = (id: keyof EnquiryForm) => ({ id, value: form[id], error: errors[id], onChange: handleChange, onBlur: handleBlur })

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-x">
        <SectionHeading
          id="contact-title"
          eyebrow="Contact Us"
          align="center"
          title={<>Let’s build your next <span className="text-brand-orange">steel structure</span></>}
          description="Tell us about your project or product requirement. Our team will get back to you with the right solution."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Contact details */}
          <Reveal className="lg:col-span-5">
            <div className="relative flex h-full flex-col overflow-hidden rounded-2xl bg-navy-900 p-8 text-navy-100/80 sm:p-10">
              <div className="blueprint-bg absolute inset-0" aria-hidden="true" />
              <div className="relative">
                <h3 className="text-2xl font-bold text-white">Get in touch</h3>
                <p className="mt-2 text-sm">Call or email us — we’ll get back to you with a solution for your project.</p>

                <ul className="mt-8 space-y-6">
                  <li className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-orange"><Phone className="h-5 w-5" aria-hidden="true" /></span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-200">Phone</p>
                      <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                        {company.contact.phones.map((p) => (
                          <a key={p} href={telHref(p)} className="text-white transition hover:text-brand-orange">{formatPhone(p)}</a>
                        ))}
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-orange"><Mail className="h-5 w-5" aria-hidden="true" /></span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-navy-200">Email</p>
                      <a href={`mailto:${company.contact.email}`} className="mt-1 block break-all text-white transition hover:text-brand-orange">{company.contact.email}</a>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="relative mt-10 min-h-56 flex-1 overflow-hidden rounded-xl">
                <img src={contactImg} alt="Large-span PEB shed frames erected by SVN Builders" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" aria-hidden="true" />
                <ul className="absolute inset-x-0 bottom-0 flex flex-wrap gap-2 p-4">
                  {company.disciplines.map((d) => (
                    <li key={d} className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">{d}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="h-full rounded-2xl border border-steel-100 bg-white p-6 shadow-[0_30px_70px_-35px_rgba(11,31,58,0.35)] sm:p-10">
              {status === 'success' ? (
                <div ref={successRef} tabIndex={-1} role="status" className="flex h-full min-h-[28rem] flex-col items-center justify-center text-center outline-none">
                  <span className="grid h-20 w-20 place-items-center rounded-full bg-green-50 text-green-600 animate-fade-up">
                    <CircleCheck className="h-10 w-10" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-2xl font-bold">Thank you{submittedName ? `, ${submittedName}` : ''}!</h3>
                  <p className="mt-3 max-w-md text-steel-500">
                    Your enquiry has been validated successfully. This is a frontend demo, so the message was not sent. Please reach us directly at{' '}
                    <a href={`mailto:${company.contact.email}`} className="font-medium text-navy-700 underline underline-offset-2">{company.contact.email}</a> or{' '}
                    <a href={telHref(company.contact.phones[0])} className="font-medium text-navy-700 underline underline-offset-2">{formatPhone(company.contact.phones[0])}</a>.
                  </p>
                  <button type="button" onClick={() => setStatus('idle')} className="btn-navy mt-8">Send another enquiry</button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate aria-describedby="form-demo-note">
                  <h3 className="text-2xl font-bold">Send an enquiry</h3>
                  <p id="form-demo-note" className="mt-3 flex items-start gap-2 rounded-lg bg-navy-50 px-4 py-3 text-xs leading-relaxed text-navy-700">
                    <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    Frontend demo: this form validates your details in the browser but does not send enquiries to a server.
                  </p>
                  <div className="mt-8 grid gap-5 sm:grid-cols-2">
                    <Field {...fieldProps('name')} label="Full Name" placeholder="Your full name" autoComplete="name" />
                    <Field {...fieldProps('email')} label="Email Address" type="email" inputMode="email" placeholder="name@company.com" autoComplete="email" />
                    <Field {...fieldProps('phone')} label="Phone Number" type="tel" inputMode="tel" placeholder="+91 98765 43210" autoComplete="tel" />
                    <Field {...fieldProps('subject')} label="Subject" placeholder="e.g. PEB warehouse enquiry" />
                    <Field {...fieldProps('message')} label="Message" placeholder="Tell us about your project — dimensions, location, products required…" textarea className="sm:col-span-2" />
                  </div>
                  <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <p className="text-xs text-steel-400"><span className="text-brand-orange">*</span> All fields are required</p>
                    <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full sm:w-auto">
                      {status === 'submitting' ? (
                        <><LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> Validating…</>
                      ) : (
                        <>Submit Enquiry <Send className="h-4 w-4" aria-hidden="true" /></>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
