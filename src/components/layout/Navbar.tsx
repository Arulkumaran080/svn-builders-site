import { useEffect, useState } from 'react'
import { Menu, X, ArrowRight, Phone } from 'lucide-react'
import Logo from '../ui/Logo'
import { navLinks } from '../../data/navigation'
import { company, telHref, formatPhone } from '../../data/company'
import { useScrolled } from '../../hooks/useScrolled'
import { useActiveSection } from '../../hooks/useActiveSection'

const sectionIds = navLinks.map((l) => l.id)

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const active = useActiveSection(sectionIds)
  const solid = scrolled || open

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-white/95 shadow-[0_1px_0_rgba(11,31,58,0.08),0_10px_30px_-12px_rgba(11,31,58,0.18)] backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-navy-900">
        Skip to content
      </a>
      <nav aria-label="Primary" className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-[4.25rem]' : 'h-20'}`}>
        <a href="#home" aria-label={`${company.name} – home`} onClick={() => setOpen(false)}>
          <Logo variant={solid ? 'light' : 'dark'} />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-brand-orange after:transition-transform after:duration-300 ${
                    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                  } ${solid ? (isActive ? 'text-navy-900' : 'text-steel-600 hover:text-navy-900') : isActive ? 'text-white' : 'text-white/80 hover:text-white'}`}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-primary hidden !py-3 sm:inline-flex">
            Get In Touch <ArrowRight className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`grid h-11 w-11 place-items-center rounded-md transition lg:hidden ${solid ? 'text-navy-900 hover:bg-steel-100' : 'text-white hover:bg-white/10'}`}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-steel-100 bg-white transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? 'max-h-[calc(100vh-4rem)] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
        aria-hidden={!open}
      >
        <ul className="container-x flex flex-col py-4">
          {navLinks.map((link, i) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between border-b border-steel-100 py-4 font-display text-lg font-semibold transition ${
                  active === link.id ? 'text-brand-orange' : 'text-navy-900'
                }`}
                style={{ transitionDelay: open ? `${i * 40}ms` : '0ms' }}
              >
                {link.label}
                <ArrowRight className="h-4 w-4 opacity-40" />
              </a>
            </li>
          ))}
          <li className="mt-6 flex flex-col gap-3 pb-4">
            <a href="#contact" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)} className="btn-primary w-full">
              Get In Touch <ArrowRight className="h-4 w-4" />
            </a>
            <a href={telHref(company.contact.phones[0])} tabIndex={open ? 0 : -1} className="btn w-full border border-steel-200 text-navy-900">
              <Phone className="h-4 w-4" /> {formatPhone(company.contact.phones[0])}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
