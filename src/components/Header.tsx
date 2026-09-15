export default function Header() {
  return (
    <header className="animate-rise flex flex-col gap-3">
      <span className="text-sm font-medium tracking-wide text-[var(--color-muted)] uppercase">
        Rohan Dhanawade
      </span>
      <h1 className="text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl">
        Apps
      </h1>
      <p className="max-w-md text-base leading-relaxed text-[var(--color-muted)]">
        A little home for the things I&rsquo;ve built. Pick one to open.
      </p>
    </header>
  )
}
