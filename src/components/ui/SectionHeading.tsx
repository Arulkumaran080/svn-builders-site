import type { ReactNode } from 'react'
import Reveal from './Reveal'

type Props = {
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  id?: string
}

export default function SectionHeading({ eyebrow, title, description, align = 'left', tone = 'light', id }: Props) {
  const centered = align === 'center'
  return (
    <Reveal className={`max-w-2xl ${centered ? 'mx-auto text-center' : ''}`}>
      <p className={`eyebrow ${centered ? 'justify-center' : ''}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-[2.75rem] ${tone === 'dark' ? 'text-white' : ''}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed sm:text-lg ${tone === 'dark' ? 'text-navy-100/80' : 'text-steel-500'}`}>{description}</p>
      )}
    </Reveal>
  )
}
