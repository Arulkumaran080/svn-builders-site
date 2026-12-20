import { Mail, Phone, ArrowUp } from 'lucide-react'
import Logo from '../ui/Logo'
import { navLinks } from '../../data/navigation'
import { services } from '../../data/services'
import { company, telHref, formatPhone } from '../../data/company'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-navy-100/70">
      <div className="blueprint-bg absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo variant="dark" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed">{company.description}</p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} className="transition hover:text-brand-orange">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Products</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {services.slice(0, 7).map((s) => (
                <li key={s.id}>
                  <a href="#services" className="transition hover:text-brand-orange">{s.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-white">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <span className="flex flex-col gap-1">
                  {company.contact.phones.map((p) => (
                    <a key={p} href={telHref(p)} className="transition hover:text-white">{formatPhone(p)}</a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" />
                <a href={`mailto:${company.contact.email}`} className="break-all transition hover:text-white">{company.contact.email}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs sm:flex-row">
          <p>© {year} {company.name}. All rights reserved.</p>
          <a href="#home" className="inline-flex items-center gap-2 transition hover:text-white">
            Back to top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
