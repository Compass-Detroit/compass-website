import SiteLayout from '@/layouts/SiteLayout'
import { Link } from 'react-router-dom'
import MapPinIcon from '@/components/ui/MapPinIcon'
import CheckIcon from '@/components/ui/CheckIcon'
import EventWebsitesGallery from '@/components/events/EventWebsitesGallery'
import EventSpotlightSection from '@/components/events/EventSpotlightSection'
import { communityPhotos } from '@/data/galleryPhotos'
import MiniCarousel from '@/components/ui/MiniCarousel'
import CommunityCalendar from '@/components/events/CommunityCalendar'
import { DEVFEST_2026 } from '@/data/2026/devfest'
import { DEVFEST_PROGRAM_STATS } from '@/data/2026/devfestProgram'
import { EVENT_TOTALS, getLatestStats } from '@/data/previousEventsData'
import { BHM_2027 } from '@/data/2027/bhmSummit'
import { EVENTS_2027, saveTheDateUrl } from '@/data/2027/events'

const typeColors = {
  'Innovation Summit': 'bg-primary/10 text-primary border-primary/20',
  'Pride Summit': 'bg-primary/10 text-primary border-primary/20',
  Hackathon: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'Industry Event': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Community Mixer': 'bg-violet-500/10 text-violet-400 border-violet-500/20',
}

const journeyStages = [
  {
    id: 'engage',
    label: 'Engage',
    color: 'text-primary',
    bg: 'bg-primary/10',
    desc: 'Discover, attend, belong',
  },
  {
    id: 'build',
    label: 'Build',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    desc: 'Skills, portfolio, confidence',
  },
  {
    id: 'connect',
    label: 'Connect',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    desc: 'Employers meet talent',
  },
  {
    id: 'hire',
    label: 'Hire',
    color: 'text-violet-400',
    bg: 'bg-violet-500/10',
    desc: 'Co-ops, roles & careers',
  },
]

function isUpcoming(dateStr, endDate) {
  // An exact end date wins over the month-level label
  if (endDate) return new Date(`${endDate}T23:59:59`) >= new Date()
  // Handle year-only format like "2026"
  if (/^\d{4}$/.test(dateStr)) return true
  const parsed = new Date(`1 ${dateStr}`)
  if (isNaN(parsed)) return true
  const now = new Date()
  parsed.setMonth(parsed.getMonth() + 1, 0)
  return parsed >= now
}

const allEvents = [
  {
    name: 'Detroit Black History Month Innovation Summit',
    date: 'February 2026',
    month: 'FEB',
    location: 'Detroit, MI',
    type: 'Innovation Summit',
    stages: ['engage', 'connect'],
    desc: 'Celebrating Black excellence in technology with keynotes, panels, and networking focused on career advancement and innovation.',
  },
  {
    name: "Detroit International Women's Day Innovation Summit",
    date: 'March 2026',
    month: 'MAR',
    location: 'Detroit, MI',
    type: 'Innovation Summit',
    stages: ['engage', 'connect'],
    desc: 'Honoring women leading in technology with sessions on leadership, career growth, and breaking barriers in the industry.',
  },
  {
    name: 'Hack Michigan',
    date: 'May 2026',
    endDate: '2026-05-17',
    month: 'MAY',
    location: 'TechTown Detroit, 440 Burroughs St',
    type: 'Hackathon',
    stages: ['build', 'connect'],
    desc: 'Our first Hack Michigan: 48 hours building AI proofs of concept for Michigan industries, powered by IBM & Google. The winning teams demoed on the Main Stage at Michigan Tech Week.',
    url: 'https://www.hackmichigan.com/projects/',
  },
  {
    name: 'Detroit Pride Innovation Summit',
    date: 'June 2026',
    month: 'JUN',
    location: 'IBM Detroit, 500 Woodward Ave',
    type: 'Pride Summit',
    stages: ['engage', 'connect'],
    desc: "Celebrating LGBTQ+ leaders, technologists, and allies in Michigan's tech ecosystem — breaking the pattern with inclusive innovation. Featuring talks by Greg Miller and Shugmi Shumunov.",
    url: 'https://www.detroitpridesummit.com/',
    speakers: ['Greg Miller', 'Shugmi Shumunov'],
  },
  {
    name: 'Detroit Latin Heritage Month Innovation Summit',
    date: 'September 2026',
    endDate: '2026-09-19',
    month: 'SEP',
    location: 'WSU Anderson Engineering Building, Detroit',
    type: 'Innovation Summit',
    stages: ['engage', 'connect'],
    desc: 'Talks on AI, accessibility and Hispanic leadership in tech, a SHPE Detroit lunch talk, an industry panel, Engineering Lotería and a fiesta — with SHPE Detroit, Techqueria Detroit and Wayne State College of Engineering.',
    url: 'https://hhmsummit.com',
    speakers: [
      'Andre Arbelaez',
      'Greg Miller',
      'Shugmi Shumunov',
      'Umelo Onyejiaka',
    ],
  },
  {
    name: 'Michigan DevFest 2026',
    date: 'November 13–14, 2026',
    endDate: '2026-11-14',
    month: 'NOV',
    location:
      'Hollywood Casino at Greektown, 1200 Saint Antoine St, Detroit, MI',
    type: 'Industry Event',
    stages: ['engage', 'build', 'connect'],
    url: 'https://www.midevfest.com/',
    desc: `Michigan's 12th annual flagship developer conference — ${DEVFEST_2026.attendees} attendees, ${DEVFEST_PROGRAM_STATS.speakers} speakers and ${DEVFEST_PROGRAM_STATS.tracks} tracks. AI Hackathon Nov 13, Conference Nov 14. Co-produced with GDG Detroit.`,
    hasQr: true,
  },
  // 2027 lineup: undated events carry a status badge instead of a date
  ...EVENTS_2027.map((ev) => ({
    name: ev.name,
    date: ev.dateLabel,
    endDate: ev.end,
    month: ev.month,
    location: ev.location,
    type: ev.type,
    stages: ev.stages,
    statusBadge: ev.status,
    url: ev.siteUrl ?? ev.url,
    rsvpUrl: ev.siteUrl ? ev.url : undefined,
    calendarUrl: saveTheDateUrl(ev),
    desc: ev.desc,
  })),
]

