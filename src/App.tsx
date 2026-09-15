import Header from './components/Header'
import AppGrid from './components/AppGrid'

export default function App() {
  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-3xl flex-col px-6 pt-[max(4rem,env(safe-area-inset-top))] pb-[max(3rem,env(safe-area-inset-bottom))] sm:pt-24">
      <Header />

      <main className="mt-10 sm:mt-14">
        <AppGrid />
      </main>

      <footer className="mt-auto pt-16 text-center text-xs text-[var(--color-muted)]">
        &copy; {new Date().getFullYear()} Rohan Dhanawade
      </footer>
    </div>
  )
}
