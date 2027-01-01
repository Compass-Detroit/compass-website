// Site pages linked from the Navbar and Footer
export const sections = [
  { to: '/about', text: 'About' },
  { to: '/events', text: 'Schedule' },
  { to: '/community', text: 'Community' },
  { to: '/members', text: 'Members' },
  { to: '/speakers', text: 'Speakers' },
  { to: '/get-involved#partners', text: 'Partners' },
  { to: '/team', text: 'Leadership' },
]

// Pathways dropdown: careers-hub, connections, media (used in Navbar)
export const pathways = {
  text: 'Pathways',
  children: [
    { to: '/careers-hub', text: 'Careers Hub' },
    { to: '/connections', text: 'Connections' },
    { to: '/media', text: 'Media' },
  ],
}

// Flat list of pathway links (used in Footer)
export const externalLinks = pathways.children
