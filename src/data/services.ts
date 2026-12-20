import type { LucideIcon } from 'lucide-react'
import { Warehouse, Building2, Construction, Frame, Ruler, Layers, Grid3x3, PaintBucket, Snowflake, ShieldCheck, Home, Wind } from 'lucide-react'

import pebImg from '../assets/images/svn-peb-warehouse-interior.jpg'
import civilImg from '../assets/images/svn-civil-multistorey.jpg'
import steelImg from '../assets/images/svn-steel-boiler-structure.jpg'
import lgsfImg from '../assets/images/lgsf-wall.jpg'
import purlinImg from '../assets/images/purlin-roof.jpg'
import deckImg from '../assets/images/deck-sheet.jpg'
import giImg from '../assets/images/mfg-2.jpg'
import ppgiImg from '../assets/images/ppgi-sheets.jpg'
import pufImg from '../assets/images/puf-panel.jpg'
import barrierImg from '../assets/images/crash-barrier.jpg'
import upvcImg from '../assets/images/upvc-trapezoidal.jpg'
import accessoryImg from '../assets/images/accessory-fascia.jpg'

export type SpecTable = { headers: string[]; rows: string[][] }

export type Service = {
  id: string
  title: string
  short: string
  description: string
  icon: LucideIcon
  image: string
  highlights: string[]
  specs?: SpecTable
  /** Core construction service (shown in the top row) vs. product / component line */
  core?: boolean
}

