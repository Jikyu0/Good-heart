import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return <div className="shell page section not-found"><p className="error-number">404</p><span className="decorative-mark" aria-hidden="true">✦</span><h1>This page slipped away.</h1><p>The link may be outdated, but the collection is right where you left it.</p><Link className="button button-primary" to="/"><ArrowLeft aria-hidden="true" /> Return home</Link></div>
}
