/**
 * Michigan DevFest 2026 photo highlights by Jawahar Babu (DJ Photography).
 * Photos stay on his SmugMug and load from its CDN by image key, so every
 * shot keeps linking back to his gallery. Sizes: X2 is 1280px, L is 800px.
 */
const CDN = 'https://photos.smugmug.com/photos'
const ALBUM = 'https://jbabu.smugmug.com/2026/MIDEVFEST-2026'

export const DEVFEST_PHOTOGRAPHER = {
  name: 'Jawahar Babu',
  studio: 'DJ Photography',
  siteUrl: 'https://jbabu.smugmug.com',
  linkedinUrl: 'https://www.linkedin.com/in/jbabu',
  albumUrl: ALBUM,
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
  },
  conference: {
    id: 'conference',
    day: 'Day 2',
    date: 'Saturday, Nov 14',
    title: 'Conference',
    blurb:
      'Keynotes, talks and workshops across every track, a packed expo floor, and a closing showcase on stage.',
    albumUrl: `${ALBUM}/Day-2`,
  },
}

const photo = (day, key, alt, ext = 'jpg') => ({
  id: `devfest26-${key}`,
  src: `${CDN}/${key}/0/X2/${key}-X2.${ext}`,
  thumb: `${CDN}/${key}/0/L/${key}-L.${ext}`,
  alt,
  session: { label: `${DEVFEST_DAYS[day].day}: ${DEVFEST_DAYS[day].title}` },
  day,
})

export const DEVFEST_HACKATHON_PHOTOS = [
  photo(
    'hackathon',
    'i-TRGRkx5',
    'Hackathon participants gather for a group photo in front of the projection screens'
  ),
  photo(
    'hackathon',
    'i-kQxqWZH',
    'A full ballroom of hackers at round tables, laptops open'
  ),
  photo(
    'hackathon',
    'i-DBh5xks',
    'A hackathon team works through their build together'
  ),
  photo(
    'hackathon',
    'i-xtkz8jf',
    'Two hackers compare notes on a laptop at their table'
  ),
  photo(
    'hackathon',
    'i-Bq2wSdg',
    'A hacker smiles while working on their project'
  ),
  photo(
    'hackathon',
    'i-r27C4h4',
    'A participant concentrates on code at the hackathon'
  ),
  photo(
    'hackathon',
    'i-PdqzcDr',
    'Presenting at the front of the hackathon room'
  ),
  photo(
    'hackathon',
    'i-qv52CmX',
    'A participant in headphones heads down on their build'
  ),
  photo('hackathon', 'i-SLztKMq', 'The Michigan DevFest ’26 welcome screen'),
  photo(
    'hackathon',
    'i-DXPVf59',
    'Downtown Detroit from the Hollywood Casino at Greektown'
  ),
  photo(
    'hackathon',
    'i-xk5xd54',
    'Greektown lit up at night after the hackathon'
  ),
  photo('hackathon', 'i-zwv4Jxj', 'Michigan DevFest 2026 group photo', 'png'),
]

export const DEVFEST_CONFERENCE_PHOTOS = [
  photo(
    'conference',
    'i-NSW2npn',
    'A packed keynote room facing the main stage'
  ),
  photo('conference', 'i-JXjsKzZ', 'The keynote audience fills the ballroom'),
  photo(
    'conference',
    'i-WMtf6gC',
    'A speaker addresses the room with a microphone'
  ),
  photo('conference', 'i-qPdb3Kr', 'A speaker presents in front of a slide'),
  photo(
    'conference',
    'i-8q5Jt72',
    'An attendee poses at the Michigan DevFest photo wall'
  ),
  photo(
    'conference',
    'i-fgxgVHD',
    'At the SHPE Detroit table on the expo floor'
  ),
  photo(
    'conference',
    'i-d67vtVK',
    'The Compass Detroit table on the expo floor'
  ),
  photo(
    'conference',
    'i-2RqNkrS',
    'Attendees pose at the Michigan DevFest photo wall'
  ),
  photo(
    'conference',
    'i-3Dkpd7Z',
    'Attendees and speakers pose for a group photo'
  ),
  photo('conference', 'i-6V4nKKH', 'Pizza for lunch'),
  photo(
    'conference',
    'i-KMPVMKr',
    'Two attendees in front of the Michigan DevFest ’26 sign'
  ),
  photo(
    'conference',
    'i-Wdz2zgm',
    'A team on stage during the closing showcase'
  ),
  photo(
    'conference',
    'i-NzMtMhW',
    'Another team takes the stage at the close of the day'
  ),
  photo(
    'conference',
    'i-HBjbNZP',
    'The closing slide: thank you, see you at Michigan DevFest ’27'
  ),
]

/** Catalog rows for the site-wide gallery page. */
export const DEVFEST_CATALOG_PHOTOS = [
  ...DEVFEST_CONFERENCE_PHOTOS,
  ...DEVFEST_HACKATHON_PHOTOS,
].map(({ id, src, thumb, alt, day }, i) => ({
  id,
  src,
  thumb,
  title: `DevFest 2026 ${DEVFEST_DAYS[day].title} — ${alt}`,
  category: 'DevFest 2026',
  photographer: `${DEVFEST_PHOTOGRAPHER.name} · ${DEVFEST_PHOTOGRAPHER.studio}`,
  featured: i === 0,
}))
