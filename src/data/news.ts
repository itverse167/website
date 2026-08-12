import type { NewsItem } from '../types'

// Add new items here — the /news pages render straight from this array.
// Never invent a date, location, or registration link that wasn't confirmed.
export const news: NewsItem[] = [
  {
    slug: 'beyond-the-classroom-2026',
    title: 'Beyond the Classroom: Building Your Career in IT',
    category: 'WORKSHOP',
    status: 'Upcoming',
    date: '19 August 2026',
    time: '6:30 PM',
    duration: 'Approx. 2 hours (120 minutes)',
    mode: 'In-person',
    location: 'Asia Pacific University of Technology and Innovation (APU) — Classroom',
    presenter: 'Abdelrahman Mohamed, final-year Computer Engineering (Honours) student',
    language: 'Presented in Arabic',
    shortDescription:
      'A workshop organized under the ITVerse initiative to help students bridge the gap between what they learn in their degree and what the IT industry actually expects from them.',
    content: [
      '"Beyond the Classroom: Building Your Career in IT" walks attendees through the modern IT landscape and helps them identify which specialization — Networking, Cybersecurity, Software Development, Artificial Intelligence, or Cloud Computing — best fits their interests and strengths.',
      'The session explains why professional certifications matter and how they complement a university degree, and introduces the most relevant certification pathways, including CompTIA and Cisco\u2019s CCNA.',
      'By the end of the session, attendees will leave with a clear, practical roadmap covering the skills to build, the certifications to pursue, and the concrete next steps to start their IT career.',
    ],
    topics: [
      'IT career paths & the 5 key IT domains',
      'Networking',
      'Cybersecurity',
      'Software Development',
      'Artificial Intelligence',
      'Cloud Computing',
      'Why certifications matter',
      'CompTIA & Cisco CCNA certification pathways',
      'Career planning',
      'Q&A',
    ],
    agenda: [
      { duration: '5 min', activity: 'Welcome & Introduction to ITVerse and the Speaker' },
      { duration: '5 min', activity: "Today's Journey — Workshop Agenda Overview" },
      { duration: '10 min', activity: 'The IT Landscape — Overview of the 5 Key IT Domains' },
      { duration: '10 min', activity: 'Which Path Fits You? — Self-Assessment Activity' },
      { duration: '25 min', activity: 'Deep Dive: Networking, Cybersecurity, Software Development, AI & Cloud Computing' },
      { duration: '10 min', activity: 'Why Certifications Matter' },
      { duration: '15 min', activity: 'Popular IT Certifications & the CompTIA / IT Career Certification Roadmap' },
      { duration: '15 min', activity: 'CCNA Certification Spotlight — Overview & Exam Preparation Tips' },
      { duration: '5 min', activity: 'Workshop Summary & Next Steps' },
      { duration: '10 min', activity: 'Q&A and Open Discussion' },
      { duration: '5 min', activity: 'Closing & Thank You' },
    ],
    deliverables: [
      'An IT career and certification roadmap reference (covering Networking, Cybersecurity, Software Development, AI, and Cloud Computing)',
      'A curated list of recommended certifications and learning resources per IT domain',
      "Access to ITVerse's portfolio/resource website and social channels for continued learning",
      "An invitation to the workshop's WhatsApp group for continued support, Q&A, and networking",
    ],
    relatedVerseId: undefined,
    registrationUrl:
      'https://docs.google.com/forms/d/e/1FAIpQLSe1kLO0kVFqhAHRU5855xGbnWUDuu9mlh_9b5FPgOGu1NWQjQ/viewform?usp=publish-editor',
    ctaLabel: 'Register for the workshop',
  },
]

export const getNewsBySlug = (slug: string) => news.find((n) => n.slug === slug)
