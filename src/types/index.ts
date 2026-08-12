export interface Mentor {
  name: string
  role: string
  status: 'active' | 'coming-soon'
}

export interface Verse {
  id: string
  name: string
  tag: string
  represents: string[]
  description: string
  mission: string
  colorFrom: string
  colorTo: string
  colorFromLight: string
  colorToLight: string
  path: string
  icon: 'net' | 'ai' | 'data' | 'cloud' | 'cyber' | 'de'
  mentor: Mentor
  careerPaths: string[]
  skills: string[]
  certifications: string[]
  status: 'now' | 'next' | 'future'
}

export interface Pillar {
  id: string
  title: string
  description: string
  icon: 'learn' | 'build' | 'grow' | 'connect'
}

export interface RoadmapStage {
  id: string
  index: number
  title: string
  description: string
}

export interface NavLink {
  label: string
  href: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  verseId?: string
  initials: string
  accentColor: string
  bio?: string
}

export type NewsCategory = 'EVENT' | 'WORKSHOP' | 'COURSE' | 'ANNOUNCEMENT' | 'PROJECT' | 'COMMUNITY' | 'CAREER'
export type NewsStatus = 'Upcoming' | 'Open' | 'Completed' | 'Ongoing'

export interface AgendaItem {
  duration: string
  activity: string
}

export interface NewsItem {
  slug: string
  title: string
  category: NewsCategory
  status: NewsStatus
  date: string
  time?: string
  duration?: string
  mode?: string
  location?: string
  presenter?: string
  language?: string
  shortDescription: string
  content: string[]
  topics?: string[]
  agenda?: AgendaItem[]
  deliverables?: string[]
  relatedVerseId?: string
  registrationUrl?: string
  ctaLabel?: string
}

export interface PersonalProject {
  id: string
  name: string
  description: string
  stack: string[]
  role: string
  link?: string
}
