import { Link } from 'react-router-dom'
import { FaCamera } from 'react-icons/fa6'
import { DEVFEST_2026 } from '@/data/2026/devfest'
import { DEVFEST_PROGRAM_STATS } from '@/data/2026/devfestProgram'
import {
  DEVFEST_CONFERENCE_PHOTOS,
  DEVFEST_HACKATHON_PHOTOS,
  DEVFEST_ARCHIVE_PATH,
  DEVFEST_PHOTOGRAPHER,
} from '@/data/2026/devfestGallery'
import { BHM_2026, BHM_SPOTLIGHT_PHOTOS } from '@/data/2026/bhmGallery'
import {
  BHM_2027,
  COMPASS_SIGNUP_URL,
  bhm2027CalendarUrl,
} from '@/data/2027/bhmSummit'

const RECAP_PATH = DEVFEST_ARCHIVE_PATH

// Lead keynote shot, then one from each day for the strip
const [leadPhoto] = DEVFEST_CONFERENCE_PHOTOS
const stripPhotos = [
  DEVFEST_HACKATHON_PHOTOS[0],
  DEVFEST_HACKATHON_PHOTOS[1],
  DEVFEST_CONFERENCE_PHOTOS[2],
]

const [bhmLeadPhoto, ...bhmStripPhotos] = BHM_SPOTLIGHT_PHOTOS

const NewTab = () => <span className="sr-only"> (opens in a new tab)</span>

