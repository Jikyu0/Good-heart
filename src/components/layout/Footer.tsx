import { Instagram, Mail, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { siteConfig } from '../../config/site'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <p className="eyebrow">GOOD HEART</p>
          <p className="footer-statement">Delicate forms for an expressive everyday style.</p>
        </div>
        <div>
          <p className="footer-heading">Explore</p>
          <Link to="/collection">Collection</Link>
          <Link to="/contact">Contact & FAQ</Link>
          <Link to="/cart">Shopping bag</Link>
        </div>
        <div>
          <p className="footer-heading">Contact details</p>
          <span><Mail size={16} aria-hidden="true" /> {siteConfig.contact.email}</span>
          <span><Phone size={16} aria-hidden="true" /> {siteConfig.contact.phone}</span>
          <span><Instagram size={16} aria-hidden="true" /> {siteConfig.socialLabels.instagram}</span>
        </div>
      </div>
      <div className="shell footer-bottom">© {new Date().getFullYear()} GOOD HEART by {siteConfig.author}.</div>
    </footer>
  )
}
