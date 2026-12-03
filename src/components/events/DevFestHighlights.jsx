import { Link } from 'react-router-dom'
import { FaCamera, FaLinkedin } from 'react-icons/fa6'
import PhotoGallery from '@/components/events/PhotoGallery'
import {
  DEVFEST_ARCHIVE_PATH,
  DEVFEST_CONFERENCE_PHOTOS,
  DEVFEST_HACKATHON_PHOTOS,
  DEVFEST_PHOTO_COUNT,
  DEVFEST_PHOTOGRAPHER,
} from '@/data/2026/devfestGallery'

// One reel across both days: hackers first, then talks and community.
// The BHM hero above uses conference photos 0, 2 and 6, so skip those here
const HIGHLIGHTS = [
  DEVFEST_HACKATHON_PHOTOS[0],
  DEVFEST_HACKATHON_PHOTOS[1],
  DEVFEST_CONFERENCE_PHOTOS[3],
  DEVFEST_HACKATHON_PHOTOS[4],
  DEVFEST_CONFERENCE_PHOTOS[4],
  DEVFEST_CONFERENCE_PHOTOS[1],
  DEVFEST_CONFERENCE_PHOTOS[5],
  DEVFEST_CONFERENCE_PHOTOS[7],
]

/** Homepage reel of Michigan DevFest 2026 photos, linking to the archive. */
export default function DevFestHighlights() {
  const { name, studio, linkedinUrl } = DEVFEST_PHOTOGRAPHER

  return (
    <section
      aria-labelledby="devfest-highlights-title"
      className="accent-contrast border-b border-surface bg-surface py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <header className="mb-10 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="mb-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              Just wrapped · Nov 13–14, 2026
            </p>
            <h2
              id="devfest-highlights-title"
              className="text-3xl font-bold tracking-tight text-theme-primary md:text-4xl"
            >
              Michigan DevFest 2026, in photos
            </h2>
            <p className="mt-3 max-w-2xl text-gray-500">
              An AI Hackathon, a packed keynote, talks across five tracks and a
              full expo floor at Greektown. Photos by{' '}
              <strong className="text-theme-primary">
                {name} · {studio}
              </strong>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to={DEVFEST_ARCHIVE_PATH}
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-black transition-transform hover:scale-[1.02]"
            >
              <FaCamera aria-hidden="true" /> See all {DEVFEST_PHOTO_COUNT}{' '}
              photos
            </Link>
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-surface px-5 py-2.5 text-sm font-bold text-theme-primary transition-colors hover:border-primary/50"
            >
              <FaLinkedin aria-hidden="true" /> {name}
              <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
            </a>
          </div>
        </header>

        <PhotoGallery
          photos={HIGHLIGHTS}
          label="Michigan DevFest 2026 photo highlights"
        />
      </div>
    </section>
  )
}
