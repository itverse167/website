export interface RoadmapPhase {
  id: 'now' | 'next' | 'future'
  label: string
  items: string[]
}

// The NOW / NEXT / FUTURE distinction matters — never present future plans as current services.
export const roadmapPhases: RoadmapPhase[] = [
  {
    id: 'now',
    label: 'Now',
    items: ['Student-led initiative', 'Workshops', 'Mentorship', 'Career awareness', 'Technology exploration'],
  },
  {
    id: 'next',
    label: 'Next',
    items: ['Structured learning programs', 'Projects', 'Certification pathways', 'Community', 'More mentors'],
  },
  {
    id: 'future',
    label: 'Future',
    items: ['Courses', 'Internship preparation', 'Industry collaboration', 'Internship opportunities', 'Expanded student community'],
  },
]
