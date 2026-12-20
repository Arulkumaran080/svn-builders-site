/**
 * SVN Builders project photographs.
 * Project names, clients and locations have not been provided yet, so titles describe
 * the work shown. Add `location` (and better titles) once the details are confirmed.
 */
import boilerStructure from '../assets/images/svn-steel-boiler-structure.jpg'
import steelPlatform from '../assets/images/svn-steel-platform.jpg'
import warehouseInterior from '../assets/images/svn-peb-warehouse-interior.jpg'
import frameErection from '../assets/images/svn-peb-frame-erection.jpg'
import civilMasonry from '../assets/images/svn-civil-masonry.jpg'
import multiStorey from '../assets/images/svn-civil-multistorey.jpg'

export const projectCategories = ['All', 'PEB Structures', 'Steel Structures', 'Civil Construction'] as const
export type ProjectCategory = Exclude<(typeof projectCategories)[number], 'All'>

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  image: string
  description: string
  location?: string
}

export const projects: Project[] = [
  {
    id: 'peb-frame-erection',
    title: 'Large-Span PEB Shed — Frame Erection',
    category: 'PEB Structures',
    image: frameErection,
    description: 'Multi-bay pre-engineered building with tapered portal frames, roof purlins and wall girts erected, alongside the floor slab work.',
  },
  {
    id: 'peb-warehouse-interior',
    title: 'PEB Warehouse with Finished Flooring',
    category: 'PEB Structures',
    image: warehouseInterior,
    description: 'Completed clear-span warehouse interior with sheeted walls, framed windows, roof skylights and a finished floor.',
  },
  {
    id: 'steel-boiler-structure',
    title: 'Industrial Steel Support Structure',
    category: 'Steel Structures',
    image: boilerStructure,
    description: 'Multi-level structural steel framework with bracing, built around industrial plant equipment and a chimney stack.',
  },
  {
    id: 'steel-platform',
    title: 'Steel Platform with Spiral Staircase',
    category: 'Steel Structures',
    image: steelPlatform,
    description: 'Elevated steel platform with cross-bracing, safety railings, a spiral staircase and a sheeted roof.',
  },
  {
    id: 'civil-multistorey',
    title: 'Multi-Storey Building Construction',
    category: 'Civil Construction',
    image: multiStorey,
    description: 'Multi-storey RCC framed building with block masonry walls and window openings, under construction with scaffolding.',
  },
  {
    id: 'civil-masonry',
    title: 'RCC Frame & Masonry Works',
    category: 'Civil Construction',
    image: civilMasonry,
    description: 'RCC columns and block masonry walls in progress, with the site team working from scaffolding.',
  },
]
