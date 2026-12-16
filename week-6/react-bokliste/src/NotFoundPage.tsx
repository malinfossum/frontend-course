import { Link } from 'react-router'
import { usePageHeading } from './usePageHeading'

export function NotFoundPage() {
  const heading = usePageHeading()

  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Siden finnes ikke</h1>
      <p><Link to="/">Tilbake til boklista</Link></p>
    </>
  )
}
