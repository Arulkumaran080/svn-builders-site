import { ArrowRight, HardHat, ChevronDown, Building2, Warehouse, Construction, PhoneCall } from 'lucide-react'
import heroImg from '../../assets/images/svn-peb-frame-erection.jpg'
import { company, telHref, formatPhone } from '../../data/company'

const pillars = [
  { icon: Building2, value: 'Civil Construction', label: 'RCC & masonry works' },
  { icon: Warehouse, value: 'PEB Structures', label: 'Custom pre-engineered buildings' },
  { icon: Construction, value: 'Steel Structures', label: 'Industrial structural steel' },
]

export default function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-navy-950">
      <img
        src={heroImg}
        alt="Pre-engineered steel building frames erected on site by SVN Builders"
        className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover object-[center_40%]"
        fetchPriority="high"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-950/95 via-navy-900/80 to-navy-900/40" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-950/90 via-transparent to-navy-950/40" aria-hidden="true" />
      <div className="blueprint-bg absolute inset-0 -z-10 opacity-40" aria-hidden="true" />

      <div className="container-x flex flex-1 items-center pb-16 pt-32 md:pt-36">
        <div className="max-w-3xl">
          <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-white/90 backdrop-blur-sm">
            <HardHat className="h-4 w-4 text-brand-orange" aria-hidden="true" />
            {company.disciplines.join(' · ')}
          </p>
          <h1
            id="hero-title"
            className="animate-fade-up mt-7 text-[2.6rem] font-extrabold leading-[1.05] text-white [animation-delay:120ms] sm:text-6xl lg:text-7xl"
          >
            Building the Future with <span className="text-brand-orange">Steel Structures</span>
          </h1>
          <p className="animate-fade-up mt-7 max-w-2xl text-base leading-relaxed text-navy-100/85 [animation-delay:240ms] sm:text-lg">
            {company.name} delivers civil construction, pre-engineered buildings and steel structures — with purlins, deck sheets, roofing,
            PUF panels and accessories to complete them. {company.subTagline}.
          </p>
          <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:360ms] sm:flex-row sm:gap-4">
            <a href="#projects" className="btn-primary">
              Explore Our Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="btn-outline-light">Contact Us</a>
          </div>
          <ul className="animate-fade-up mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70 [animation-delay:480ms]" aria-label="Key benefits">
            {company.benefits.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rotate-45 bg-brand-orange" aria-hidden="true" /> {b}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-navy-950/60 backdrop-blur-md">
        <ul className="container-x grid sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => (
            <li
              key={p.value}
              className={`animate-fade-up flex items-center gap-4 border-white/10 py-5 sm:py-6 ${i > 0 ? 'border-t sm:border-t-0' : ''} ${i % 2 === 1 ? 'sm:border-l sm:pl-6' : ''} ${i === 2 ? 'sm:border-t lg:border-t-0 lg:border-l lg:pl-6' : ''}`}
              style={{ animationDelay: `${600 + i * 100}ms` }}
            >
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-white/10 text-brand-orange">
                <p.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display text-lg font-bold text-white">{p.value}</span>
                <span className="block text-sm text-navy-100/70">{p.label}</span>
              </span>
            </li>
          ))}
          <li className="animate-fade-up hidden items-center gap-4 border-l border-white/10 py-6 pl-6 sm:flex sm:border-t lg:border-t-0" style={{ animationDelay: '900ms' }}>
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-orange text-white">
              <PhoneCall className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm text-navy-100/70">Free quote — call us</span>
              <a href={telHref(company.contact.phones[0])} className="block font-display text-lg font-bold text-white transition hover:text-brand-orange">
                {formatPhone(company.contact.phones[0])}
              </a>
            </span>
          </li>
        </ul>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-32 right-8 hidden h-12 w-12 animate-bounce place-items-center rounded-full border border-white/20 text-white/80 transition hover:border-brand-orange hover:text-brand-orange xl:grid"
      >
        <ChevronDown className="h-5 w-5" />
      </a>
    </section>
  )
}