const pastEvents = allEvents.filter((ev) => !isUpcoming(ev.date, ev.endDate))
const events = allEvents.filter((ev) => isUpcoming(ev.date, ev.endDate))

const programs = [
  {
    title: 'Innovation Summits',
    desc: 'Quarterly events tied to cultural heritage months, featuring keynotes from industry leaders, technical workshops, career panels, and networking. Each summit connects 200+ Navigators with employers and community partners.',
    highlights: [
      'Keynote speakers from major tech companies',
      'Hands-on workshops and career panels',
      'Direct employer networking opportunities',
      'Cultural celebration and community building',
    ],
  },
  {
    title: 'Hack Michigan',
    desc: "Michigan's community hackathon, bringing together developers, designers, and domain experts to solve real problems. Participants build portfolio-worthy projects while connecting with mentors and potential employers.",
    highlights: [
      'Team-based project development',
      'Industry mentorship',
      'Portfolio building',
      'Prize tracks for social impact',
    ],
  },
  {
    title: 'Michigan DevFest',
    desc: 'A full-day technology conference produced in partnership with Google Developer Groups. Multiple tracks covering cloud, AI/ML, mobile, web, and career development with talks from industry practitioners.',
    highlights: [
      'Multi-track conference format',
      'Google technology ecosystem',
      'Speaker opportunities for Navigators',
      'Career pathways workshops',
    ],
  },
  {
    title: 'Career Pathways',
    desc: 'Ongoing programming that prepares Navigators for their next career move — from resume workshops and mock interviews to portfolio reviews and certification study groups.',
    highlights: [
      'Resume and portfolio reviews',
      'Mock interview preparation',
      'Certification study groups',
      'Professional development workshops',
    ],
  },
]

const legacyColorMap = {
  blue: 'bg-blue-500/10 text-blue-800 dark:text-blue-400 border-blue-500/20',
  orange:
    'bg-orange-500/10 text-orange-800 dark:text-orange-400 border-orange-500/20',
  purple:
    'bg-purple-500/10 text-purple-800 dark:text-purple-400 border-purple-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-800 dark:text-cyan-400 border-cyan-500/20',
  rose: 'bg-rose-500/10 text-rose-800 dark:text-rose-400 border-rose-500/20',
  emerald:
    'bg-emerald-500/10 text-emerald-800 dark:text-emerald-400 border-emerald-500/20',
  amber:
    'bg-amber-500/10 text-amber-800 dark:text-amber-400 border-amber-500/20',
}

