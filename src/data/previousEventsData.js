import {
  LHM_EVENT,
  LHM_SESSIONS,
  SpeakersData as LHM_SPEAKERS,
} from '@/data/2026/lhmSummit'
import { DEVFEST_2026 } from '@/data/2026/devfest'
import { DEVFEST_PROGRAM_STATS } from '@/data/2026/devfestProgram'
import { DEVFEST_ARCHIVE_PATH } from '@/data/2026/devfestGallery'

export const EVENT_TYPES = {
  devfest: {
    label: 'Michigan DevFest',
    shortLabel: 'DevFest',
    color: 'blue',
    icon: 'mic',
  },
  iwd: {
    label: 'Detroit IWD Innovation Summit',
    shortLabel: 'IWD Summit',
    color: 'purple',
    icon: 'heart',
  },
  bhm: {
    label: 'Detroit BHM Innovation Summit',
    shortLabel: 'BHM Summit',
    color: 'orange',
    icon: 'fist',
  },
  pride: {
    label: 'Detroit Pride Innovation Summit',
    shortLabel: 'Pride Summit',
    color: 'rose',
    icon: 'sparkle',
  },
  lhm: {
    label: 'Detroit LHM Innovation Summit',
    shortLabel: 'LHM Summit',
    color: 'amber',
    icon: 'sun',
  },
  hackathon: {
    label: 'Hack Michigan',
    shortLabel: 'Hack Michigan',
    color: 'emerald',
    icon: 'code',
  },
}

