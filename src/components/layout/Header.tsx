import { Menu, Search, ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { assetUrl } from '../../utils/asset'

const links = [
  { to: '/', label: 'Home' },
  { to: '/collection', label: 'Collection' },
  { to: '/contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const { itemCount } = useCart()
  const location = useLocation()

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <header className="site-header">
      <div className="announcement">Small details, made to be noticed</div>
      <div className="header-inner shell">
        <button className="icon-button menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="primary-navigation" onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <Link className="brand" to="/" aria-label="GOOD HEART home">
          <img src={assetUrl('assets/logo.ico')} alt="GOOD HEART" width="150" height="40" />
        </Link>
        <nav id="primary-navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Primary navigation">
          {links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'}>{link.label}</NavLink>)}
        </nav>
        <div className="header-actions">
          <Link className="icon-button search-link" to="/collection" aria-label="Search collection"><Search aria-hidden="true" /></Link>
          <Link className="icon-button cart-link" to="/cart" aria-label={`Shopping bag with ${itemCount} items`}>
            <ShoppingBag aria-hidden="true" />
            {itemCount > 0 && <span className="cart-count" aria-hidden="true">{itemCount > 99 ? '99+' : itemCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  )
}
