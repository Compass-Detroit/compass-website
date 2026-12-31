import { BHM_2027 } from './bhmSummit'

// The 2027 lineup, in calendar order. `start`/`end` are local dates
// (inclusive); an event without `start` has no date yet.
export const EVENTS_2027 = [
  {
    id: 'bhm-2027',
    name: BHM_2027.name,
    shortName: BHM_2027.shortName,
    type: 'Innovation Summit',
    start: BHM_2027.date,
    end: BHM_2027.date,
    month: 'FEB',
    dateLabel: 'February 27, 2027',
    location: `${BHM_2027.venue}, ${BHM_2027.address}`,
    shortLocation: 'Greektown, Detroit',
    url: BHM_2027.rsvpUrl,
    siteUrl: BHM_2027.siteUrl,
    status: 'RSVP Open',
    stages: ['engage', 'build', 'connect'],
    desc: `${BHM_2027.host}. ${BHM_2027.description} ${BHM_2027.tbaNote}`,
  },
  {
    id: 'iwd-2027',
    name: "Detroit International Women's Day Innovation Summit 2027",
    shortName: 'Detroit IWD Innovation Summit',
    type: 'Innovation Summit',
    start: '2027-03-20',
    end: '2027-03-20',
    month: 'MAR',
    dateLabel: 'March 20, 2027',
    location: 'Detroit, MI',
    shortLocation: 'Detroit',
    status: 'Save the Date',
    stages: ['engage', 'connect'],
    desc: 'Women and allies leading in AI, engineering, design and entrepreneurship. Event site coming soon.',
  },
  {
    id: 'hack-michigan-2027',
    name: 'Hack Michigan 2027',
    shortName: 'Hack Michigan',
    type: 'Hackathon',
    start: '2027-05-14',
    end: '2027-05-16',
    month: 'MAY',
    dateLabel: 'May 14–16, 2027',
    location:
      'Hollywood Casino Hotel at Greektown, 1200 Saint Antoine St, Detroit, MI 48226',
    shortLocation: 'Greektown, Detroit',
    url: 'https://gdg.community.dev/events/details/google-gdg-detroit-presents-hack-michigan-1/cohost-gdg-detroit/',
    status: 'RSVP Open',
    stages: ['build', 'connect'],
    desc: 'Teams use AI and open-source tech to build a working proof of concept that modernizes a Michigan industry, from manufacturing to agriculture to mobility.',
  },
  {
    id: 'pride-2027',
    name: 'Detroit Pride Innovation Summit 2027',
    shortName: 'Detroit Pride Innovation Summit',
    type: 'Innovation Summit',
    month: 'JUN',
    dateLabel: 'June 2027 · Date TBA',
    location: 'Detroit, MI',
    shortLocation: 'Detroit',
    status: 'Date TBA',
    stages: ['engage', 'connect'],
    desc: 'LGBTQ+ leaders, technologists and allies in tech. June date and venue to be announced.',
  },
  {
    id: 'lhm-2027',
    name: 'Detroit Latin Heritage Month Innovation Summit 2027',
    shortName: 'Detroit LHM Innovation Summit',
    type: 'Innovation Summit',
    month: 'TBA',
    dateLabel: 'Date TBA',
    location: 'Detroit, MI',
    shortLocation: 'Detroit',
    status: 'Date TBA',
    stages: ['engage', 'connect'],
    desc: 'Latin innovators and allies in tech. Date and venue to be announced.',
  },
  {
    id: 'devfest-2027',
    name: 'Michigan DevFest + AI Hackathon 2027',
    shortName: 'Michigan DevFest 2027',
    type: 'Industry Event',
    start: '2027-11-12',
    end: '2027-11-13',
    month: 'NOV',
    dateLabel: 'November 12–13, 2027',
    location:
      'Hollywood Casino Hotel at Greektown, 1200 Saint Antoine St, Detroit, MI 48226',
    shortLocation: 'Greektown, Detroit',
    url: 'https://gdg.community.dev/events/details/google-gdg-detroit-presents-michigan-devfest-ai-hackathon-2027/',
    status: 'RSVP Open',
    stages: ['engage', 'build', 'connect'],
    desc: "Michigan's 12th DevFest: the AI Hackathon on Friday, Nov 12, and a full day of DevFest sessions on Saturday, Nov 13. Co-produced with GDG Detroit.",
  },
  {
    id: 'winter-mixer-2027',
    name: 'Compass Winter Mixer 2027',
    shortName: 'Winter Mixer',
    type: 'Community Mixer',
    start: '2027-12-04',
    end: '2027-12-04',
    month: 'DEC',
    dateLabel: 'December 4, 2027',
    location: 'Detroit, MI',
    shortLocation: 'Detroit',
    status: 'Save the Date',
    stages: ['engage', 'connect'],
    desc: 'Close out the year with the Compass community. Venue to be announced.',
  },
]

