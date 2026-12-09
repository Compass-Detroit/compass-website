import SiteLayout from '@/layouts/SiteLayout'
import ArrowRightIcon from '@/components/ui/ArrowRightIcon'
import CheckIcon from '@/components/ui/CheckIcon'
import { careerMentorshipPhotos } from '@/data/galleryPhotos'
import MiniCarousel from '@/components/ui/MiniCarousel'
import { COMPASS_SIGNUP_URL } from '@/data/2027/bhmSummit'
import { partnersData as devfest2026Partners } from '@/data/2026/partners'

// Partner & sponsor logos
import GoogleLogo from '@/assets/images/sponsors/Google_logo.webp'
import IBMLogo from '@/assets/images/sponsors/spo-ibm-logo.webp'
import DTELogo from '@/assets/images/sponsors/spo-dte-logo.webp'
import LittleCaesarsLogo from '@/assets/images/sponsors/Little_Caesars.webp'
import GrandCircusLogo from '@/assets/images/sponsors/Grand_Circus.webp'
import CCSLogo from '@/assets/images/sponsors/CCS_logo.webp'
import AXIOMLogo from '@/assets/images/sponsors/AXIOM.webp'
import AkkodisLogo from '@/assets/images/sponsors/Akkodis.webp'
import SpinDanceLogo from '@/assets/images/sponsors/SpinDance.webp'
import RIISLogo from '@/assets/images/sponsors/RIIS.webp'
import ComposablesLogo from '@/assets/images/sponsors/Composables.webp'

const currentSponsors = [
  { name: 'Google', logo: GoogleLogo },
  { name: 'IBM', logo: IBMLogo },
  { name: 'DTE Energy', logo: DTELogo },
  { name: 'Little Caesars', logo: LittleCaesarsLogo },
  { name: 'Grand Circus', logo: GrandCircusLogo },
  { name: 'CCS', logo: CCSLogo },
  { name: 'AXIOM', logo: AXIOMLogo },
  { name: 'Akkodis', logo: AkkodisLogo },
  { name: 'SpinDance', logo: SpinDanceLogo },
  { name: 'RIIS', logo: RIISLogo },
  { name: 'Composables', logo: ComposablesLogo },
]

// Michigan DevFest 2026 sponsors, community and fuel partners not already
// listed above
const devfestSponsors = [
  ...devfest2026Partners.tierOrder.flatMap((tier) => devfest2026Partners[tier]),
  ...devfest2026Partners.organizations,
  ...devfest2026Partners.fuel,
]
  .filter((p) => !currentSponsors.some((s) => s.name === p.name))
  .map(({ name, logo, logoOnDark }) => ({ name, logo, logoOnDark }))

const sponsors = [...currentSponsors, ...devfestSponsors]

const emptySlots = 3 // "your logo here" slots; fills the last row of 6

const pathways = [
  {
    audience: 'Tech Professionals & Students',
    tag: 'Navigators',
    title: 'Chart your course in tech',
    desc: "Join COMPASS as a Navigator and gain access to career-building events, professional development, mentorship, and a community that's invested in your success.",
    actions: [
      'Attend Innovation Summits and networking events',
      'Participate in Hack Michigan and Michigan DevFest',
      'Access career workshops, resume reviews, and mock interviews',
      'Connect with employers actively hiring diverse talent',
      'Join our community of 2,200+ tech professionals',
    ],
    cta: 'Become a Navigator',
    ctaHref: 'mailto:jritten@compass-detroit.com?subject=Become a Navigator',
  },
  {
    audience: 'Companies & Hiring Managers',
    tag: 'Employers',
    title: "Hire from Michigan's diverse tech talent pipeline",
    desc: "Access a curated community of prepared, underrepresented tech professionals. Our Navigators aren't just trained — they've been building professional networks, portfolios, and career readiness through COMPASS programming.",
    actions: [
      'Recruit at Innovation Summits and career events',
      'Sponsor Hack Michigan or Michigan DevFest',
      'Co-create co-op and internship pipelines',
      'Participate as industry mentors and panelists',
      'Access talent that reflects the diversity of Detroit',
    ],
    cta: 'Partner as an Employer',
    ctaHref:
      'mailto:whatupdoe@compass-detroit.com?subject=Employer Partnership',
  },
  {
    audience: 'Professional Organizations',
    tag: 'Coalition Partners',
    title: 'Build the collective together',
    desc: 'COMPASS operates as a collective — NSBE, SHPE, SWE, MCWT, GDG, Out in Tech, and more. If your organization serves underrepresented professionals in STEAM, join the collective and amplify your impact.',
    actions: [
      'Co-produce Innovation Summits and events',
      'Cross-refer community members and resources',
      'Share programming and professional development',
      'Expand your reach through coalition events',
      'Strengthen the regional ecosystem together',
    ],
    cta: 'Join the Collective',
    ctaHref:
      'mailto:whatupdoe@compass-detroit.com?subject=Coalition Partnership',
  },
  {
    audience: 'Corporate & Foundation Partners',
    tag: 'Sponsors',
    title: 'Invest in career infrastructure',
    desc: "Your support funds the programming, events, and resources that create real career outcomes for Navigators. COMPASS sponsorship isn't just brand visibility — it's direct investment in economic mobility.",
    actions: [
      'Fund Innovation Summits and community programming',
      'Sponsor Hack Michigan or Michigan DevFest',
      'Support Navigator scholarships and certifications',
      'Provide venue and technology resources',
      'Gain meaningful engagement with diverse tech talent',
    ],
    cta: 'Sponsor COMPASS',
    ctaHref: 'mailto:whatupdoe@compass-detroit.com?subject=Sponsorship Inquiry',
  },
]