const eventLegacy = [
  {
    name: 'Michigan DevFest',
    year: 2026,
    edition: '12th Annual',
    color: 'blue',
    desc: "Michigan's flagship technology conference spanning cloud, AI, mobile, web, and careers.",
    link: DEVFEST_2026.programPath,
    linkLabel: 'Speakers & Schedule',
    stats: getLatestStats('devfest'),
  },
  {
    name: 'Detroit BHM Innovation Summit',
    year: 2026,
    edition: '4th Annual',
    color: 'orange',
    desc: 'Celebrating Black innovation and excellence in technology across Detroit.',
    link: BHM_2027.siteUrl,
    stats: getLatestStats('bhm'),
  },
  {
    name: 'Detroit IWD Innovation Summit',
    year: 2026,
    edition: '4th Annual',
    color: 'purple',
    desc: 'Empowering women in tech through innovation, leadership, and community.',
    link: 'https://iwdsummit.com',
    stats: getLatestStats('iwd'),
  },
  {
    name: 'AI Hackathon',
    year: 2026,
    edition: '2nd Annual',
    color: 'cyan',
    desc: 'Hands-on agentic AI hackathon building real-world solutions.',
    link: 'http://ibm.biz/agentic-ai-hackathon',
    stats: { speakers: '10+', attendees: '100+', tracks: '2' },
  },
  {
    name: 'Detroit Pride Innovation Summit',
    year: 2026,
    edition: '2nd Annual',
    color: 'rose',
    desc: 'Celebrating LGBTQ+ innovation and inclusive technology leadership.',
    link: 'https://www.detroitpridesummit.com',
    stats: getLatestStats('pride'),
  },
  {
    name: 'Detroit LHM Innovation Summit',
    year: 2026,
    edition: '1st Annual',
    color: 'amber',
    desc: 'Celebrating Latin innovators and allies at Wayne State — talks, a panel, SHPE Detroit, Lotería and a fiesta.',
    link: 'https://hhmsummit.com',
    stats: getLatestStats('lhm'),
  },
  {
    name: 'Hack Michigan',
    year: 2026,
    edition: 'Inaugural',
    color: 'emerald',
    desc: 'Our first Hack Michigan, May 15–17 at TechTown Detroit: 48 hours building AI proofs of concept for Michigan industries, powered by IBM & Google. Winners demoed at Michigan Tech Week.',
    link: 'https://www.hackmichigan.com/projects/',
    stats: { speakers: '4', attendees: '48', tracks: '8' },
    statLabels: {
      speakers: 'AI challenges',
      attendees: 'Hours',
      tracks: 'Industry tracks',
    },
  },
]

