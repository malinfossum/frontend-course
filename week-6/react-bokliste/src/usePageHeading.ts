import { useEffect, useRef } from 'react'

// A route change swaps the page, but the link that was clicked is gone, so keyboard
// focus drops to the top of the document and a screen reader says nothing.
// Focusing the new page's heading reads the new page from its start.
export function usePageHeading() {
  const heading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    heading.current?.focus()
  }, [])

  return heading
}
