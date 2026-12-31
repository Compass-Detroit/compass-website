// Detroit Black History Month Innovation Summit 2027 — next flagship event.
// Facts from the GDG Detroit event page.
export const BHM_2027 = {
  name: 'Detroit Black History Month Innovation Summit 2027',
  shortName: 'Detroit BHM Innovation Summit 2027',
  dateLabel: 'Saturday, February 27, 2027',
  shortDateLabel: 'Feb 27, 2027',
  timeLabel: '8:00 AM – 4:30 PM',
  date: '2027-02-27',
  startsAt: '2027-02-27T08:00:00-05:00',
  endsAt: '2027-02-27T16:30:00-05:00',
  venue: 'Hollywood Casino Hotel at Greektown',
  address: '1200 Saint Antoine St, Detroit, MI 48226',
  host: 'Compass x NSBE Detroit',
  description:
    'A full day of workshops, demos and panels on AI and open-source tech, with sessions from IBM, Google and GDG Detroit, closing with a social hour.',
  rsvpUrl:
    'https://gdg.community.dev/events/details/google-gdg-detroit-presents-detroit-black-history-month-innovation-summit-2027/cohost-gdg-detroit/',
  callForSpeakersUrl: 'https://bit.ly/compass-speakers-27',
  siteUrl: 'https://bhmsummit.com/',
  siteLabel: 'bhmsummit.com',
  // bhmsummit.com still shows the 2026 schedule and speakers
  tbaNote: 'Speakers, schedule and more info to be announced.',
  partners: [
    'NSBE Detroit',
    'SHPE Detroit',
    'GDG Detroit',
    'Women Techmakers',
    'DevOps Detroit',
    'Automation Workz',
    'CCS',
    'IBM',
  ],
}

// Join the Compass community (2027 sign-up form)
export const COMPASS_SIGNUP_URL = 'https://bit.ly/compass2027-signup'

// All-day-ish Google Calendar link for the summit
export const bhm2027CalendarUrl = `https://calendar.google.com/calendar/render?${new URLSearchParams(
  {
    action: 'TEMPLATE',
    text: BHM_2027.name,
    dates: '20270227T130000Z/20270227T213000Z',
    details: `Event site: ${BHM_2027.siteUrl}\nRSVP: ${BHM_2027.rsvpUrl}`,
    location: `${BHM_2027.venue}, ${BHM_2027.address}`,
  }
)}`