export default function EventsPage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="hero-orb-1 absolute -right-32 -top-32 size-[350px] rounded-full bg-gradient-to-br from-primary/[0.06] to-transparent blur-3xl" />
        <div className="hero-orb-2 absolute -bottom-20 left-1/3 size-[250px] rounded-full bg-gradient-to-tr from-emerald-500/[0.04] to-transparent blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage:
              'linear-gradient(var(--text-primary) 1px, transparent 1px), linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-[1200px] px-6 pb-16 pt-24">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1">
            <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
              {events.length} Events Planned
            </span>
          </div>
          <h1 className="mb-6 max-w-[700px] text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
            Where talent meets{' '}
            <span className="bg-gradient-to-r from-primary to-primary-400 bg-clip-text text-transparent">
              opportunity.
            </span>
          </h1>
          <p className="max-w-screen-sm text-lg leading-relaxed text-gray-500">
            From Innovation Summits to hackathons to Michigan DevFest — every
            COMPASS event is designed to build confidence, create connections,
            and open career pathways.
          </p>
          <div className="mt-8 flex max-w-full flex-wrap gap-3">
            <a
              href={BHM_2027.rsvpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex max-w-full flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-5 py-4 transition-colors hover:border-amber-500 hover:bg-amber-500/15"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                Up next · {BHM_2027.shortName} · {BHM_2027.shortDateLabel}
              </span>
              <span className="font-bold text-theme-primary">
                RSVP now
                <span
                  aria-hidden="true"
                  className="ml-1 inline-block transition-transform group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={BHM_2027.callForSpeakersUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-2xl border border-surface px-5 py-4 text-sm font-bold text-theme-primary transition-colors hover:border-amber-500/60"
            >
              Call for speakers
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={BHM_2027.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-2xl border border-surface px-5 py-4 text-sm font-bold text-theme-primary transition-colors hover:border-amber-500/60"
            >
              {BHM_2027.siteLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Featured Event Spotlight — DevFest 2026 recap & BHM 2027 up next */}
      <EventSpotlightSection />

      {/* Navigator Journey Flow — how events connect */}
      <section className="border-y border-surface bg-white/[0.01]">
        <div className="mx-auto max-w-[1200px] px-6 py-16">
          <div className="img-zoom mb-10 overflow-hidden rounded-2xl border border-surface">
            <MiniCarousel
              photos={communityPhotos}
              aspectRatio="4/3"
              className="w-full object-cover"
            />
          </div>
          <div className="mb-10 text-center">
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              The Navigator Journey
            </p>
            <h2 className="mb-3 text-2xl font-bold tracking-tight">
              How everything connects
            </h2>
            <p className="mx-auto max-w-lg text-sm text-gray-500">
              Every COMPASS event maps to a stage in the Navigator journey.
              Attend any event and you&apos;re progressing toward career
              outcomes.
            </p>
          </div>
          {/* Horizontal flow */}
          <div className="relative flex items-stretch justify-between gap-2 overflow-x-auto pb-2 md:gap-0">
            {journeyStages.map((stage, i) => (
              <div
                key={stage.id}
                className="flex min-w-[140px] flex-1 items-center"
              >
                <div
                  className={`flex w-full flex-col items-center rounded-xl border border-surface ${stage.bg} p-4 text-center`}
                >
                  <span
                    className={`mb-1 text-lg font-extrabold ${stage.color}`}
                  >
                    {stage.label}
                  </span>
                  <span className="text-[11px] text-theme-muted">
                    {stage.desc}
                  </span>
                </div>
                {i < journeyStages.length - 1 && (
                  <svg
                    width="28"
                    height="20"
                    viewBox="0 0 28 20"
                    className="shrink-0 text-gray-600"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 10h20M18 4l6 6-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming Events — timeline with journey tags */}
      <section id="upcoming-events" className="scroll-mt-20">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-10">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              Event Calendar
            </p>
            <h2 className="text-3xl font-bold tracking-tight">
              Upcoming Events
            </h2>
          </div>
          <div className="relative flex flex-col gap-4">
            {/* Timeline accent line */}
            <div
              className="absolute inset-y-0 left-[27px] hidden w-px bg-gradient-to-b from-primary/50 via-primary/20 to-transparent md:block"
              aria-hidden="true"
            />
            {events.map((ev) => (
              <div key={ev.name} className="group relative flex gap-5 md:pl-16">
                {/* Timeline dot */}
                <div
                  className="absolute left-[18px] top-6 hidden md:block"
                  aria-hidden="true"
                >
                  <div className="flex size-[20px] items-center justify-center rounded-full border-2 border-primary bg-[#0a0a0a]">
                    <div className="size-2 rounded-full bg-primary" />
                  </div>
                </div>
                <div className="w-full rounded-xl border border-surface bg-surface-card p-6 transition-colors hover:border-primary/40">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex gap-5">
                      <div className="flex size-11 shrink-0 flex-col items-center justify-center rounded-lg bg-primary/[0.08]">
                        <span className="text-[10px] font-bold text-primary">
                          {ev.month}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-[15px] font-semibold">
                          {ev.url ? (
                            <a
                              href={ev.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="hover:text-primary hover:underline"
                            >
                              {ev.name}
                              <span className="sr-only">
                                {' '}
                                (opens in a new tab)
                              </span>
                            </a>
                          ) : (
                            ev.name
                          )}
                        </h3>
                        <div className="mt-1.5 flex flex-wrap gap-4">
                          <span className="flex items-center gap-2 text-[13px] text-gray-600">
                            {ev.date}
                            {(ev.statusBadge || !ev.endDate) && (
                              <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-primary">
                                {ev.statusBadge ?? 'Placeholder Date'}
                              </span>
                            )}
                          </span>
                          <span className="flex items-center gap-1 text-[13px] text-gray-500">
                            <MapPinIcon /> {ev.location}
                          </span>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-gray-500">
                          {ev.desc}
                        </p>
                        {(ev.calendarUrl || ev.rsvpUrl) && (
                          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] font-semibold">
                            {ev.calendarUrl && (
                              <a
                                href={ev.calendarUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:text-primary-400 hover:underline"
                              >
                                Save the date
                                <span className="sr-only">
                                  {' '}
                                  for {ev.name} to Google Calendar (opens in a
                                  new tab)
                                </span>
                              </a>
                            )}
                            {ev.rsvpUrl && (
                              <a
                                href={ev.rsvpUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:text-primary-400 hover:underline"
                              >
                                RSVP
                                <span className="sr-only">
                                  {' '}
                                  for {ev.name} (opens in a new tab)
                                </span>
                              </a>
                            )}
                          </div>
                        )}
                        {/* Journey stage tags */}
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {ev.stages.map((stageId) => {
                            const stage = journeyStages.find(
                              (s) => s.id === stageId
                            )
                            return stage ? (
                              <span
                                key={stageId}
                                className={`rounded-full ${stage.bg} px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${stage.color}`}
                              >
                                {stage.label}
                              </span>
                            ) : null
                          })}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`w-fit shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${
                        typeColors[ev.type] || 'bg-primary/10 text-primary'
                      }`}
                    >
                      {ev.type}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Event Legacy */}
      <section className="border-t border-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-10">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              Our Event Legacy
            </p>
            <h2 className="mb-3 text-3xl font-bold tracking-tight">
              Celebrating years of innovation, community, and impact across
              Michigan
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {eventLegacy.map((ev) => (
              <div
                key={ev.name}
                className="group flex flex-col rounded-xl border border-surface bg-surface-card p-6 transition-colors hover:border-primary/30"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                      legacyColorMap[ev.color]
                    }`}
                  >
                    {ev.edition}
                  </span>
                  <span className="text-sm font-semibold text-gray-500">
                    {ev.year}
                  </span>
                </div>
                <h3 className="mb-3 text-xl font-bold">{ev.name}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-gray-400">
                  {ev.desc}
                </p>
                <div className="mb-6 grid grid-cols-3 gap-2 border-y border-surface py-4">
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-theme-primary">
                      {ev.stats.speakers}
                    </span>
                    <span className="text-[10px] uppercase text-gray-500">
                      {ev.statLabels?.speakers ?? 'Speakers'}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-theme-primary">
                      {ev.stats.attendees ?? ev.stats.sessions}
                    </span>
                    <span className="text-[10px] uppercase text-gray-500">
                      {ev.statLabels?.attendees ??
                        (ev.stats.attendees ? 'Attendees' : 'Sessions')}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-lg font-bold text-theme-primary">
                      {ev.stats.tracks}
                    </span>
                    <span className="text-[10px] uppercase text-gray-500">
                      {ev.statLabels?.tracks ??
                        (ev.stats.tracks === 1 ? 'Track' : 'Tracks')}
                    </span>
                  </div>
                </div>
                {ev.link.startsWith('/') ? (
                  <Link
                    to={ev.link}
                    className="inline-flex items-center text-sm font-semibold text-primary transition-colors hover:text-primary-400"
                  >
                    {ev.linkLabel ?? 'Visit Website'} &rarr;
                  </Link>
                ) : (
                  <a
                    href={ev.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-sm font-semibold text-primary transition-colors hover:text-primary-400"
                  >
                    Visit Website &rarr;
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-surface bg-surface-card px-4 py-2 text-sm font-medium text-gray-400 transition-colors hover:border-primary/40 hover:text-theme-primary"
            >
              <span className="flex items-center gap-2">
                <svg
                  className="size-4 text-primary"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                  <circle cx="12" cy="13" r="4" />
                </svg>
                Photos from past events
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Community Calendar */}
      <section className="border-t border-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-10">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              Community Calendar
            </p>
            <h2 className="mb-3 text-3xl font-bold tracking-tight">
              What&apos;s happening this month
            </h2>
            <p className="max-w-lg text-sm text-gray-500">
              Browse upcoming workshops, meetups, and community events.
              Something for every Navigator, every week.
            </p>
          </div>
          <CommunityCalendar />
        </div>
      </section>

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <section className="border-y border-surface">
          <div className="mx-auto max-w-[1200px] px-6 py-16">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-gray-600">
              Past Events
            </p>
            <h2 className="mb-8 text-2xl font-bold tracking-tight text-gray-400">
              Earlier this year
            </h2>
            <div className="flex flex-col gap-3">
              {pastEvents.map((ev) => (
                <div
                  key={ev.name}
                  className="flex flex-col gap-3 rounded-xl border border-surface bg-surface-card p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/[0.04]">
                      <span className="text-[10px] font-bold text-gray-500">
                        {ev.month}
                      </span>
                    </div>
                    <div>
                      <div className="text-[15px] font-semibold text-theme-secondary">
                        {ev.name}
                      </div>
                      <div className="mt-1 flex flex-wrap gap-4">
                        <span className="text-[13px] text-gray-500">
                          {ev.date}
                        </span>
                        <span className="flex items-center gap-1 text-[13px] text-gray-500">
                          <MapPinIcon /> {ev.location}
                        </span>
                      </div>
                      {ev.speakers && ev.speakers.length > 0 && (
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {ev.speakers.map((speaker) => (
                            <span
                              key={speaker}
                              className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-red-500/20 via-yellow-500/20 to-violet-500/20 px-2.5 py-0.5 text-[10px] font-bold text-gray-400"
                            >
                              <svg
                                className="size-3 text-primary"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                              >
                                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                              </svg>
                              {speaker}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {ev.url && (
                      <a
                        href={ev.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[13px] font-semibold text-primary transition-colors hover:underline"
                        aria-label={`Visit ${ev.name} website`}
                      >
                        Website →
                      </a>
                    )}
                    <span className="w-fit whitespace-nowrap rounded-full bg-white/[0.04] px-3 py-1 text-xs font-semibold text-gray-500">
                      Completed
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Programs Detail */}
      <section>
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mx-auto mb-16 max-w-[700px] text-center">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              Our Programs
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Career infrastructure, not just events
            </h2>
            <p className="leading-relaxed text-gray-500">
              Each program serves a specific purpose in the Navigator journey —
              from first engagement through career advancement.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {programs.map((program) => (
              <div
                key={program.title}
                className="group rounded-xl border border-surface bg-surface-card p-8 transition-colors hover:border-primary/30"
              >
                <h3 className="mb-3 text-xl font-bold">{program.title}</h3>
                <p className="mb-5 text-sm leading-[1.7] text-gray-500">
                  {program.desc}
                </p>
                <ul className="flex flex-col gap-2">
                  {program.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm">
                      <CheckIcon className="mt-0.5 shrink-0" />
                      <span className="text-gray-400">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Previous Events CTA */}
      <section className="border-t border-surface bg-surface-card/30">
        <div className="mx-auto max-w-[1200px] px-6 py-20 text-center">
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
            Event History
          </p>
          <h2 className="mb-4 text-3xl font-bold tracking-tight">
            Explore our previous events
          </h2>
          <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-gray-500">
            Discover the speakers, sessions, and moments from past COMPASS
            events.
          </p>
          <div className="mb-10 flex justify-center gap-12">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-extrabold text-theme-primary">
                {EVENT_TOTALS.speakers}+
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Speaker appearances
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-extrabold text-theme-primary">
                {EVENT_TOTALS.sessions}+
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Sessions
              </span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-extrabold text-theme-primary">
                {EVENT_TOTALS.years}
              </span>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Years
              </span>
            </div>
          </div>
          <Link
            to="/events/previous"
            className="inline-flex rounded-lg bg-primary px-8 py-4 text-base font-semibold text-black transition-colors hover:bg-primary-400"
          >
            View Event History
          </Link>
        </div>
      </section>

      {/* Event Websites Gallery */}
      <EventWebsitesGallery />

      {/* CTA */}
      <section className="border-t border-surface">
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-2xl px-6 py-24 text-center">
          <div className="absolute inset-0 bg-gradient-to-b from-primary/[0.03] to-transparent" />
          <div className="relative">
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight">
              Ready to attend?{' '}
              <span className="text-primary">Let&apos;s go.</span>
            </h2>
            <p className="mx-auto mb-10 max-w-[500px] leading-relaxed text-gray-500">
              Join as a Navigator, partner as an employer, or sponsor a program
              — every pathway starts here.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/get-involved"
                className="rounded-lg bg-primary px-8 py-4 text-base font-semibold text-black transition-colors hover:bg-primary-400"
              >
                Get Involved
              </Link>
              <Link
                to="/programs"
                className="rounded-lg border border-surface px-8 py-4 text-base font-semibold text-theme-primary transition-colors hover:border-primary/40"
              >
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
