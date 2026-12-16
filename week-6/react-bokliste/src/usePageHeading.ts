import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router'

// A Link swaps the page, but the link that was clicked is gone, so keyboard focus
// drops to the top of the document and a screen reader says nothing. Focusing the
// new page's heading reads the new page from its start.
// POP is the first load, F5 and the browser's back and forward buttons. There the
// app leaves focus and scroll to the browser, as an ordinary website would.
export function usePageHeading() {
  const heading = useRef<HTMLHeadingElement>(null)
  const { key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType !== 'POP') heading.current?.focus()
  }, [key, navigationType])

  return heading
}