export default function GetInvolvedPage() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="hero-orb-1 absolute -right-40 -top-40 size-[400px] rounded-full bg-gradient-to-br from-primary/[0.06] to-transparent blur-3xl" />
        <div className="hero-orb-2 absolute -bottom-20 -left-20 size-[300px] rounded-full bg-gradient-to-tr from-violet-500/[0.04] to-transparent blur-3xl" />
        <div className="hero-grid-pattern pointer-events-none absolute inset-0" />
        <div className="mx-auto max-w-[1200px] px-6 pb-16 pt-24">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/[0.06] px-3 py-1">
            <span className="size-1.5 rounded-full bg-primary" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
              4 Pathways
            </span>
          </div>
          <h1 className="mb-6 max-w-[700px] text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
            There&apos;s a place for you at{' '}
            <span className="bg-gradient-to-r from-primary via-primary to-amber-300 bg-clip-text text-transparent">
              COMPASS.
            </span>
          </h1>
          <p className="max-w-screen-sm text-lg leading-relaxed text-gray-500">
            Whether you&apos;re a tech professional, a student, an employer, or
            a community organization — here&apos;s how to get started.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={COMPASS_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 text-[15px] font-extrabold text-black shadow-xl shadow-primary/25 transition-all hover:-translate-y-0.5 hover:bg-primary-400"
            >
              Join Compass <ArrowRightIcon />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section className="border-t border-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="img-zoom mb-12 overflow-hidden rounded-2xl border border-surface">
            <MiniCarousel
              photos={careerMentorshipPhotos}
              aspectRatio="3/1"
              className="w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-6">
            {pathways.map((pw) => (
              <div
                key={pw.tag}
                id={pw.tag.toLowerCase().replaceAll(' ', '-')}
                className="scroll-mt-24 rounded-xl border border-surface bg-surface-card p-8 md:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-5">
                  <div className="lg:col-span-3">
                    <span className="mb-3 inline-block rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                      {pw.tag}
                    </span>
                    <p className="mb-2 text-[13px] font-medium text-gray-600">
                      {pw.audience}
                    </p>
                    <h2 className="mb-4 text-2xl font-bold tracking-tight">
                      {pw.title}
                    </h2>
                    <p className="leading-[1.7] text-gray-500">{pw.desc}</p>
                  </div>
                  <div className="lg:col-span-2">
                    <ul className="flex flex-col gap-2.5">
                      {pw.actions.map((action) => (
                        <li
                          key={action}
                          className="flex items-start gap-2.5 text-sm"
                        >
                          <CheckIcon className="mt-0.5 shrink-0" />
                          <span className="text-gray-400">{action}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={pw.ctaHref}
                      className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-primary-400"
                    >
                      {pw.cta} <ArrowRightIcon />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current & Past Partners */}
      <section id="partners" className="scroll-mt-20 border-t border-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-12 text-center">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              Our Partners
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Backed by organizations that believe in this work
            </h2>
            <p className="mx-auto max-w-lg text-sm text-gray-500">
              We partner with leading companies, universities, and community
              organizations to build Michigan&apos;s tech talent pipeline.
            </p>
          </div>
          {/* Sponsor logo grid */}
          <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
            {sponsors.map((sponsor) => (
              // Light tiles keep dark logos readable in both themes; the
              // max-size box lets square marks grow as tall as wide ones
              <div
                key={sponsor.name}
                className={`flex aspect-[3/2] items-center justify-center rounded-xl border border-surface transition-all hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 ${
                  sponsor.logoOnDark ? 'bg-slate-900' : 'bg-white'
                }`}
              >
                <img
                  src={sponsor.logo}
                  alt={sponsor.name}
                  className="max-h-[84%] max-w-[78%] object-contain"
                  loading="lazy"
                />
              </div>
            ))}
            {/* Empty "Your logo here" slots */}
            {Array.from({ length: emptySlots }).map((_, i) => (
              <a
                key={`empty-${i}`}
                href="mailto:whatupdoe@compass-detroit.com?subject=Partnership Inquiry"
                className="sponsor-slot-empty aspect-[3/2]"
                aria-label="Become a partner"
              >
                <div className="flex flex-col items-center gap-1">
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="8" x2="12" y2="16" />
                    <line x1="8" y1="12" x2="16" y2="12" />
                  </svg>
                  <span className="text-[10px] font-semibold">Your Logo</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers */}
      <section className="border-t border-surface">
        <div className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="mb-12 text-center">
            <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-primary">
              Partnership Tiers
            </p>
            <h2 className="mb-4 text-3xl font-bold tracking-tight">
              Invest in career infrastructure
            </h2>
            <p className="mx-auto max-w-lg text-sm text-gray-500">
              Every sponsorship directly funds programming, events, and
              resources that create real career outcomes for Navigators.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                tier: 'Platinum',
                amount: 'TBD',
                cardClass: 'tier-card tier-card-platinum',
                benefits: [
                  'Keynote naming rights',
                  'Logo on all event materials',
                  'Dedicated talent pipeline access',
                  'Executive speaking slots',
                  'Year-round brand visibility',
                  'Custom impact report',
                ],
              },
              {
                tier: 'Gold',
                amount: 'TBD',
                cardClass: 'tier-card tier-card-gold',
                benefits: [
                  'Innovation Summit naming',
                  'Logo on event materials',
                  'Recruiting booth at events',
                  'Panel speaking opportunity',
                  'Quarterly impact updates',
                ],
              },
              {
                tier: 'Silver',
                amount: 'TBD',
                cardClass: 'tier-card tier-card-silver',
                benefits: [
                  'Logo on event website',
                  'Social media recognition',
                  'Recruiting access at events',
                ],
              },
              {
                tier: 'Community',
                amount: 'TBD',
                cardClass: 'tier-card tier-card-community',
                benefits: [
                  'Logo on website',
                  'Social media shoutout',
                  'Event ticket packages',
                  'Community supporter badge',
                ],
              },
            ].map((t) => (
              <div key={t.tier} className={t.cardClass}>
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-gray-600">
                  {t.tier}
                </span>
                <p className="mb-4 text-2xl font-extrabold text-primary">
                  {t.amount}
                </p>
                <ul className="flex flex-col gap-2">
                  {t.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-2 text-sm">
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="mt-0.5 shrink-0 text-primary"
                        aria-hidden="true"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <span className="text-gray-400">{b}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href={`mailto:whatupdoe@compass-detroit.com?subject=Sponsorship - ${t.tier} Tier`}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary/10 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/20"
                >
                  Become a {t.tier} Partner
                </a>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-gray-500">
            Custom partnership packages available.{' '}
            <a
              href="mailto:whatupdoe@compass-detroit.com?subject=Custom Partnership"
              className="font-semibold text-primary transition-colors hover:text-primary-400"
            >
              Let&apos;s talk →
            </a>
          </p>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-surface">
        <div className="relative mx-auto max-w-[1200px] overflow-hidden rounded-2xl px-6 py-24 text-center">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.06] via-transparent to-violet-500/[0.04]" />
            <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
          </div>
          <div className="relative">
            <h2 className="mb-4 text-3xl font-extrabold tracking-tight">
              Not sure where you fit?
            </h2>
            <p className="mx-auto mb-8 max-w-[500px] leading-relaxed text-gray-500">
              Reach out and we&apos;ll help you find the right way to engage
              with COMPASS.
            </p>
            <div className="flex flex-col items-center gap-3">
              <a
                href="mailto:jritten@compass-detroit.com"
                className="group relative overflow-hidden rounded-lg bg-primary px-8 py-4 text-base font-semibold text-black transition-all hover:bg-primary-400 hover:shadow-lg hover:shadow-primary/20"
              >
                <span className="relative z-10">
                  jritten@compass-detroit.com
                </span>
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full" />
              </a>
              <span className="text-sm text-gray-600">810-441-3259</span>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  )
}
