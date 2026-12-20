import { company } from '../../data/company'

type LogoProps = {
  /** "light" = for white/light backgrounds, "dark" = for navy/dark backgrounds */
  variant?: 'light' | 'dark'
  showText?: boolean
  showTagline?: boolean
  className?: string
}

/**
 * SVN Builders brand mark: a pre-engineered steel portal frame enclosing a
 * three-tower skyline, with the tallest tower in construction orange.
 * Echoes the original SVN logo (skyline + steel frame) in a simpler, icon-friendly form.
 */
export function LogoMark({ variant = 'light', className = 'h-11 w-11' }: Pick<LogoProps, 'variant' | 'className'>) {
  const tile = variant === 'light' ? '#0b1f3a' : '#ffffff'
  const ink = variant === 'light' ? '#ffffff' : '#0b1f3a'
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill={tile} />
      {/* portal frame */}
      <path d="M11 51V29.5L32 13l21 16.5V51" fill="none" stroke={ink} strokeWidth="4.5" strokeLinejoin="miter" />
      {/* skyline */}
      <rect x="19.5" y="37" width="6.5" height="14" fill={ink} opacity="0.55" />
      <rect x="28.75" y="27" width="6.5" height="24" fill="#f07c1b" />
      <rect x="38" y="33" width="6.5" height="18" fill={ink} opacity="0.8" />
      {/* ground beam */}
      <path d="M7 52.5h50" stroke={ink} strokeWidth="3" />
    </svg>
  )
}

export default function Logo({ variant = 'light', showText = true, showTagline = true, className = '' }: LogoProps) {
  const primary = variant === 'light' ? 'text-navy-900' : 'text-white'
  const secondary = variant === 'light' ? 'text-steel-500' : 'text-navy-200'
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark variant={variant} />
      {showText && (
        <span className="flex flex-col leading-none">
          <span className={`font-display text-[1.35rem] font-extrabold tracking-[0.02em] ${primary}`}>
            SVN <span className="text-brand-orange">BUILDERS</span>
          </span>
          {showTagline && (
            <span className={`mt-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.28em] ${secondary}`}>{company.brandTagline}</span>
          )}
        </span>
      )}
    </span>
  )
}
