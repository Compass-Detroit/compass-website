import { BHM_2026, BHM_PHOTOS } from '@/data/2026/bhmGallery'
import PhotoGallery from '@/components/events/PhotoGallery'

/** Photo recap of the 2026 BHM summit for the previous events page. */
export default function BhmSummitRecap() {
  return (
    <section
      id="bhm-recap"
      aria-labelledby="bhm-recap-title"
      className="accent-contrast relative scroll-mt-24 overflow-hidden border-b border-emerald-500/20 bg-gradient-to-b from-surface via-emerald-500/[0.04] to-surface py-20"
    >
      <div className="pointer-events-none absolute -left-32 top-10 size-[28rem] rounded-full bg-emerald-500/[0.07] blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-10 size-96 rounded-full bg-amber-500/[0.07] blur-3xl" />

      <div className="relative mx-auto max-w-[1200px] px-6">
        <header className="mb-12">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-amber-300">
            Recap · {BHM_2026.dateLabel}
          </span>
          <h2
            id="bhm-recap-title"
            className="text-3xl font-black tracking-tight text-theme-primary md:text-5xl"
          >
            Detroit Black History Month{' '}
            <span className="bg-gradient-to-r from-amber-600 to-orange-600 dark:from-amber-300 dark:to-orange-500 bg-clip-text text-transparent">
              Innovation Summit
            </span>
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400">
            Our 4th annual summit at {BHM_2026.venue}: main-stage talks, a
            panel, breakout sessions and career mentorship.
          </p>
        </header>

        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400">
            Moments
          </h3>
          <a
            href={BHM_2026.albumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-amber-300 hover:underline"
          >
            Full album
            <span className="sr-only"> (opens Google Photos in a new tab)</span>
          </a>
        </div>
        <PhotoGallery
          photos={BHM_PHOTOS}
          label="Detroit BHM Innovation Summit 2026 photos"
        />
      </div>
    </section>
  )
}
