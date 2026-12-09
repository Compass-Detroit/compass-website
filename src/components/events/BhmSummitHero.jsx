import { Link } from 'react-router-dom'
import { FaCamera } from 'react-icons/fa6'
import ArrowRightIcon from '@/components/ui/ArrowRightIcon'
import {
  BHM_2027,
  COMPASS_SIGNUP_URL,
  bhm2027CalendarUrl,
} from '@/data/2027/bhmSummit'
import {
  DEVFEST_ARCHIVE_PATH,
  DEVFEST_CONFERENCE_PHOTOS,
  DEVFEST_PHOTOGRAPHER,
} from '@/data/2026/devfestGallery'

const DAY_MS = 86_400_000

// Calendar days left, counted on the page's load; a stale count by a few
// hours is fine for "N days to go"
const daysLeft = () =>
  Math.ceil((new Date(BHM_2027.startsAt).getTime() - Date.now()) / DAY_MS)

// Same hotel as DevFest: show the rooms people will walk back into
const VENUE_PHOTOS = [
  DEVFEST_CONFERENCE_PHOTOS[0],
  DEVFEST_CONFERENCE_PHOTOS[2],
  DEVFEST_CONFERENCE_PHOTOS[6],
]

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

export default function BhmSummitHero() {
  const days = daysLeft()

  return (
    <section
      aria-labelledby="bhm-hero-title"
      className="dark-surface relative overflow-hidden bg-gradient-to-br from-stone-950 via-black to-amber-950/50"
    >
      {/* Pan-African stripe */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1.5">
        <span className="flex-1 bg-red-600" />
        <span className="flex-1 bg-amber-400" />
        <span className="flex-1 bg-emerald-600" />
      </div>
      <div className="pointer-events-none absolute -left-40 top-10 size-[32rem] rounded-full bg-amber-500/[0.10] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 size-[28rem] rounded-full bg-emerald-500/[0.08] blur-3xl" />

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-12 px-6 pb-16 pt-24 md:pt-28 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            <span
              aria-hidden="true"
              className="size-2 rounded-full bg-emerald-400 motion-safe:animate-pulse"
            />
            Up next · {BHM_2027.shortDateLabel}
            {days > 0 && (
              <span className="text-amber-100/80">· {days} days to go</span>
            )}
          </p>

          <p className="mb-3 text-sm font-bold uppercase tracking-[0.12em] text-gray-400">
            {BHM_2027.host} present
          </p>
          <h1
            id="bhm-hero-title"
            className="text-4xl font-black leading-[1.05] tracking-tight text-white md:text-6xl"
          >
            <span className="block text-2xl text-gray-300 md:text-3xl">
              Detroit
            </span>
            Black History Month{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Innovation Summit ’27
            </span>
          </h1>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-bold text-white md:text-lg">
            <time dateTime={BHM_2027.date}>{BHM_2027.dateLabel}</time>
            <span
              aria-hidden="true"
              className="size-1.5 rounded-full bg-amber-400"
            />
            {BHM_2027.timeLabel}
          </p>
          <p className="mt-1 text-sm text-gray-400">
            {BHM_2027.venue}, {BHM_2027.address}
          </p>

          <p className="mt-6 max-w-xl leading-relaxed text-gray-300">
            {BHM_2027.description}
          </p>
          <p className="mt-3 max-w-xl text-sm text-amber-100/80">
            {BHM_2027.tbaNote} Follow along at{' '}
            <a
              href={BHM_2027.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-amber-300 underline underline-offset-4 hover:text-amber-200"
            >
              {BHM_2027.siteLabel}
              <NewTab />
            </a>
            .
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={BHM_2027.rsvpUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3.5 text-sm font-bold text-black shadow-lg shadow-amber-500/20 transition-transform hover:scale-[1.02]"
            >
              Get tickets
              <span className="inline-block transition-transform group-hover:translate-x-0.5">
                <ArrowRightIcon />
              </span>
              <NewTab />
            </a>
            <a
              href={BHM_2027.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border border-amber-400/40 bg-amber-500/10 px-5 py-3.5 text-sm font-bold text-amber-200 transition-colors hover:bg-amber-500/20"
            >
              Summit website
              <NewTab />
            </a>
            <a
              href={BHM_2027.callForSpeakersUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border border-amber-400/40 bg-amber-500/10 px-5 py-3.5 text-sm font-bold text-amber-200 transition-colors hover:bg-amber-500/20"
            >
              Submit a talk
              <NewTab />
            </a>
            <a
              href={COMPASS_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-bold text-emerald-200 transition-colors hover:bg-emerald-500/20"
            >
              Join Compass
              <NewTab />
            </a>
            <a
              href={bhm2027CalendarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-xl px-4 py-3.5 text-sm font-bold text-gray-300 underline-offset-4 hover:text-white hover:underline"
            >
              Add to calendar
              <NewTab />
            </a>
          </div>

          <div className="mt-10">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gray-500">
              With
            </p>
            <ul className="flex flex-wrap gap-2">
              {BHM_2027.partners.map((partner) => (
                <li
                  key={partner}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-semibold text-gray-300"
                >
                  {partner}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <figure>
          <ul className="grid grid-cols-2 gap-3" aria-hidden="true">
            {VENUE_PHOTOS.map((p, i) => (
              <li
                key={p.id}
                className={`overflow-hidden rounded-2xl border border-white/10 ${
                  i === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                } `}
              >
                <img
                  src={i === 0 ? p.src : p.thumb}
                  alt=""
                  width={i === 0 ? 1280 : 800}
                  height={i === 0 ? 720 : 600}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="size-full object-cover"
                />
              </li>
            ))}
          </ul>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-400">
            <span>
              Back at Greektown, where Michigan DevFest 2026 filled the
              ballroom.
            </span>
            <Link
              to={DEVFEST_ARCHIVE_PATH}
              className="inline-flex items-center gap-1.5 font-semibold text-amber-300 hover:underline"
            >
              <FaCamera aria-hidden="true" /> {DEVFEST_PHOTOGRAPHER.name}
              <span className="sr-only">: Michigan DevFest 2026 photos</span>
            </Link>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
