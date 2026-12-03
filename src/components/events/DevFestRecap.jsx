import { useState } from 'react'
import PropTypes from 'prop-types'
import { FaCamera, FaLinkedin } from 'react-icons/fa6'
import { DEVFEST_2026 } from '@/data/2026/devfest'
import { DEVFEST_PROGRAM_STATS } from '@/data/2026/devfestProgram'
import {
  DEVFEST_PHOTO_COUNT,
  DEVFEST_PHOTO_SECTIONS,
  DEVFEST_PHOTOGRAPHER,
} from '@/data/2026/devfestGallery'
import PhotoGallery from '@/components/events/PhotoGallery'

// Big sections open on a first screenful; the rest is one click away
const PREVIEW_COUNT = 12

function PhotoSection({ section, dayTitle }) {
  const [expanded, setExpanded] = useState(false)
  const { photos } = section
  const hidden = photos.length - PREVIEW_COUNT
  const shown =
    expanded || hidden <= 0 ? photos : photos.slice(0, PREVIEW_COUNT)

  return (
    <div className="mb-10">
      <h4 className="mb-4 flex items-baseline gap-2 text-lg font-bold text-theme-primary">
        {section.title}
        <span className="text-sm font-semibold text-gray-400">
          {photos.length} photos
        </span>
      </h4>
      <PhotoGallery
        photos={shown}
        label={`Michigan DevFest 2026 ${dayTitle}: ${section.title} photos`}
      />
      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="mt-4 rounded-full border border-surface px-5 py-2 text-sm font-bold text-theme-primary transition-colors hover:border-sky-400/50"
        >
          {expanded ? 'Show fewer' : `Show all ${photos.length} photos`}
        </button>
      )}
    </div>
  )
}

PhotoSection.propTypes = {
  section: PropTypes.shape({
    title: PropTypes.string.isRequired,
    photos: PropTypes.arrayOf(PropTypes.object).isRequired,
  }).isRequired,
  dayTitle: PropTypes.string.isRequired,
}

const STATS = [
  { value: DEVFEST_2026.attendees, label: 'Attendees' },
  { value: DEVFEST_PROGRAM_STATS.speakers, label: 'Speakers' },
  { value: DEVFEST_PROGRAM_STATS.tracks, label: 'Tracks' },
  { value: DEVFEST_PHOTO_COUNT, label: 'Photos' },
]

const externalLink =
  'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-bold transition-colors'

export default function DevFestRecap() {
  const { name, studio, siteUrl, linkedinUrl, albumUrl } = DEVFEST_PHOTOGRAPHER

  return (
    <section
      id="devfest-recap"
      aria-labelledby="devfest-recap-title"
      className="accent-contrast relative scroll-mt-24 overflow-hidden border-y border-sky-500/20 bg-gradient-to-b from-surface via-sky-500/[0.04] to-surface py-20"
    >
      <div className="pointer-events-none absolute -left-32 top-10 size-[28rem] rounded-full bg-sky-500/[0.08] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full bg-emerald-500/[0.06] blur-3xl" />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <header className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-sky-300">
              Recap · {DEVFEST_2026.dateLabel}
            </span>
            <h2
              id="devfest-recap-title"
              className="text-3xl font-black tracking-tight text-theme-primary md:text-5xl"
            >
              Michigan{' '}
              <span className="text-sky-700 dark:bg-gradient-to-r dark:from-sky-400 dark:via-emerald-400 dark:to-amber-300 dark:bg-clip-text dark:text-transparent">
                DevFest 2026
              </span>
            </h2>
            <p className="mt-4 max-w-2xl text-gray-400">
              Our {DEVFEST_2026.edition} developer conference at the{' '}
              {DEVFEST_2026.venue}: an AI Hackathon on day one, then a full
              conference on day two. Thank you to everyone who built, spoke,
              volunteered and showed up.
            </p>
          </div>
          <a
            href="#schedule"
            className="inline-flex items-center justify-center rounded-full border border-sky-400/40 bg-sky-500/10 px-6 py-3 text-sm font-bold text-sky-300 transition-colors hover:bg-sky-500/20"
          >
            See the schedule
          </a>
        </header>

        <dl className="mb-16 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {STATS.map(({ value, label }) => (
            <div
              key={label}
              className="flex flex-col rounded-xl border border-surface bg-surface-card p-4 text-center"
            >
              <dt className="text-[11px] font-bold uppercase tracking-wider text-gray-400">
                {label}
              </dt>
              <dd className="text-2xl font-black text-theme-primary">
                {value}
              </dd>
            </div>
          ))}
        </dl>

        {DEVFEST_PHOTO_SECTIONS.map((day) => (
          <div
            key={day.id}
            id={`devfest-${day.id}`}
            className="mb-16 scroll-mt-24"
          >
            <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">
                  {day.day} · {day.date}
                </h3>
                <p className="mt-1 text-2xl font-black text-theme-primary">
                  {day.title}
                </p>
                <p className="mt-1 max-w-xl text-sm text-gray-400">
                  {day.blurb}
                </p>
              </div>
              <a
                href={day.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-sky-300 hover:underline"
              >
                All {day.day} photos
                <span className="sr-only"> (opens SmugMug in a new tab)</span>
              </a>
            </div>
            {day.sections.map((section) => (
              <PhotoSection
                key={section.id}
                section={section}
                dayTitle={day.title}
              />
            ))}
          </div>
        ))}

        <aside
          aria-labelledby="devfest-photographer"
          className="flex flex-col gap-6 rounded-2xl border border-surface bg-surface-card p-6 md:flex-row md:items-center md:justify-between md:p-8"
        >
          <div className="flex items-start gap-4">
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sky-500/15 text-sky-300"
            >
              <FaCamera className="size-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-gray-400">
                Photography by
              </p>
              <p
                id="devfest-photographer"
                className="text-xl font-black text-theme-primary"
              >
                {name}{' '}
                <span className="font-semibold text-gray-400">· {studio}</span>
              </p>
              <p className="mt-1 max-w-xl text-sm text-gray-400">
                Jawahar captured both days of DevFest. Browse the full albums,
                and reach out to him for your next event.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${externalLink} border-sky-400/40 bg-sky-500/10 text-sky-300 hover:bg-sky-500/20`}
            >
              <FaCamera aria-hidden="true" /> Photo site
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${externalLink} border-surface text-theme-primary hover:border-sky-400/40`}
            >
              <FaLinkedin aria-hidden="true" /> LinkedIn
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a
              href={albumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${externalLink} border-surface text-theme-primary hover:border-sky-400/40`}
            >
              Full album
              <span className="sr-only"> (opens SmugMug in a new tab)</span>
            </a>
          </div>
        </aside>
      </div>
    </section>
  )
}
