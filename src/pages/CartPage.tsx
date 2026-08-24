import { ArrowRight, ShoppingBag, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { QuantityInput } from '../components/QuantityInput'
import { useCart } from '../context/CartContext'
import { findProduct } from '../data/products'
import { assetUrl } from '../utils/asset'
import { formatCurrency } from '../utils/format'

export function CartPage() {
  const { items, itemCount, subtotal, setQuantity, removeItem, clearCart } = useCart()
  const [confirming, setConfirming] = useState(false)
  const lines = items.flatMap((item) => {
    const product = findProduct(item.productId)
    return product ? [{ ...item, product }] : []
  })

  if (lines.length === 0) return <div className="shell page section empty-state cart-empty"><ShoppingBag aria-hidden="true" /><p className="eyebrow">Your bag</p><h1>It is lovely and light in here.</h1><p>Your selected pieces will appear here and stay saved for your next visit.</p><Link className="button button-primary" to="/collection">Explore the collection <ArrowRight aria-hidden="true" /></Link></div>

  return (
    <div className="shell page section">
      <header className="page-header compact"><p className="eyebrow">Your selection</p><h1>Shopping bag</h1><p>{itemCount} {itemCount === 1 ? 'item' : 'items'} reserved in this browser.</p></header>
      <div className="cart-layout">
        <section className="cart-lines" aria-label="Shopping bag items">
          {lines.map(({ product, quantity }) => <article className="cart-line" key={product.id}>
            <Link className="cart-line-image" to={`/product/${product.id}`}><img src={assetUrl(product.image)} alt={product.imageAlt} width="160" height="180" /></Link>
            <div className="cart-line-info"><div><h2><Link to={`/product/${product.id}`}>{product.name}</Link></h2><p>{formatCurrency(product.price)} each</p></div><QuantityInput label={`Quantity for ${product.name}`} value={quantity} onChange={(value) => setQuantity(product.id, value)} /></div>
            <div className="cart-line-end"><strong>{formatCurrency(product.price * quantity)}</strong><button className="remove-button" type="button" onClick={() => removeItem(product.id)}><Trash2 aria-hidden="true" /> Remove</button></div>
          </article>)}
          <div className="clear-cart">
            {confirming ? <div className="confirm-row" role="group" aria-label="Confirm clear bag"><span>Remove every item?</span><button type="button" onClick={() => { clearCart(); setConfirming(false) }}>Yes, clear bag</button><button type="button" onClick={() => setConfirming(false)}>Cancel</button></div> : <button className="remove-button" type="button" onClick={() => setConfirming(true)}><Trash2 aria-hidden="true" /> Clear bag</button>}
          </div>
        </section>
        <aside className="cart-summary"><p className="eyebrow">Summary</p><div><span>Items</span><span>{itemCount}</span></div><div className="summary-total"><strong>Subtotal</strong><strong>{formatCurrency(subtotal)}</strong></div><button className="button button-primary" type="button" disabled>Demo checkout</button><p>No payment is available. This portfolio experience demonstrates shopping bag interactions only.</p></aside>
      </div>
    </div>
  )
}
