/**
 * Photo selection from the "Detroit BHM Innovation Summit 2026" shared album,
 * stored as WebP at up to 1600px (`src`) and 800px (`thumb`) in
 * public/assets/gallery/bhm26.
 */
export const BHM_2026 = {
  dateLabel: 'February 28, 2026',
  venue: 'DTE Energy',
  albumUrl: 'https://bit.ly/bhmsummit26-photos',
}

const photo = (n, alt) => {
  const base = `/assets/gallery/bhm26/bhm-${String(n).padStart(2, '0')}`
  return {
    id: `bhm26-${n}`,
    src: `${base}.webp`,
    thumb: `${base}-sm.webp`,
    alt,
  }
}

const groupPhoto = photo(
  1,
  'Attendees gathered for a group photo beneath the 4th Detroit Black History Month Innovation Summit screen'
)
const speakers = photo(2, 'Four speakers smiling in front of the summit slide')
const panelists = photo(3, 'Six panelists standing together on the main stage')
const audience = photo(
  4,
  'Attendees at round tables watching the main stage in the atrium'
)
const nsbeTable = photo(
  5,
  'NSBE Detroit Professionals members at their summit table'
)
const afterSession = photo(
  6,
  'Speakers and attendees lined up after a breakout session'
)

/** Homepage hero: a wide lead photo, then two smaller ones. */
export const BHM_HERO_PHOTOS = [groupPhoto, speakers, panelists]

/** BHM 2027 card on /events, different from the homepage hero. */
export const BHM_SPOTLIGHT_PHOTOS = [audience, nsbeTable, afterSession]

/**
 * The full selection, for the recap and the site-wide gallery. The recap grid
 * shows the first photo large and the last one wide.
 */
export const BHM_PHOTOS = [
  groupPhoto,
  photo(7, 'A panel on the main stage, with the speakers on the big screen'),
  audience,
  speakers,
  photo(8, 'Steven Benyard of DTE Energy introduced on the main-stage screen'),
  photo(9, 'A main-stage talk on being “Confident & Courageous”'),
  panelists,
  photo(10, 'The Level Up sign beside a full atrium'),
  photo(11, 'A session titled “From Vacant Lots to Digital Ownership”'),
  photo(12, 'A speaker presents “The DOSE Effect”'),
  photo(13, 'A speaker walks through community agreements for the session'),
  photo(14, 'A speaker, arms wide, presents “Audacity of Ambition”'),
  photo(15, 'A speaker talks with attendees around a conference table'),
  photo(16, 'A small-group session in one of the breakout rooms'),
  afterSession,
  nsbeTable,
]

/** Catalog rows for the site-wide gallery page. */
export const BHM_CATALOG_PHOTOS = BHM_PHOTOS.map(({ id, src, alt }, i) => ({
  id,
  src,
  title: `Detroit BHM Innovation Summit 2026 — ${alt}`,
  category: 'BHM Summit 2026',
  folder: 'bhm26',
  featured: i === 0,
}))
