import type { AppEntry, Accent } from '../apps.config'

/**
 * Static class strings per accent so Tailwind's compiler keeps them
 * (dynamically-built class names would be purged from the build).
 */
const accentStyles: Record<
  Accent,
  { tile: string; ring: string; glow: string }
> = {
  indigo: {
    tile: 'bg-indigo-50 text-indigo-600',
    ring: 'group-hover:ring-indigo-200/80',
    glow: 'group-hover:shadow-indigo-200/50',
  },
  rose: {
    tile: 'bg-rose-50 text-rose-600',
    ring: 'group-hover:ring-rose-200/80',
    glow: 'group-hover:shadow-rose-200/50',
  },
  teal: {
    tile: 'bg-teal-50 text-teal-600',
    ring: 'group-hover:ring-teal-200/80',
    glow: 'group-hover:shadow-teal-200/50',
  },
  amber: {
    tile: 'bg-amber-50 text-amber-600',
    ring: 'group-hover:ring-amber-200/80',
    glow: 'group-hover:shadow-amber-200/50',
  },
  violet: {
    tile: 'bg-violet-50 text-violet-600',
    ring: 'group-hover:ring-violet-200/80',
    glow: 'group-hover:shadow-violet-200/50',
  },
  sky: {
    tile: 'bg-sky-50 text-sky-600',
    ring: 'group-hover:ring-sky-200/80',
    glow: 'group-hover:shadow-sky-200/50',
  },
}

type Props = {
  app: AppEntry
  /** Index used to stagger the entrance animation. */
  index: number
}

export default function AppCard({ app, index }: Props) {
  const accent = accentStyles[app.accent]

  return (
    <a
      href={app.url}
      className={[
        'group animate-rise relative flex flex-col gap-3.5 overflow-hidden rounded-2xl sm:gap-5 sm:rounded-[var(--radius-card)]',
        'border border-[var(--color-hairline)] bg-[var(--color-surface)] p-4 sm:p-7',
        'shadow-[var(--shadow-soft)] ring-1 ring-transparent transition-all duration-300 ease-out',
        'hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400',
        accent.ring,
        accent.glow,
      ].join(' ')}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-center justify-between">
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-xl text-2xl transition-transform duration-300 group-hover:scale-110 sm:h-14 sm:w-14 sm:rounded-2xl sm:text-3xl ${accent.tile}`}
          aria-hidden="true"
        >
          {app.icon}
        </span>
        <svg
          className="h-5 w-5 -translate-x-1 text-[var(--color-muted)] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17 17 7" />
          <path d="M7 7h10v10" />
        </svg>
      </div>

      <div className="flex flex-col gap-1 sm:gap-1.5">
        <h2 className="text-base font-semibold tracking-tight text-[var(--color-ink)] sm:text-lg">
          {app.name}
        </h2>
        <p className="text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
          {app.description}
        </p>
      </div>
    </a>
  )
}
