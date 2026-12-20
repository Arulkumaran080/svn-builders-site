import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Modal from '../ui/Modal'
import { services, type Service, type SpecTable } from '../../data/services'

function SpecsTable({ specs }: { specs: SpecTable }) {
  const cols = specs.headers.length
  return (
    <div className="overflow-x-auto rounded-lg border border-steel-200">
      <table className="w-full min-w-[28rem] text-left text-sm">
        <thead className="bg-navy-900 text-white">
          <tr>
            {specs.headers.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-steel-100">
          {specs.rows.map(([label, ...cells]) => {
            const merged = cells.slice(1).every((c) => c === '')
            return (
              <tr key={label} className="odd:bg-white even:bg-steel-50">
                <th scope="row" className="whitespace-nowrap px-4 py-3 font-medium text-navy-900">{label}</th>
                {merged ? (
                  <td colSpan={cols - 1} className="px-4 py-3 text-steel-600">{cells[0]}</td>
                ) : (
                  cells.map((c, i) => <td key={i} className="px-4 py-3 text-steel-600">{c}</td>)
                )}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function ServiceCard({ service, featured, onOpen }: { service: Service; featured?: boolean; onOpen: () => void }) {
  const Icon = service.icon
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-steel-100 bg-white text-left transition duration-300 hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_28px_60px_-24px_rgba(11,31,58,0.35)]"
    >
      <div className={`relative ${featured ? 'aspect-[4/3]' : 'aspect-[16/10]'}`}>
        <div className="absolute inset-0 overflow-hidden">
          <img src={service.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 via-transparent to-transparent" aria-hidden="true" />
        </div>
        <span className="absolute bottom-0 left-6 grid h-14 w-14 translate-y-1/2 place-items-center rounded-lg bg-navy-900 text-white shadow-lg transition duration-300 group-hover:bg-brand-orange">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-6 pt-11">
        <h3 className={`font-bold leading-snug ${featured ? 'text-xl' : 'text-lg'}`}>{service.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-steel-500">{service.short}</p>
        <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy-700 transition group-hover:gap-3 group-hover:text-brand-orange">
          {service.specs ? 'View specifications' : 'Learn more'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </button>
  )
}

const coreServices = services.filter((s) => s.core)
const productLines = services.filter((s) => !s.core)

export default function Services() {
  const [selected, setSelected] = useState<Service | null>(null)

  return (
    <section id="services" aria-labelledby="services-title" className="section-y relative bg-steel-50">
      <div className="blueprint-bg-light absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="Products & Services"
            title={<>Civil, PEB and steel — <span className="text-brand-orange">from foundation to roof</span></>}
            description="Civil construction, custom-designed pre-engineered buildings and structural steel works, plus the sheets, panels and accessories that complete them."
          />
          <Reveal>
            <a href="#contact" className="btn-navy shrink-0">Request a Free Quote <ArrowUpRight className="h-4 w-4" /></a>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-6 md:grid-cols-3" aria-label="Core services">
          {coreServices.map((service, i) => (
            <Reveal as="li" key={service.id} delay={i * 90}>
              <ServiceCard service={service} featured onOpen={() => setSelected(service)} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-20 flex items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Products</p>
            <h3 className="mt-3 text-2xl font-bold sm:text-3xl">Building products & components</h3>
          </div>
        </Reveal>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-label="Products">
          {productLines.map((service, i) => (
            <Reveal as="li" key={service.id} delay={(i % 3) * 90}>
              <ServiceCard service={service} onOpen={() => setSelected(service)} />
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10">
          <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-xl bg-navy-900 p-8 text-white sm:p-10 md:flex-row md:items-center">
            <div className="blueprint-bg absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <p className="eyebrow">Free Quote</p>
              <h3 className="mt-3 text-2xl font-bold text-white">Discover the power of steel</h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-navy-100/80">
                Share your building dimensions, loads and requirements — our team will respond with a solution for your project.
              </p>
            </div>
            <a href="#contact" className="btn-primary relative shrink-0">Get a Free Quote Today <ArrowRight className="h-4 w-4" /></a>
          </div>
        </Reveal>
      </div>

      <Modal open={!!selected} onClose={() => setSelected(null)} labelledBy="service-modal-title" className="max-w-4xl">
        {selected && (
          <div>
            <div className="relative aspect-[16/7] overflow-hidden sm:rounded-t-2xl">
              <img src={selected.image} alt={selected.title} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent" aria-hidden="true" />
              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <p className="eyebrow">{selected.core ? 'Service' : 'Product'}</p>
                <h3 id="service-modal-title" className="mt-2 text-2xl font-bold text-white sm:text-3xl">{selected.title}</h3>
              </div>
            </div>
            <div className="space-y-8 p-6 sm:p-8">
              <p className="leading-relaxed text-steel-600">{selected.description}</p>
              <ul className="grid gap-3 sm:grid-cols-2">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-navy-900">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-orange" aria-hidden="true" /> {h}
                  </li>
                ))}
              </ul>
              {selected.specs && (
                <div>
                  <h4 className="mb-4 text-lg font-bold">Technical specifications</h4>
                  <SpecsTable specs={selected.specs} />
                </div>
              )}
              <a href="#contact" onClick={() => setSelected(null)} className="btn-primary">
                Enquire about {selected.title.split(' — ')[0]} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
