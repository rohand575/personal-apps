import { apps } from '../apps.config'
import AppCard from './AppCard'

export default function AppGrid() {
  return (
    <section
      aria-label="Apps"
      className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3"
    >
      {apps.map((app, i) => (
        <AppCard key={app.id} app={app} index={i} />
      ))}
    </section>
  )
}