const allEvents = [
  // 2026
  {
    year: 2026,
    type: 'devfest',
    name: 'Michigan DevFest 2026',
    date: 'November 13–14, 2026',
    endDate: '2026-11-14',
    location: `${DEVFEST_2026.venue}, Detroit`,
    speakers: DEVFEST_PROGRAM_STATS.speakers,
    sessions: DEVFEST_PROGRAM_STATS.talks + DEVFEST_PROGRAM_STATS.workshops,
    tracks: DEVFEST_PROGRAM_STATS.tracks,
    attendees: DEVFEST_2026.attendees,
    hasSpeakerData: true,
    recapPath: DEVFEST_ARCHIVE_PATH,
    recapLabel: 'View Photos & Recap',
    description: `Michigan's 12th annual flagship developer conference — ${DEVFEST_2026.attendees} attendees, ${DEVFEST_PROGRAM_STATS.speakers} speakers, an AI Hackathon and ${DEVFEST_PROGRAM_STATS.tracks} conference tracks.`,
    externalUrl: 'https://www.midevfest.com/',
    photoCategory: 'DevFest 2026',
  },
  {
    year: 2026,
    type: 'lhm',
    name: LHM_EVENT.name,
    date: 'September 19, 2026',
    endDate: LHM_EVENT.date,
    location: 'WSU Anderson Engineering Building, Detroit',
    speakers: LHM_SPEAKERS.length,
    sessions: LHM_SESSIONS.length,
    tracks: 1,
    attendees: '20+ orgs',
    recapAnchor: 'lhm-recap',
    description:
      'Our first Detroit Latin Heritage Month Innovation Summit at Wayne State — talks on AI, accessibility and Hispanic leadership in tech, a SHPE Detroit lunch talk, an industry panel, Engineering Lotería, and a fiesta.',
    externalUrl: LHM_EVENT.url,
    photoCategory: 'LHM Summit 2026',
  },
  {
    year: 2026,
    type: 'pride',
    name: 'Detroit Pride Innovation Summit 2026',
    date: 'June 20, 2026',
    endDate: '2026-06-20',
    location: 'IBM Detroit, 500 Woodward Ave',
    speakers: 17,
    // Talks and the panel; opening remarks are not counted
    sessions: 11,
    tracks: 1,
    description:
      'A day for LGBTQ+ innovators and allies at IBM Detroit: talks on AI fluency, local AI models, web accessibility and digital archiving, a hands-on portfolio workshop, and a panel of Detroit founders and creatives.',
    externalUrl: 'https://www.detroitpridesummit.com/',
  },
  {
    year: 2026,
    type: 'hackathon',
    name: 'Hack Michigan 2026',
    date: 'May 15–17, 2026',
    location: 'TechTown Detroit',
    // Not a talks event: show its own facts instead of speakers/sessions
    stats: [
      { value: '4', label: 'AI challenges' },
      { value: '8', label: 'Industry tracks' },
      { value: '48', label: 'Hours' },
    ],
    description:
      'Our first Hack Michigan: teams built AI proofs of concept for Michigan industries, powered by IBM & Google, and the winners demoed at Michigan Tech Week.',
    externalUrl: 'https://www.hackmichigan.com/projects/',
  },
  {
    year: 2026,
    type: 'iwd',
    name: 'Detroit IWD Innovation Summit 2026',
    date: 'March 28, 2026',
    location: 'Little Caesars Global Resource Center, Detroit',
    speakers: 40,
    sessions: 32,
    tracks: 8,
    attendees: '250+',
    hasSpeakerData: true,
    description:
      "Detroit International Women's Day Innovation Summit at Little Caesars Global Resource Center with complimentary professional headshots by Heart of the City Photography.",
    externalUrl: 'https://iwdsummit.com',
    photoCategory: 'IWD Summit 2026',
  },
  {
    year: 2026,
    type: 'bhm',
    name: 'Detroit BHM Innovation Summit 2026',
    date: 'February 28, 2026',
    location: 'DTE Energy, Detroit',
    speakers: 35,
    sessions: 25,
    tracks: 5,
    attendees: '300+',
    hasSpeakerData: true,
    description:
      'Honoring Black History Month with AI upskilling, resume reviews, technical panels, and direct employer networking.',
    photoCategory: 'BHM Summit 2026',
  },

  // 2025
  {
    year: 2025,
    type: 'devfest',
    name: 'Michigan DevFest 2025',
    date: 'November 2025',
    location: 'MotorCity Casino Hotel, Detroit',
    speakers: 46,
    sessions: 40,
    tracks: 6,
    attendees: '800+',
    hasSpeakerData: true,
    description:
      "Michigan's 11th annual flagship developer conference featuring 6 tracks across AI, Cloud, Mobile, Web, Leadership, and Innovation.",
    externalUrl: 'https://midevfest.com',
    photoCategory: 'DevFest 2025',
  },
  {
    year: 2025,
    type: 'iwd',
    name: 'Detroit IWD Innovation Summit 2025',
    date: 'March 2025',
    location: 'Google Detroit',
    speakers: 40,
    sessions: 30,
    tracks: 8,
    attendees: '250+',
    hasSpeakerData: true,
    description:
      "International Women's Day celebration with 8 tracks, 120+ companies, and complimentary headshots by Heart of the City Photography.",
    externalUrl: 'https://bit.ly/det-iwd-25-website',
    photoCategory: 'IWD Summit 2025',
  },
  {
    year: 2025,
    type: 'bhm',
    name: 'Detroit BHM Innovation Summit 2025',
    date: 'February 2025',
    location: 'Detroit, MI',
    speakers: 30,
    sessions: 22,
    tracks: 4,
    attendees: '200+',
    hasSpeakerData: true,
    description:
      'Celebrating Black excellence in technology with keynotes, panels, and networking focused on career advancement and innovation.',
    externalUrl: 'https://bit.ly/bhm-summit-website',
    photoCategory: 'BHM Summit 2025',
  },

  // 2024
  {
    year: 2024,
    type: 'devfest',
    name: 'Michigan DevFest 2024',
    date: 'November 2024',
    location: 'Detroit, MI',
    speakers: 30,
    sessions: 28,
    tracks: 5,
    attendees: '500+',
    hasSpeakerData: true,
    description:
      "Michigan's 10th annual developer conference with technical tracks and career-focused workshops.",
    photoCategory: 'DevFest 2024',
  },
  {
    year: 2024,
    type: 'iwd',
    name: 'Detroit IWD Innovation Summit 2024',
    date: 'March 2024',
    location: 'Google Detroit',
    speakers: 25,
    sessions: 20,
    tracks: 6,
    attendees: '200+',
    hasSpeakerData: true,
    description:
      "The first Detroit International Women's Day Innovation Summit, hosted at Google Detroit — where Grand Circus reported 87 prospective student engagements.",
    photoCategory: 'IWD Summit 2024',
  },
  {
    year: 2024,
    type: 'bhm',
    name: 'Detroit BHM Innovation Summit 2024',
    date: 'February 2024',
    location: 'Detroit, MI',
    speakers: 20,
    sessions: 16,
    tracks: 3,
    attendees: '150+',
    hasSpeakerData: true,
    description: 'Celebrating Black innovation and excellence in technology.',
    photoCategory: 'BHM Summit 2024',
  },

  // 2023
  {
    year: 2023,
    type: 'devfest',
    name: 'Michigan DevFest 2023',
    date: 'November 2023',
    location: 'Little Caesars HQ, Detroit',
    speakers: 21,
    sessions: 20,
    tracks: 4,
    attendees: '300+',
    hasSpeakerData: true,
    description:
      "Michigan's 9th annual developer conference — the year COMPASS started building pathways.",
    photoCategory: 'DevFest 2023',
  },
]

// Entries with a future endDate are scheduled, not yet part of the archive.
const isPast = ({ endDate }) =>
  !endDate || new Date(`${endDate}T23:59:59`) < new Date()

export const previousEvents = allEvents.filter(isPast)

const sum = (key) => previousEvents.reduce((n, e) => n + (e[key] ?? 0), 0)

/**
 * Archive totals, the single source for site-wide event numbers. Speakers are
 * counted once per event, so people who return count again (the speakers
 * directory shows unique people).
 */
export const EVENT_TOTALS = {
  events: previousEvents.length,
  speakers: sum('speakers'),
  sessions: sum('sessions'),
  years: new Set(previousEvents.map((e) => e.year)).size,
}

/** Card stats for the latest edition of an event type (newest listed first). */
export const getLatestStats = (type) => {
  const { speakers, sessions, attendees, tracks } = previousEvents.find(
    (e) => e.type === type
  )
  return { speakers, sessions, attendees, tracks }
}

export const getEventsByYear = (year) =>
  previousEvents.filter((e) => e.year === year)
export const getEventsByType = (type) =>
  previousEvents.filter((e) => e.type === type)
export const getAvailableYears = () =>
  [...new Set(previousEvents.map((e) => e.year))].sort((a, b) => b - a)
export const getAvailableTypes = () => [
  ...new Set(previousEvents.map((e) => e.type)),
]
