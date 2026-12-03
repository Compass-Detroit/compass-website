/**
 * Michigan DevFest 2026 photos by Jawahar Babu (DJ Photography).
 * Photos stay on his SmugMug and load from its CDN by image key, so every
 * shot keeps linking back to his gallery. Sizes: X2 is 1280px, L is 800px.
 */
const CDN = 'https://photos.smugmug.com/photos'
const ALBUM = 'https://jbabu.smugmug.com/2026/MIDEVFEST-2026'

export const DEVFEST_ARCHIVE_PATH = '/events/devfest-2026'

export const DEVFEST_PHOTOGRAPHER = {
  name: 'Jawahar Babu',
  studio: 'DJ Photography',
  siteUrl: 'https://jbabu.smugmug.com',
  linkedinUrl: 'https://www.linkedin.com/in/jbabu',
  albumUrl: ALBUM,
}

// Captions for photos we know the story of; the rest use their section's
const CAPTIONS = {
  'i-TRGRkx5':
    'Hackathon participants gather for a group photo in front of the projection screens',
  'i-kQxqWZH': 'A full ballroom of hackers at round tables, laptops open',
  'i-DBh5xks': 'A hackathon team works through their build together',
  'i-xtkz8jf': 'Two hackers compare notes on a laptop at their table',
  'i-Bq2wSdg': 'A hacker smiles while working on their project',
  'i-r27C4h4': 'A participant concentrates on code at the hackathon',
  'i-PdqzcDr': 'Presenting at the front of the hackathon room',
  'i-qv52CmX': 'A participant in headphones heads down on their build',
  'i-XGvPKHp': 'A speaker with a microphone addresses the hackathon',
  'i-SLztKMq': 'The Michigan DevFest ’26 welcome screen',
  'i-DXPVf59': 'Downtown Detroit from the Hollywood Casino at Greektown',
  'i-BSz4r9p': 'The Detroit skyline from the hotel',
  'i-xk5xd54': 'Greektown lit up at night after the hackathon',
  'i-c6LpxQ6': 'Downtown Detroit buildings at night',
  'i-zwv4Jxj': 'Michigan DevFest 2026 group photo',
  'i-fJjcpNG': 'The keynote room fills up on conference day',
  'i-NSW2npn': 'A packed keynote room facing the main stage',
  'i-JXjsKzZ': 'The keynote audience fills the ballroom',
  'i-c4JX3pd': 'The full ballroom during the keynote',
  'i-WMtf6gC': 'A speaker addresses the room with a microphone',
  'i-8HzvhLp': 'A speaker mid-talk with a microphone',
  'i-qPdb3Kr': 'A speaker presents in front of a slide',
  'i-8q5Jt72': 'An attendee poses at the Michigan DevFest photo wall',
  'i-fgxgVHD': 'At the SHPE Detroit table on the expo floor',
  'i-gg4D23L': 'At the NSBE Detroit table on the expo floor',
  'i-d67vtVK': 'The Compass Detroit table on the expo floor',
  'i-2RqNkrS': 'Attendees pose at the Michigan DevFest photo wall',
  'i-3Dkpd7Z': 'Attendees and speakers pose for a group photo',
  'i-6V4nKKH': 'Pizza for lunch',
  'i-NzMtMhW': 'A team takes the stage during the closing showcase',
  'i-HBjbNZP': 'The closing slide: thank you, see you at Michigan DevFest ’27',
}

