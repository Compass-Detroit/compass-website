import PropTypes from 'prop-types'
import SiteNavbar from '@/components/SiteNavbar'
import SiteFooter from '@/components/SiteFooter'
import ScrollProgressButton from '@/components/ui/ScrollProgressButton'

export default function SiteLayout({ children }) {
  return (
    <div className="site-shell min-h-screen bg-[var(--surface)] text-[var(--text-primary)] transition-colors duration-300">
      <SiteNavbar />
      {/* Focusable so the skip link lands here */}
      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <SiteFooter />
      <ScrollProgressButton />
    </div>
  )
}

SiteLayout.propTypes = {
  children: PropTypes.node.isRequired,
}
