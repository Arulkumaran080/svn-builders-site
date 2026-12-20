import { Factory, PencilRuler, Truck, Construction, Building2 } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { company, designCodes, processSteps } from '../../data/company'
import civilImg from '../../assets/images/svn-civil-multistorey.jpg'
import pebImg from '../../assets/images/svn-peb-warehouse-interior.jpg'
import steelImg from '../../assets/images/svn-steel-platform.jpg'

const disciplines = [
  { title: 'Civil Construction', image: civilImg, alt: 'Multi-storey building under construction by SVN Builders' },
  { title: 'PEB Structures', image: pebImg, alt: 'Completed pre-engineered warehouse interior' },
  { title: 'Steel Structures', image: steelImg, alt: 'Steel platform with spiral staircase' },
]
const stepIcons = [PencilRuler, Factory, Truck, Construction, Building2]

export default function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" className="section-y relative overflow-hidden bg-navy-900 text-navy-100/80">
      <div className="blueprint-bg absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <SectionHeading
          id="capabilities-title"
          tone="dark"
          align="center"
          eyebrow="How We Work"
          title={<>One team, from <span className="text-brand-orange">drawing board to handover</span></>}
          description={`${company.name} takes your project from design and engineering through supply, erection and civil works to handover.`}
        />

        {/* Process */}
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-14 hidden h-px bg-gradient-to-r from-transparent via-white/20 to-transparent lg:block" aria-hidden="true" />
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {processSteps.map((step, i) => {
            const Icon = stepIcons[i]
            return (
              <Reveal as="li" key={step.title} delay={i * 100} className="relative">
                <div className="group h-full rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition duration-300 hover:border-brand-orange/50 hover:bg-white/[0.06]">
                  <div className="flex items-center justify-between">
                    <span className="grid h-12 w-12 place-items-center rounded-lg bg-brand-orange text-white shadow-lg shadow-brand-orange/20 transition group-hover:scale-110">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-extrabold text-white/10">0{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed">{step.text}</p>
                </div>
              </Reveal>
            )
          })}
          </ol>
        </div>

        {/* Manufacturing gallery + codes */}
        <div className="mt-20 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <h3 className="text-2xl font-bold text-white">What we build</h3>
            <p className="mt-3 max-w-xl text-sm leading-relaxed">
              Three disciplines, one team — civil construction, pre-engineered buildings and structural steel.
            </p>
            <ul className="mt-8 grid grid-cols-3 gap-3">
              {disciplines.map((d) => (
                <li key={d.title} className="group relative aspect-[3/4] overflow-hidden rounded-lg">
                  <img src={d.image} alt={d.alt} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" aria-hidden="true" />
                  <p className="absolute inset-x-0 bottom-0 p-3 font-display text-sm font-bold leading-tight text-white sm:p-4 sm:text-base">{d.title}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150} className="lg:col-span-5">
            <div className="h-full rounded-xl border border-white/10 bg-navy-950/40 p-8">
              <p className="eyebrow">Design Standards</p>
              <h3 className="mt-4 text-2xl font-bold text-white">Engineered to Indian & international codes</h3>
              <p className="mt-3 text-sm leading-relaxed">
                Pre-engineered buildings are custom-designed to match customer needs and built using the most recent editions of:
              </p>
              <ul className="mt-6 space-y-3">
                {designCodes.map((c) => (
                  <li key={c} className="flex gap-3 text-sm text-white/90">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45 bg-brand-orange" aria-hidden="true" /> {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
