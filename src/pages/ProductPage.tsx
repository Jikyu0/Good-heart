import { ArrowLeft, Check, ShoppingBag } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductGrid } from '../components/product/ProductGrid'
import { QuantityInput } from '../components/QuantityInput'
import { useCart } from '../context/CartContext'
import { findProduct, products } from '../data/products'
import { assetUrl } from '../utils/asset'
import { formatCurrency } from '../utils/format'

export function ProductPage() {
  const { id = '' } = useParams()
  const product = findProduct(id)
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()

  useEffect(() => { setQuantity(1); setAdded(false) }, [id])
  if (!product) return <ProductNotFound />

  const handleAdd = () => {
    addItem(product.id, quantity)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 3000)
  }

  return (
    <div className="shell page section">
      <Link className="back-link" to="/collection"><ArrowLeft aria-hidden="true" /> Back to collection</Link>
      <article className="product-detail">
        <div className="product-detail-image"><img src={assetUrl(product.image)} alt={product.imageAlt} width="736" height="820" /></div>
        <div className="product-detail-copy">
          <p className="eyebrow">GOOD HEART · No. {products.indexOf(product) + 1}</p>
          <h1>{product.name}</h1>
          <p className="detail-price">{formatCurrency(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <div className="purchase-controls"><QuantityInput label={`Quantity for ${product.name}`} value={quantity} onChange={setQuantity} /><button className="button button-primary add-button" type="button" onClick={handleAdd}><ShoppingBag aria-hidden="true" /> Add to bag</button></div>
          <p className="microcopy">The shopping bag is a demonstration. No payment will be processed.</p>
          <div className={added ? 'toast is-visible' : 'toast'} role="status" aria-live="polite"><Check aria-hidden="true" /> {quantity} {quantity === 1 ? 'piece' : 'pieces'} added to your bag.</div>
        </div>
      </article>
      <section className="related section" aria-labelledby="related-title"><div className="section-heading"><div><p className="eyebrow">You may also like</p><h2 id="related-title">More from the edit</h2></div></div><ProductGrid items={products.filter((item) => item.id !== product.id).slice(0, 3)} /></section>
    </div>
  )
}

function ProductNotFound() {
  return <div className="shell page section empty-state"><span className="decorative-mark" aria-hidden="true">✦</span><h1>Piece not found</h1><p>This necklace is not part of the current collection.</p><Link className="button button-primary" to="/collection">Browse the collection</Link></div>
}
