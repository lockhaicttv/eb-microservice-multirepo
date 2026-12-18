export interface EventVisual {
  category: string
  icon: string
  /** One hue per category — the color means the category, nothing else. */
  tint: string
  /** Single-hue wash for legacy media areas (EventDetail, Profile tickets). */
  gradient: string
  venue: string
  date: string
  badge?: string
}

/** Category hues, muted to sit inside the warm ink theme. */
export const CATEGORY_TINTS: Record<string, string> = {
  Concerts: '#c05a3a',
  'EDM & Nightlife': '#5c54a8',
  Festivals: '#a84a6e',
  'Tech & AI': '#3f8f8a',
  'VIP Experience': '#a8842f',
  Comedy: '#4f7fb8'
}

export const EVENT_VISUALS: Record<string, EventVisual> = {
  'e-1': {
    category: 'Concerts',
    icon: 'music_note',
    tint: CATEGORY_TINTS['Concerts'],
    gradient: 'from-[#c05a3a]/30 to-transparent',
    venue: 'Nhà hát Lớn Hà Nội',
    date: 'Sat, Oct 24 · 8:00 PM'
  },
  'e-2': {
    category: 'Concerts',
    icon: 'stadium',
    tint: CATEGORY_TINTS['Concerts'],
    gradient: 'from-[#c05a3a]/30 to-transparent',
    venue: 'The Wall Indie House',
    date: 'Fri, Nov 06 · 9:00 PM'
  },
  'e-3': {
    category: 'Tech & AI',
    icon: 'neurology',
    tint: CATEGORY_TINTS['Tech & AI'],
    gradient: 'from-[#3f8f8a]/30 to-transparent',
    venue: 'Hanoi Out-of-Office Center',
    date: 'Tue, Dec 01 · 9:00 AM',
    badge: '2-day pass'
  },
  'e-4': {
    category: 'Festivals',
    icon: 'festival',
    tint: CATEGORY_TINTS['Festivals'],
    gradient: 'from-[#a84a6e]/30 to-transparent',
    venue: 'Bill Graham Civic Auditorium',
    date: 'Fri, Oct 24 · 8:00 PM',
    badge: '3-day pass'
  },
  'e-5': {
    category: 'VIP Experience',
    icon: 'star',
    tint: CATEGORY_TINTS['VIP Experience'],
    gradient: 'from-[#a8842f]/30 to-transparent',
    venue: 'Backstage Lounge · Grand Hall',
    date: 'Sat, Oct 25 · 6:00 PM',
    badge: 'Meet & greet'
  }
}

export const getEventVisual = (id: string): EventVisual => EVENT_VISUALS[id] ?? EVENT_VISUALS['e-1']

export const CATEGORIES = [
  { label: 'All events', icon: 'explore' },
  { label: 'Concerts', icon: 'music_note' },
  { label: 'EDM & Nightlife', icon: 'nightlife' },
  { label: 'Festivals', icon: 'festival' },
  { label: 'Tech & AI', icon: 'neurology' },
  { label: 'Comedy', icon: 'theater_comedy' }
] as const
