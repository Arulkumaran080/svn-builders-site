import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight, Maximize2, MapPin, Tag, Info, ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import Modal from '../ui/Modal'
import { projects, projectCategories } from '../../data/projects'

type Filter = (typeof projectCategories)[number]

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const visible = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const current = openIndex !== null ? visible[openIndex] : null

  const step = (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + visible.length) % visible.length))

  useEffect(() => {
    if (openIndex === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openIndex, visible.length])

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            id="projects-title"
            eyebrow="Our Projects"
            title={<>Structures we have <span className="text-brand-orange">delivered</span></>}
            description="Pre-engineered buildings, industrial steel structures and civil construction works from our recent projects."
          />
          <Reveal>
            <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
              {projectCategories.map((cat) => {
                const count = cat === 'All' ? projects.length : projects.filter((p) => p.category === cat).length
                const active = filter === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFilter(cat)}
                    className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                      active ? 'border-navy-900 bg-navy-900 text-white' : 'border-steel-200 text-steel-600 hover:border-navy-900 hover:text-navy-900'
                    }`}
                  >
                    {cat} <span className={`ml-1 text-xs ${active ? 'text-brand-orange' : 'text-steel-400'}`}>{count}</span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((project, i) => (
            <li key={`${filter}-${project.id}`} className="animate-fade-up" style={{ animationDelay: `${(i % 6) * 60}ms` }}>
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                aria-haspopup="dialog"
                aria-label={`View details: ${project.title}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-steel-100 text-left"
              >
                <img src={project.image} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent opacity-90 transition duration-500 group-hover:opacity-100" aria-hidden="true" />
                <span className="absolute right-4 top-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-white text-navy-900 opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 transition duration-500 group-hover:-translate-y-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brand-orange">{project.category}</p>
                  <h3 className="mt-1.5 text-lg font-bold leading-snug text-white">{project.title}</h3>
                </div>
              </button>
            </li>
          ))}
        </ul>

        <Reveal>
          <p className="mt-8 flex items-start gap-2 text-sm text-steel-500">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-navy-400" aria-hidden="true" />
            Project details and locations are available on request.
          </p>
        </Reveal>
      </div>

      <Modal open={current !== null} onClose={() => setOpenIndex(null)} labelledBy="project-modal-title" className="max-w-5xl">
        {current && (
          <div className="grid lg:grid-cols-5">
            <div className="relative bg-navy-950 lg:col-span-3">
              <img src={current.image} alt={current.title} className="aspect-[4/3] h-full w-full object-cover lg:rounded-l-2xl" />
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4">
                <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-navy-900 shadow transition hover:bg-brand-orange hover:text-white">
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <span className="rounded-full bg-navy-950/70 px-3 py-1 text-xs font-medium text-white">
                  {(openIndex ?? 0) + 1} / {visible.length}
                </span>
                <button type="button" onClick={() => step(1)} aria-label="Next project" className="grid h-11 w-11 place-items-center rounded-full bg-white/90 text-navy-900 shadow transition hover:bg-brand-orange hover:text-white">
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="flex flex-col p-6 sm:p-8 lg:col-span-2">
              <p className="eyebrow">Project</p>
              <h3 id="project-modal-title" className="mt-3 pr-10 text-2xl font-bold leading-snug">{current.title}</h3>
              <p className="mt-4 leading-relaxed text-steel-500">{current.description}</p>
              <dl className="mt-6 space-y-3 border-t border-steel-100 pt-6 text-sm">
                <div className="flex items-center gap-3">
                  <Tag className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                  <dt className="text-steel-500">Category:</dt>
                  <dd className="font-medium text-navy-900">{current.category}</dd>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-brand-orange" aria-hidden="true" />
                  <dt className="text-steel-500">Location:</dt>
                  <dd className="font-medium text-navy-900">{current.location ?? 'Available on request'}</dd>
                </div>
              </dl>
              <a href="#contact" onClick={() => setOpenIndex(null)} className="btn-primary mt-8 self-start lg:mt-auto">
                Discuss a similar project <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
