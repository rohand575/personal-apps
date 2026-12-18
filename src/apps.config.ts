export type Accent = 'indigo' | 'rose' | 'teal' | 'amber' | 'violet' | 'sky'

export type AppEntry = {
  /** Stable id, also used as the React key. */
  id: string
  name: string
  description: string
  /** Absolute URL the card opens. */
  url: string
  /** Emoji shown in the card tile. */
  icon: string
  /** Accent used for the tile background + hover ring. */
  accent: Accent
}

/**
 * Single source of truth for the launcher cards.
 * Add a new app by appending one entry here.
 */
export const apps: AppEntry[] = [
  {
    id: 'subscriptions',
    name: 'Subscriptions',
    description: 'Track recurring subscriptions, renewals, and monthly spend.',
    url: 'https://subscriptions.rohan-dhanawade.de',
    icon: '💳',
    accent: 'indigo',
  },
  {
    id: 'canvas',
    name: 'Canvas',
    description: 'A clean, distraction-free space to sketch and draw.',
    url: 'https://canvas.rohan-dhanawade.de',
    icon: '🎨',
    accent: 'rose',
  },
  {
    id: 'organizer',
    name: 'Organizer',
    description: 'Keep tasks, notes, and plans neatly in one place.',
    url: 'https://organizer.rohan-dhanawade.de',
    icon: '🗂️',
    accent: 'teal',
  },
  {
    id: 'sketchpad',
    name: 'Sketchpad',
    description: 'Jot quick ideas and freehand sketches on the fly.',
    url: 'https://sketchpad.rohan-dhanawade.de',
    icon: '✏️',
    accent: 'amber',
  },
  {
    id: 'pact',
    name: 'Pact',
    description: 'The things we agreed on, sealed.',
    url: 'https://pact.rohan-dhanawade.de',
    icon: '🤝',
    accent: 'violet',
  },
]