/** Core services (SVN Builders' disciplines) followed by product lines from the company profile. */
export const services: Service[] = [
  {
    id: 'civil',
    core: true,
    title: 'Civil Construction',
    short: 'RCC framed structures, block masonry and multi-storey building works.',
    description:
      'Civil construction works including RCC framing, block masonry and multi-storey buildings, delivered alongside our PEB and steel structure projects.',
    icon: Building2,
    image: civilImg,
    highlights: ['RCC framed structures', 'Block masonry works', 'Multi-storey buildings', 'Civil works for PEB & steel projects'],
  },
  {
    id: 'peb',
    core: true,
    title: 'Pre-Engineered Buildings',
    short: 'Custom-designed PEB structures planned and constructed in line with Indian Standards and international codes.',
    description:
      'Our technical strengths help turn complicated and expensive traditional steel buildings into simpler and more cost-effective pre-designed, pre-engineered buildings — without losing usability or function. Buildings include all primary and secondary framing, connections, a choice of 2 roof systems and 3 wall systems, fixings, weather-proofing sealants, thermal or acoustic insulation, liner panels, flashings, integrated accessories, crane beams and rails, and mezzanine floors. Buildings can accept EOT, monorail and under-hung crane systems.',
    icon: Warehouse,
    image: pebImg,
    highlights: ['Clear span, single slope, multi-span, multi-gable & lean-to frames', 'Crane brackets & runway beams', 'Mezzanine floors', 'Built to IS, AISC & MBMA codes'],
    specs: {
      headers: ['Parameter', 'Value'],
      rows: [
        ['Common bay spacing', '6 m, 7.5 m and 9 m'],
        ['Common roof slope', '1/10 (1/12, 1/15 etc. attainable)'],
        ['Roof live load', '0.75 kN/m²'],
        ['Wind load', 'IS 875 (Part 3) – 1987'],
        ['Seismic load', 'IS 1893 (Part 1): 2002'],
        ['Collateral load', '0.1 to 0.3 kN/m² (typical)'],
        ['Dead load', 'IS 875 (Part 1) – 1987'],
      ],
    },
  },
  {
    id: 'steel-structures',
    core: true,
    title: 'Steel Structures',
    short: 'Industrial structural steel works — support structures, platforms, staircases and frameworks.',
    description:
      'Structural steel works for industrial and commercial sites, including multi-level support structures for plant equipment, elevated platforms with railings, staircases and braced steel frameworks.',
    icon: Construction,
    image: steelImg,
    highlights: ['Industrial support structures', 'Platforms & spiral staircases', 'Braced multi-level frameworks', 'Railings & roofing'],
  },
  {
    id: 'lgsf',
    title: 'Light Gauge Steel Frame Structures',
    short: 'Quick, easy LGSF construction for single to multi-storey buildings, roofs, walls, floors and decks.',
    description:
      'The LGSF frame is assembled from cold-formed galvanized steel profiles. Insulation placed between the frame elements provides heat insulation, meets acoustical requirements and acts as an efficient fire protection tool. LGSF can be used for roof systems, wall systems, floor systems, roof panels, decks and also for the entire building.',
    icon: Frame,
    image: lgsfImg,
    highlights: ['100% eco friendly', 'Fire resistant & lightweight', 'Expeditious construction', 'Seismic properties & dimensional accuracy', 'Less waste, greater recyclability', 'Mould-free, toxin-free & insect damage resistant'],
  },
  {
    id: 'purlins',
    title: 'C & Z Purlins',
    short: 'Horizontal roof support members that also increase a building’s resistance to heavy winds.',
    description:
      'Purlins are widely used in engineering industries, PEB structures and for assembling machinery. They are manufactured using cutting-edge machinery and technology by highly qualified employees, adhering to all industry standards and norms.',
    icon: Ruler,
    image: purlinImg,
    highlights: ['C purlin, Z purlin & U channel', 'Galvanized or HR material', 'Thickness 0.80–3.00 mm'],
    specs: {
      headers: ['Specification', 'C purlin', 'Z purlin', 'U channel'],
      rows: [
        ['Thickness', '0.80–3.00 mm', '1.00–3.00 mm', '1.80–2.50 mm'],
        ['Width', '80–300 mm', '80–300 mm', '50–250 mm'],
        ['Height', '30–100 mm', '30–100 mm', '25–60 mm'],
        ['Lips', '10–20 mm', '10–20 mm', 'N/A'],
        ['Inner angle', '90°', '45°', '90°'],
        ['Material', 'Galvanized/HR', 'Galvanized/HR', 'Galvanized/HR'],
      ],
    },
  },
  {
    id: 'deck',
    title: 'Deck Sheets',
    short: 'Composite deck profiles including TR 60+ and TR 76+ with engineered embossment.',
    description:
      'Deck profiles are engineered for optimum deck/concrete composite action. The TR 60+ profile offers unpropped spans in excess of 3.5 m, reduced concrete volume and a fire rating of up to 4 hours, with soffit “Wedge Nut” fixings available with a load capacity of up to 1 kN.',
    icon: Layers,
    image: deckImg,
    highlights: ['Profiles 44/130, 51/240, TR 60, TR 76', 'Yield strength 245/350 MPa', 'Fire rating up to 4 hours (TR 60+)'],
    specs: {
      headers: ['Specification', '44/130', '51/240', 'TR 60', 'TR 76'],
      rows: [
        ['Thickness', '0.60–1.20 mm', '0.80–1.60 mm', '0.80–2.00 mm', '0.80–2.00 mm'],
        ['Supplied width', '960 mm', '990 mm', '700 mm', '900 mm'],
        ['Covered width', '910 mm', '960 mm', '666 mm', '885 mm'],
        ['Pitch height', '44 mm', '51 mm', '60 mm', '75 mm'],
        ['Crest distance', '130 mm', '240 mm', '333 mm', '300 mm'],
        ['Length', 'As per requirement', '', '', ''],
        ['Yield strength', '245/350 MPa', '', '', ''],
      ],
    },
  },
  {
    id: 'galvanized',
    title: 'Galvanized Steel Sheets & Coils',
    short: 'Galvanized Plain (GP), Galvanized Corrugated (GC) and Galvanized Plain Skin Pass (GPSP).',
    description:
      'Galvanized sheets and coils supplied in plain, corrugated and skin-pass forms with a glossy finish in uniform spangle or zero spangle, chromated, non-chromated or oily.',
    icon: Grid3x3,
    image: giImg,
    highlights: ['Thickness 0.20–3.00 mm', 'Coating 80–550 gsm', 'Width 10–1450 mm as required'],
    specs: {
      headers: ['Specification', 'GP', 'GC', 'GPSP'],
      rows: [
        ['Thickness', '0.20–3.00 mm', '0.30–3.00 mm', '0.30–3.00 mm'],
        ['Width', 'As per requirement from 10–1450 mm', '', ''],
        ['Coating', '80–550 gsm', '80–550 gsm', '80–550 gsm'],
        ['Tensile strength', '245–550 MPa', '245–550 MPa', '245–550 MPa'],
        ['Chromating', 'Chromated / Non-chromated / Oily', '', ''],
        ['Surface finish', 'Glossy finish with uniform spangle, zero spangle', '', ''],
      ],
    },
  },
  {
    id: 'prepainted',
    title: 'Pre-Painted Galvanized Sheets & Coils',
    short: 'PPGI, PPGL and bare galvalume in colours and guard film as per requirement.',
    description:
      'Colour coated sheets and coils in pre-painted galvanized iron (PPGI), pre-painted galvalume (PPGL) and bare galvalume, with RMP, SMP or PVDF paint systems.',
    icon: PaintBucket,
    image: ppgiImg,
    highlights: ['Thickness 0.30–0.80 mm', 'Paint system RMP / SMP / PVDF', 'Colour as per requirement'],
    specs: {
      headers: ['Specification', 'PPGI', 'PPGL', 'Bare Galvalume'],
      rows: [
        ['Thickness', '0.30–0.80 mm', '0.30–0.80 mm', '0.30–0.80 mm'],
        ['Supplied width', '1060/1220 mm', '1060/1220 mm', '1060/1220 mm'],
        ['Covered width', '1000/1200 mm', '1000/1200 mm', '1000/1200 mm'],
        ['Yield strength', '245/550 MPa', '245/550 MPa', '245/550 MPa'],
        ['Coating', '70, 120 GSM', 'AZ-70, AZ-150', 'AZ-100, AZ-150'],
        ['Paint system', 'RMP', 'RMP/SMP/PVDF', '—'],
      ],
    },
  },
  {
    id: 'puf',
    title: 'PUF Insulated Panels',
    short: 'Easy to install, affordable insulated panels for cold storage, warehouses and prefab structures.',
    description:
      'Typical applications of PUF insulated panels include foundation systems of industrial and commercial buildings, cold storage, warehouses and prefab structures. Fascia options include PPGS, PPGL, aluminium, cement fibre board and stainless steel.',
    icon: Snowflake,
    image: pufImg,
    highlights: ['Core thickness 30–150 mm', 'Thermal conductivity 0.023', 'Fire resistant'],
    specs: {
      headers: ['Specification', 'PUF panel'],
      rows: [
        ['Width – wall / roof', '1200 mm / 993 mm'],
        ['Core thickness', '30–150 mm'],
        ['K value (W/m²K)', '0.75–0.15'],
        ['Density', '40 ± 2 kg/m³'],
        ['Thermal conductivity at 10 °C', '0.023'],
        ['Closed cell content', '92–95%'],
        ['Water absorption', '0.20% at 100% RH'],
        ['Fire class', 'Fire resistant'],
      ],
    },
  },
  {
    id: 'crash-barrier',
    title: 'Crash Barriers',
    short: 'W-beam and Thrie-beam steel guardrail systems that guide vehicles to safer stops.',
    description:
      'Guardrail provides highly-visible protection in all weather conditions, helping to increase driver confidence. The system absorbs the impact of out-of-control vehicles while guiding them to safer stops. All beams, posts and spacers are hot-dip galvanized to 550 gsm as per AASHTO/MoST requirements, and connection bolts and nuts are hot-dip galvanized in accordance with IS 1367 grade 4.6.',
    icon: ShieldCheck,
    image: barrierImg,
    highlights: ['W-beam & Thrie-beam systems', 'Hot-dip galvanized to 550 gsm', 'As per AASHTO/MoST'],
  },
  {
    id: 'upvc',
    title: 'UPVC Roofing Sheets',
    short: 'Multilayer UPVC colour coated roofing sheets in trapezoidal and glazing tile profiles.',
    description:
      'Multilayer UPVC colour coated roofing sheets. Each sheet has three layers: an ASA layer for UV protection and weatherability, a hybrid layer for heat and sound insulation, and a UPVC layer for corrosion resistance and protection from chemicals, fumes and acids. Applications range from industrial sheds, warehouses and paper mills to resorts, schools and hospitals — best recommended for chemical factories, galvanizing plants, textile industries and food factories.',
    icon: Home,
    image: upvcImg,
    highlights: ['No rusting & chemical corrosion resistant', 'Fire retardant, heat & temperature resistant', '3-layer construction: ASA, hybrid, UPVC'],
    specs: {
      headers: ['Specification', 'Trapezoidal', 'Glazing Tile'],
      rows: [
        ['Thickness', '2, 2.5, 3, 3.5 & 4 mm', '2.5, 3, 3.5 & 4 mm'],
        ['Covered width', '1050 mm', '960 mm'],
        ['Supplied width', '1150 mm', '1090 mm'],
        ['Wave height', '25 mm', '28 mm'],
        ['Wave width', '61 mm', '80 mm'],
        ['Centre to centre wave width', '210 mm', '160 mm'],
        ['Length & colour', 'As per customer requirement', 'As per customer requirement'],
      ],
    },
  },
  {
    id: 'accessories',
    title: 'PEB Accessories',
    short: 'Ridge vents, turbo vents, louvers, flashings, gutters, skylights, roll-up doors, canopies and fascia.',
    description:
      'A complete range of integrated building accessories for pre-engineered buildings, including standard flashing and trims such as ridge caps, gable trims, corner trims, eave trims and gutters.',
    icon: Wind,
    image: accessoryImg,
    highlights: ['Ridge vent, turbo vent & louvers', 'Flashing, trims & gutters', 'Windows, skylights & roll-up doors', 'Canopy & fascia'],
  },
]