const ymd = (iso) => iso.replaceAll('-', '')

// Google Calendar all-day entry; its end date is exclusive
export function saveTheDateUrl(ev) {
  if (!ev.start) return null
  const end = new Date(`${ev.end ?? ev.start}T12:00:00Z`)
  end.setUTCDate(end.getUTCDate() + 1)
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: 'TEMPLATE',
    text: ev.name,
    dates: `${ymd(ev.start)}/${ymd(end.toISOString().slice(0, 10))}`,
    details: ev.url ? `Details & RSVP: ${ev.url}` : ev.desc,
    location: ev.location,
  })}`
}

// Undated events stay listed until they get a date
export function isUpcoming2027(ev, now = new Date()) {
  if (!ev.end) return true
  return new Date(`${ev.end}T23:59:59`) >= now
}

const byId = Object.fromEntries(EVENTS_2027.map((ev) => [ev.id, ev]))

// One calendar entry per day; times are Detroit local. Undated events (Pride,
// LHM) stay off the calendar until they have a date.
const day = (id, { date, time, start, end, category, name, desc }) => {
  const ev = byId[id]
  return {
    name: name ?? ev.name,
    date,
    time,
    startTime: start,
    endTime: end,
    location: ev.location,
    category,
    desc: desc ?? ev.desc,
    url: ev.url,
  }
}

// Placeholder entries for the community calendar until the live feed works
export const CALENDAR_2027 = [
  day('bhm-2027', {
    date: '2027-02-27',
    time: '8:00 AM - 4:30 PM',
    start: '2027-02-27T08:00:00-05:00',
    end: '2027-02-27T16:30:00-05:00',
    category: 'Summit',
  }),
  day('iwd-2027', {
    date: '2027-03-20',
    time: 'Time TBA',
    start: '2027-03-20T00:00:00-04:00',
    end: '2027-03-21T00:00:00-04:00',
    category: 'Summit',
  }),
  day('hack-michigan-2027', {
    date: '2027-05-14',
    time: 'Starts 12:00 PM',
    start: '2027-05-14T12:00:00-04:00',
    end: '2027-05-16T18:00:00-04:00',
    category: 'Hackathon',
    name: 'Hack Michigan 2027 · Day 1',
  }),
  day('hack-michigan-2027', {
    date: '2027-05-15',
    time: 'All day',
    start: '2027-05-14T12:00:00-04:00',
    end: '2027-05-16T18:00:00-04:00',
    category: 'Hackathon',
    name: 'Hack Michigan 2027 · Day 2',
  }),
  day('hack-michigan-2027', {
    date: '2027-05-16',
    time: 'Until 6:00 PM',
    start: '2027-05-14T12:00:00-04:00',
    end: '2027-05-16T18:00:00-04:00',
    category: 'Hackathon',
    name: 'Hack Michigan 2027 · Day 3',
  }),
  day('devfest-2027', {
    date: '2027-11-12',
    time: 'Starts 8:00 AM',
    start: '2027-11-12T08:00:00-05:00',
    end: '2027-11-13T18:00:00-05:00',
    category: 'Hackathon',
    name: 'Michigan DevFest 2027 · AI Hackathon',
  }),
  day('devfest-2027', {
    date: '2027-11-13',
    time: 'Until 6:00 PM',
    start: '2027-11-12T08:00:00-05:00',
    end: '2027-11-13T18:00:00-05:00',
    category: 'Summit',
    name: 'Michigan DevFest 2027 · Conference',
  }),
  day('winter-mixer-2027', {
    date: '2027-12-04',
    time: 'Time TBA',
    start: '2027-12-04T00:00:00-05:00',
    end: '2027-12-05T00:00:00-05:00',
    category: 'Community',
  }),
]
