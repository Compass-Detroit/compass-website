import { useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// How long to wait for a lazy-loaded page to render a #hash target
const HASH_WAIT_MS = 5000

/**
 * BrowserRouter keeps the window scroll position across route changes, so a
 * new page opened wherever the previous one was scrolled to. Reset to the top
 * on link navigation; back/forward (POP) is left to the browser so returning
 * to a page restores where the reader was. A #hash scrolls to its element,
 * waiting for lazy pages to render it, on link navigation and on first load.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const navigationType = useNavigationType()
  const firstLoad = useRef(true)

  useLayoutEffect(() => {
    const isFirstLoad = firstLoad.current
    firstLoad.current = false
    if (navigationType === 'POP' && !(isFirstLoad && hash)) return

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const target = document.getElementById(id)
      if (target) {
        target.scrollIntoView()
        return
      }
      let timer
      const observer = new MutationObserver(() => {
        const el = document.getElementById(id)
        if (!el) return
        stop()
        el.scrollIntoView()
      })
      const stop = () => {
        observer.disconnect()
        clearTimeout(timer)
      }
      timer = setTimeout(stop, HASH_WAIT_MS)
      observer.observe(document.body, { childList: true, subtree: true })
      if (!isFirstLoad)
        window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      return stop
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash, navigationType])

  return null
}
