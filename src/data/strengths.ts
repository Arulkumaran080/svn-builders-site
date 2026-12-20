import type { LucideIcon } from 'lucide-react'
import { Layers, FileCheck2, Cog, Timer, Users, Leaf } from 'lucide-react'

/**
 * "Why Choose Us" cards. Kept to strengths that follow from SVN Builders' services.
 * Add certifications, years of experience, project counts etc. once confirmed.
 */
export const strengths: { title: string; text: string; icon: LucideIcon }[] = [
  { icon: Layers, title: 'Civil + Steel Under One Roof', text: 'Civil construction, pre-engineered buildings and steel structures handled by a single team — fewer hand-offs, clearer accountability.' },
  { icon: FileCheck2, title: 'Built to Recognised Codes', text: 'Pre-engineered buildings designed in line with Indian Standards (IS 800, 801, 875, 1893) and AISC, AISI, MBMA, AWS, UBC & IBC.' },
  { icon: Cog, title: 'Engineered, Not Guessed', text: 'Structures designed for the loads they carry, with detailed design calculations provided to assist consultants.' },
  { icon: Timer, title: 'Faster Construction', text: 'Pre-engineered steel structures go up faster than conventional construction, so your facility is ready sooner.' },
  { icon: Users, title: 'Design to Handover', text: 'Design and engineering, supply, site erection and civil works managed through to project handover.' },
  { icon: Leaf, title: 'Cost-Effective & Eco-Friendly', text: 'Steel solutions that are durable, reliable and sustainable, with recyclable materials and less site waste.' },
]
