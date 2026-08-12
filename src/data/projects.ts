import type { PersonalProject } from '../types'

// Abdelrahman's personal/academic projects — distinct from anything ITVerse itself builds.
// Sourced directly from his CV.
export const personalProjects: PersonalProject[] = [
  {
    id: 'meetnote',
    name: 'MeetNote',
    description:
      'Final Year Project — an AI-powered mobile app that converts meeting recordings into structured Minutes of Meeting. Integrates Whisper speech recognition with speaker diarisation, and a local LLM pipeline (Ollama, Llama 3.1:8b) to generate summaries, decisions, and action items with a fully local, privacy-first architecture. Validated with a classical NLP evaluation pipeline (TF-IDF, TextRank, ROUGE, BERTScore) and statistical significance testing.',
    stack: ['Flutter', 'Python', 'FastAPI', 'Whisper', 'Ollama (Llama 3.1:8b)'],
    role: 'Sole developer (Final Year Project)',
  },
  {
    id: 'pulsense',
    name: 'PulseSense',
    description:
      'A wearable neurorehabilitation platform integrating an ESP32 sensor glove. Built the Flutter mobile frontend, integrated real-time flex sensor data into the health monitoring screen, and collaborated with a four-member team on system architecture and Android connectivity debugging.',
    stack: ['Flutter', 'Python', 'FastAPI', 'Ollama', 'ESP32'],
    role: 'Flutter mobile frontend (group project)',
  },
  {
    id: 'genie',
    name: 'Genie',
    description:
      'An AI-powered campus assistant helping students navigate university services, classrooms, lecturers, and academic resources. Architected the complete UI/UX, developed the Flutter-based mobile features, and integrated backend APIs for real-time interaction — presented to the university\u2019s Vice President throughout development.',
    stack: ['Flutter', 'Python', 'AI', 'REST APIs'],
    role: 'Software Developer (APU Research Credit)',
  },
  {
    id: 'e-portfolio',
    name: 'Personal E-Portfolio',
    description: 'A personal portfolio site with a technical, monitoring-console aesthetic, showcasing projects and certifications.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GitHub Pages'],
    role: 'Designer & developer',
    link: 'https://1mana2.github.io',
  },
]