export default function EventSpotlightSection() {
  return (
    <section className="dark-surface relative overflow-hidden border-b border-white/10 bg-gradient-to-b from-black via-surface-card/40 to-black py-20">
      {/* Subtle Background Glows */}
      <div className="pointer-events-none absolute -left-20 top-1/4 size-96 rounded-full bg-blue-600/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-1/4 size-96 rounded-full bg-amber-500/[0.07] blur-3xl" />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <div className="mb-14 text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 backdrop-blur-md">
            <span className="size-2 rounded-full bg-primary motion-safe:animate-ping" />
            <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
              Featured Events Spotlight
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            Flagship{' '}
            <span className="bg-gradient-to-r from-primary via-amber-300 to-sky-400 bg-clip-text text-transparent">
              Gatherings
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-gray-400 md:text-lg">
            Just wrapped: Michigan DevFest 2026. Up next: the Detroit Black
            History Month Innovation Summit on {BHM_2027.shortDateLabel}.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-2">
          {/* Michigan DevFest 2026 — just wrapped */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#CD7F32]/50 bg-gradient-to-br from-blue-950 via-blue-900 to-black shadow-2xl transition-[border-color,box-shadow] duration-300 hover:border-[#FFD700]/60 hover:shadow-[#FFD700]/10">
            <div>
              <Link
                to={RECAP_PATH}
                className="relative block aspect-[16/9] overflow-hidden"
              >
                <img
                  src={leadPhoto.src}
                  alt=""
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-blue-950 via-blue-950/20 to-transparent" />
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <FaCamera aria-hidden="true" /> {DEVFEST_PHOTOGRAPHER.name}
                  <span className="sr-only">
                    : Michigan DevFest 2026 photo recap
                  </span>
                </span>
              </Link>

              <div className="px-8 pt-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-blue-400/30 bg-blue-500/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-blue-300">
                    Nov 13–14 · Greektown
                  </span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 text-[11px] font-bold text-emerald-300">
                    Just Wrapped — Thank you, Detroit!
                  </span>
                </div>

                <h3 className="mb-3 text-3xl font-black tracking-tight text-white transition-colors group-hover:text-blue-200">
                  Michigan DevFest 2026
                </h3>

                <p className="mb-6 text-sm leading-relaxed text-gray-300">
                  Our {DEVFEST_2026.edition} flagship developer conference with{' '}
                  <strong>GDG Detroit</strong>: an AI Hackathon on day one, then{' '}
                  {DEVFEST_PROGRAM_STATS.talks} talks across{' '}
                  {DEVFEST_PROGRAM_STATS.tracks} tracks on day two.
                </p>

                <ul className="mb-6 grid grid-cols-3 gap-2" aria-hidden="true">
                  {stripPhotos.map((p) => (
                    <li
                      key={p.id}
                      className="aspect-[4/3] overflow-hidden rounded-lg"
                    >
                      <img
                        src={p.thumb}
                        alt=""
                        width="800"
                        height="600"
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                      />
                    </li>
                  ))}
                </ul>

                <div className="mb-6 grid grid-cols-3 gap-3 border-t border-surface pt-4 text-center">
                  {[
                    [DEVFEST_2026.attendees, 'Attendees'],
                    [DEVFEST_PROGRAM_STATS.speakers, 'Speakers'],
                    [DEVFEST_PROGRAM_STATS.tracks, 'Tracks'],
                  ].map(([value, label], i) => (
                    <div
                      key={label}
                      className={i === 1 ? 'border-x border-surface' : ''}
                    >
                      <div className="text-xl font-black text-[#FFD700]">
                        {value}
                      </div>
                      <div className="text-[10px] font-bold uppercase text-gray-500">
                        {label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 border-t border-surface px-8 py-6 sm:flex-row">
              <Link
                to={RECAP_PATH}
                className="w-full flex-1 rounded-xl bg-gradient-to-r from-[#1a73e8] to-[#CD7F32] px-6 py-3 text-center text-sm font-bold text-white shadow-lg transition-transform hover:scale-[1.02] sm:w-auto"
              >
                Relive DevFest →
              </Link>
              <a
                href={DEVFEST_PHOTOGRAPHER.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-blue-400/40 bg-blue-500/10 px-4 py-3 text-sm font-bold text-blue-300 transition-colors hover:bg-blue-500/20 sm:w-auto"
              >
                <FaCamera aria-hidden="true" /> All photos
                <NewTab />
              </a>
            </div>
          </article>

          {/* BHM Innovation Summit 2027 — up next */}
          <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-950/60 via-stone-950 to-black shadow-2xl transition-[border-color,box-shadow] duration-300 hover:border-amber-400/60 hover:shadow-amber-500/10">
            <div>
              <a
                href={BHM_2026.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-[16/9] overflow-hidden"
              >
                <img
                  src={bhmLeadPhoto.src}
                  alt={bhmLeadPhoto.alt}
                  width="1280"
                  height="720"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent" />
                <span className="absolute bottom-3 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/60 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                  <FaCamera aria-hidden="true" /> 2026 summit at{' '}
                  {BHM_2026.venue}
                  <span className="sr-only">: all photos</span>
                  <NewTab />
                </span>
              </a>

              <div className="px-8 pt-6">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full border border-amber-400/30 bg-amber-500/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                    {BHM_2027.shortDateLabel} · Greektown
                  </span>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/20 px-3 py-1 text-[11px] font-bold text-emerald-300 motion-safe:animate-pulse">
                    Up Next — RSVP Open
                  </span>
                </div>

                <h3 className="mb-3 text-3xl font-black tracking-tight text-white transition-colors group-hover:text-amber-200">
                  {BHM_2027.name}
                </h3>

                <p className="mb-2 text-sm font-semibold text-amber-200">
                  {BHM_2027.dateLabel} · {BHM_2027.timeLabel}
                </p>
                <p className="mb-2 text-sm leading-relaxed text-gray-300">
                  {BHM_2027.host} at the {BHM_2027.venue}.{' '}
                  {BHM_2027.description}
                </p>
                <p className="mb-6 text-sm text-amber-100/80">
                  {BHM_2027.tbaNote} Details at{' '}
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

                <ul className="mb-6 grid grid-cols-2 gap-2">
                  {bhmStripPhotos.map((p) => (
                    <li
                      key={p.id}
                      className="aspect-[16/9] overflow-hidden rounded-lg"
                    >
                      <img
                        src={p.thumb}
                        alt={p.alt}
                        width="800"
                        height="450"
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover"
                      />
                    </li>
                  ))}
                </ul>

                <div className="mb-6 rounded-xl border border-surface bg-black/60 p-4">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-gray-400">
                    With
                  </div>
                  <ul className="flex flex-wrap gap-2 text-xs font-medium text-gray-300">
                    {BHM_2027.partners.map((partner) => (
                      <li
                        key={partner}
                        className="rounded-md bg-white/10 px-2.5 py-1"
                      >
                        {partner}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call for speakers + Compass sign-up */}
                <div className="mb-6 grid gap-3 sm:grid-cols-2">
                  <a
                    href={BHM_2027.callForSpeakersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-4 transition-colors hover:border-amber-400/60 hover:bg-amber-500/15"
                  >
                    <span className="block text-xs font-bold uppercase tracking-wider text-amber-300">
                      Call for Speakers
                    </span>
                    <span className="mt-1 block text-sm font-bold text-white">
                      Submit your session →
                    </span>
                    <span className="mt-1 block text-xs text-gray-400">
                      Talks, workshops and panels for the summit.
                    </span>
                    <NewTab />
                  </a>
                  <a
                    href={COMPASS_SIGNUP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/15"
                  >
                    <span className="block text-xs font-bold uppercase tracking-wider text-emerald-300">
                      Join Compass
                    </span>
                    <span className="mt-1 block text-sm font-bold text-white">
                      Sign up for 2027 →
                    </span>
                    <span className="mt-1 block text-xs text-gray-400">
                      Hear first about events, volunteering and programs.
                    </span>
                    <NewTab />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center gap-3 border-t border-surface px-8 py-6 sm:flex-row">
              <a
                href={BHM_2027.rsvpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex-1 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 px-6 py-3 text-center text-sm font-bold text-black shadow-lg transition-transform hover:scale-[1.02] sm:w-auto"
              >
                RSVP for the Summit →
                <NewTab />
              </a>
              <a
                href={BHM_2027.siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-sm font-bold text-amber-300 transition-colors hover:bg-amber-500/20 sm:w-auto"
              >
                Website
                <NewTab />
              </a>
              <a
                href={bhm2027CalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-3 text-sm font-bold text-amber-300 transition-colors hover:bg-amber-500/20 sm:w-auto"
              >
                Add to calendar
                <NewTab />
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
