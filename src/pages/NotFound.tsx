import { Link } from 'react-router'
import { PageHead } from '../components/PageHead'
import { Photo } from '../components/Photo'

export function NotFound() {
  return (
    <>
      <PageHead title="We dropped a thread">
        <p>There is no page at this address. It may have moved, or the link may be mistyped.</p>
        <p className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-sans text-[1.125rem] font-medium text-madder">
          <Link to="/" className="link">Go to the homepage</Link>
          <Link to="/practice" className="link">Practice areas</Link>
          <Link to="/contact" className="link">Contact</Link>
        </p>
      </PageHead>
      <div className="h-80 lg:h-[30rem]"><Photo name="fins" sizes="max(100vw, 45rem)" /></div>
    </>
  )
}
