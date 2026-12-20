import SectionHeading from '../ui/SectionHeading'
import Reveal from '../ui/Reveal'
import { strengths } from '../../data/strengths'
import { company } from '../../data/company'

export default function WhyChooseUs() {
  return (
    <section id="why-us" aria-labelledby="why-title" className="section-y relative overflow-hidden bg-steel-50">
      <div className="blueprint-bg-light absolute inset-0" aria-hidden="true" />
      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                id="why-title"
                eyebrow="Why Choose Us"
                title={<>Quality you can <span className="text-brand-orange">build on</span></>}
                description={`We believe “${company.philosophy}” ${company.commitment}`}
              />
              <Reveal delay={150}>
                <a href="#contact" className="btn-navy mt-8">Talk to our team</a>
              </Reveal>
            </div>
          </div>

          <ul className="grid gap-5 sm:grid-cols-2 lg:col-span-8">
            {strengths.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 2) * 100}>
                <article className="group relative h-full overflow-hidden rounded-xl border border-steel-100 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-22px_rgba(11,31,58,0.3)]">
                  <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-brand-orange transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
                  <span className="grid h-12 w-12 place-items-center rounded-lg bg-navy-900 text-white transition duration-300 group-hover:bg-brand-orange">
                    <s.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel-500">{s.text}</p>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
