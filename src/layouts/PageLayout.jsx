import PropTypes from 'prop-types'

import Navbar from '@/components/Navbar'
import Footer from './Footer'
import ReturnToTopButton from '@/components/ui/ReturnToTopButton'

export const PageLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        tabIndex={-1}
        className="focus:outline-none"
        aria-labelledby="main-heading"
      >
        {children}
      </main>
      <Footer />
      <ReturnToTopButton />
    </>
  )
}

PageLayout.propTypes = {
  children: PropTypes.node.isRequired,
}
