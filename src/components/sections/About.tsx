import { Quote, Target, HeartHandshake, Gem } from 'lucide-react'
import Reveal from '../ui/Reveal'
import mainImg from '../../assets/images/svn-peb-warehouse-interior.jpg'
import craneImg from '../../assets/images/svn-steel-boiler-structure.jpg'
import weldImg from '../../assets/images/svn-civil-masonry.jpg'
import { company } from '../../data/company'

const pillars = [
  { icon: HeartHandshake, title: 'Our Motto', text: company.motto },
  { icon: Target, title: 'Our Purpose', text: company.purpose },
  { icon: Gem, title: 'Our Commitment', text: company.commitment },
]

const expertise = [
  'Civil Construction',
  'Pre-Engineered Buildings',
  'Industrial Steel Structures',
  'Cranes & Mezzanines',
  'Purlins, Deck & Roof Sheets',
  'PUF Panels & UPVC Roofing',
]

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y relative overflow-hidden">
      <div className="container-x">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Image collage */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative grid grid-cols-6 grid-rows-6 gap-4 aspect-[5/5.2] sm:aspect-[5/4.6]">
              <div className="col-span-6 row-span-4 overflow-hidden rounded-xl sm:col-span-5">
                <img src={mainImg} alt="Completed pre-engineered warehouse interior with finished flooring" loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="col-span-3 row-span-2 overflow-hidden rounded-xl sm:col-span-3">
                <img src={craneImg} alt="Industrial structural steel framework around plant equipment" loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
              </div>
              <div className="col-span-3 row-span-2 overflow-hidden rounded-xl sm:col-span-2">
                <img src={weldImg} alt="RCC columns and block masonry works in progress" loading="lazy" className="h-full w-full object-cover transition duration-700 hover:scale-105" />
              </div>
            </div>
            <div className="absolute -right-2 top-6 hidden rounded-xl bg-navy-900 p-6 text-white shadow-2xl sm:block lg:-right-6">
              <ul className="space-y-2">
                {company.disciplines.map((d) => (
                  <li key={d} className="flex items-center gap-2 font-display text-sm font-bold">
                    <span className="h-1.5 w-1.5 rotate-45 bg-brand-orange" aria-hidden="true" /> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="absolute -bottom-5 left-6 hidden items-center gap-3 rounded-xl border border-steel-100 bg-white px-5 py-4 shadow-xl sm:flex">
              <span className="font-display text-lg font-extrabold text-navy-900">{company.brandTagline}</span>
            </div>
          </Reveal>

          {/* Copy */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <p className="eyebrow">About Us</p>
              <h2 id="about-title" className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem]">
                Building your vision in <span className="text-brand-orange">concrete and steel</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 text-lg leading-relaxed text-navy-900/90">{company.intro[0]}</p>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-4 leading-relaxed text-steel-500">{company.intro[1]}</p>
            </Reveal>
            <Reveal delay={200}>
              <ul className="mt-8 grid gap-x-6 gap-y-3 sm:grid-cols-2" aria-label="Our expertise">
                {expertise.map((e) => (
                  <li key={e} className="flex items-center gap-3 text-sm font-medium text-navy-900">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-sm bg-brand-orange-light">
                      <span className="h-1.5 w-1.5 rotate-45 bg-brand-orange" />
                    </span>
                    {e}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        {/* Philosophy quote */}
        <Reveal className="mt-24 md:mt-28">
          <figure className="relative overflow-hidden rounded-2xl bg-navy-900 px-8 py-12 text-center sm:px-16 sm:py-16">
            <div className="blueprint-bg absolute inset-0" aria-hidden="true" />
            <Quote className="relative mx-auto h-10 w-10 text-brand-orange" aria-hidden="true" />
            <blockquote className="relative mx-auto mt-6 max-w-3xl font-display text-2xl font-semibold leading-snug text-white sm:text-3xl">
              “{company.philosophy}”
            </blockquote>
            <figcaption className="relative mt-6 text-sm uppercase tracking-[0.2em] text-navy-200">The philosophy we work by</figcaption>
          </figure>
        </Reveal>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className="h-full">
              <article className="group h-full rounded-xl border border-steel-100 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_50px_-20px_rgba(11,31,58,0.25)]">
                <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy-50 text-navy-700 transition group-hover:bg-brand-orange group-hover:text-white">
                  <p.icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-xl font-bold">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-steel-500">{p.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
