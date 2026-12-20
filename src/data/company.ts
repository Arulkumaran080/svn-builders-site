/**
 * SVN Builders — company information.
 * Name, tagline, email and phone are SVN Builders' own.
 * Product technical content comes from the company profile PDF.
 * Anything not yet confirmed by SVN Builders (address, year founded, certifications,
 * clients, capacity) has deliberately been left out — see README "Pending details".
 */
export const company = {
  name: 'SVN Builders',
  shortName: 'SVN',
  brandTagline: 'Building Your Vision',
  tagline: 'Building the Future with Steel Structures',
  subTagline: 'Durable, Reliable, and Sustainable Steel Solutions',
  disciplines: ['Civil Construction', 'PEB Structures', 'Steel Structures'],
  description:
    'Civil construction, pre-engineered buildings and steel structures — with the purlins, deck sheets, roofing, panels and accessories that complete them.',
  intro: [
    'SVN Builders delivers civil construction, pre-engineered buildings (PEB) and steel structures — from industrial sheds and warehouses to structural steel works and multi-storey buildings.',
    'Alongside construction, we supply the building components a project needs: C & Z purlins, deck sheets, galvanized and colour coated sheets, PUF panels, UPVC roofing, crash barriers and PEB accessories.',
  ],
  motto: 'Customer delight is our motto, and we leave no stone unturned to achieve it.',
  purpose: 'To build with quality our customers can trust with confidence and use with pleasure.',
  philosophy: 'Quality is never an accident, it is always the result of intelligent efforts.',
  commitment:
    'Every improvement and innovation we make is motivated by the desire to cater to our customers’ requirements.',
  benefits: ['Faster construction', 'Cost-effective', 'Eco-friendly'],
  contact: {
    phones: ['7598124214'],
    email: 'svnbuildersinfo@gmail.com',
  },
} as const

export const designCodes = [
  'Bureau of Indian Standards – IS 800, IS 801, IS 875, IS 1893',
  'American Institute of Steel Construction (AISC)',
  'American Iron and Steel Institute (AISI)',
  'Metal Building Manufacturers Association (MBMA)',
  'American Welding Society (AWS)',
  'Uniform Building Code (UBC)',
  'International Building Code (IBC)',
] as const

export const processSteps = [
  { title: 'Design & Engineering', text: 'Structures designed to your requirements, with detailed design calculations shared with consultants.' },
  { title: 'Fabrication & Supply', text: 'Steel members, sheeting and components prepared to approved drawings.' },
  { title: 'Delivery to Site', text: 'Materials transported and checked so they arrive at site undamaged.' },
  { title: 'Erection & Civil Works', text: 'Steel erection and civil construction managed on site.' },
  { title: 'Project Handover', text: 'A finished structure that lets you focus on your business objectives.' },
] as const

export const telHref = (phone: string) => `tel:+91${phone}`
export const formatPhone = (phone: string) => `+91 ${phone.slice(0, 5)} ${phone.slice(5)}`