export const DEVFEST_DAYS = {
  hackathon: {
    id: 'hackathon',
    day: 'Day 1',
    date: 'Friday, Nov 13',
    title: 'AI Hackathon',
    blurb:
      'Teams built from scratch all day on the 5th floor, from first idea to demo.',
    albumUrl: `${ALBUM}/Day-1`,
    sections: [
      {
        id: 'hacking',
        title: 'Heads down',
        alt: 'Hackers at work during the Michigan DevFest AI Hackathon',
        keys: [
          'i-kQxqWZH',
          'i-PdqzcDr',
          'i-XGvPKHp',
          'i-36VgkpN',
          'i-Wf8Qq8d',
          'i-DBh5xks',
          'i-wXHjQh2',
          'i-9dQx2qR',
          'i-jk2zBqv',
          'i-xtkz8jf',
          'i-nVHpftd',
          'i-fj9QWCd',
          'i-QmRqGmm',
          'i-qzGPg8p',
          'i-twc5qL9',
          'i-Bq2wSdg',
          'i-r27C4h4',
          'i-S7Fcrjx',
          'i-mGv45j4',
          'i-qv52CmX',
          'i-VZn4kCb',
          'i-wHkTbWp',
          'i-bts4nZf',
        ],
      },
      {
        id: 'teams',
        title: 'The teams',
        alt: 'Hackathon teams pose together at the end of the day',
        keys: [
          'i-zwv4Jxj',
          'i-TRGRkx5',
          'i-3KMKgBM',
          'i-X92xRNj',
          'i-R9GxBFg',
          'i-6VNt8vc',
        ],
      },
      {
        id: 'city',
        title: 'Greektown, day and night',
        alt: 'Downtown Detroit around the Hollywood Casino at Greektown',
        keys: ['i-DXPVf59', 'i-SLztKMq', 'i-BSz4r9p', 'i-xk5xd54', 'i-c6LpxQ6'],
      },
    ],
  },
  conference: {
    id: 'conference',
    day: 'Day 2',
    date: 'Saturday, Nov 14',
    title: 'Conference',
    blurb:
      'Keynotes, talks and workshops across every track, a packed expo floor, and a closing showcase on stage.',
    albumUrl: `${ALBUM}/Day-2`,
    sections: [
      {
        id: 'keynote',
        title: 'Keynote',
        alt: 'The Michigan DevFest keynote audience',
        keys: ['i-NSW2npn', 'i-fJjcpNG', 'i-c4JX3pd', 'i-JXjsKzZ'],
      },
      {
        id: 'talks',
        title: 'Talks and workshops',
        alt: 'A Michigan DevFest speaker presents a session',
        keys: [
          'i-WMtf6gC',
          'i-qPdb3Kr',
          'i-8HzvhLp',
          'i-6Pvj8x6',
          'i-2ZT5cxz',
          'i-h5vjRpK',
          'i-2qhTtKF',
          'i-9dCSFWQ',
          'i-hfzpd2K',
          'i-P6PfLVP',
          'i-N2ZWMMc',
          'i-4FvvvpH',
          'i-K2FFtmW',
          'i-wRwNSWC',
          'i-jgMvPKT',
          'i-7D3F8L7',
        ],
      },
      {
        id: 'community',
        title: 'Expo floor and community',
        alt: 'Attendees, partners and speakers on the Michigan DevFest expo floor',
        keys: [
          'i-8q5Jt72',
          'i-d67vtVK',
          'i-fgxgVHD',
          'i-gg4D23L',
          'i-3Dkpd7Z',
          'i-2RqNkrS',
          'i-7P9bCxn',
          'i-SznfT9q',
          'i-G6mWQCR',
          'i-x2FvCnd',
          'i-Z7TnzRh',
          'i-hGFCctB',
          'i-RPsKMsh',
          'i-mc36q94',
          'i-5rB6rpG',
          'i-BqqDNjq',
          'i-HVrJV4S',
          'i-tLpTL8S',
          'i-JDN8XZC',
          'i-mhhnd5d',
          'i-qfRrs7G',
          'i-9jdTfQd',
          'i-fBsbFf2',
          'i-ZkXrC7p',
          'i-FQdHd3c',
          'i-cHvgn7x',
          'i-bT4JJdk',
          'i-bPd565G',
          'i-LWmKC4R',
          'i-WJGQtcs',
          'i-bXWwqxf',
          'i-LvxDcSf',
          'i-NLdhmZZ',
          'i-dx7xPpz',
          'i-hKvT7wc',
          'i-T7TjqDp',
          'i-JKgsgx2',
          'i-fVn7KB7',
          'i-W8f9GkD',
          'i-5nPkMXZ',
          'i-cnqB8VB',
          'i-w38SN4j',
          'i-Tj6LcQ7',
          'i-6V4nKKH',
        ],
      },
      {
        id: 'showcase',
        title: 'Closing showcase',
        alt: 'Teams on stage during the Michigan DevFest closing showcase',
        keys: [
          'i-MbDrdMF',
          'i-bmN73jH',
          'i-SLLpLkM',
          'i-njxMvh4',
          'i-qtqLNJX',
          'i-NzMtMhW',
          'i-fsNMbqX',
          'i-HBjbNZP',
        ],
      },
    ],
  },
}

// The one PNG in the album
const EXT = { 'i-zwv4Jxj': 'png' }

const photo = (dayId, key, sectionAlt, sectionTitle) => {
  const ext = EXT[key] ?? 'jpg'
  const { day, title } = DEVFEST_DAYS[dayId]
  return {
    id: `devfest26-${key}`,
    src: `${CDN}/${key}/0/X2/${key}-X2.${ext}`,
    thumb: `${CDN}/${key}/0/L/${key}-L.${ext}`,
    alt: CAPTIONS[key] ?? sectionAlt,
    session: { label: `${day}: ${title} · ${sectionTitle}` },
    day: dayId,
  }
}

/** Every curated photo, grouped by day then section, for the archive page. */
export const DEVFEST_PHOTO_SECTIONS = Object.values(DEVFEST_DAYS).map(
  ({ sections, ...day }) => ({
    ...day,
    sections: sections.map(({ keys, alt, ...section }) => ({
      ...section,
      photos: keys.map((key) => photo(day.id, key, alt, section.title)),
    })),
  })
)

const ALL_PHOTOS = DEVFEST_PHOTO_SECTIONS.flatMap((d) =>
  d.sections.flatMap((s) => s.photos)
)
const byKey = (key) => ALL_PHOTOS.find((p) => p.id === `devfest26-${key}`)

export const DEVFEST_PHOTO_COUNT = ALL_PHOTOS.length

/** Short highlight reels for cards and homepage strips. */
export const DEVFEST_HACKATHON_PHOTOS = [
  'i-TRGRkx5',
  'i-kQxqWZH',
  'i-DBh5xks',
  'i-xtkz8jf',
  'i-Bq2wSdg',
  'i-r27C4h4',
].map(byKey)

export const DEVFEST_CONFERENCE_PHOTOS = [
  'i-NSW2npn',
  'i-JXjsKzZ',
  'i-WMtf6gC',
  'i-qPdb3Kr',
  'i-8q5Jt72',
  'i-d67vtVK',
  'i-3Dkpd7Z',
  'i-NzMtMhW',
].map(byKey)

/** Catalog rows for the site-wide gallery page. */
export const DEVFEST_CATALOG_PHOTOS = ALL_PHOTOS.map(
  ({ id, src, thumb, alt, day }, i) => ({
    id,
    src,
    thumb,
    title: `DevFest 2026 ${DEVFEST_DAYS[day].title} — ${alt}`,
    category: 'DevFest 2026',
    photographer: `${DEVFEST_PHOTOGRAPHER.name} · ${DEVFEST_PHOTOGRAPHER.studio}`,
    featured: i === 0,
  })
)
