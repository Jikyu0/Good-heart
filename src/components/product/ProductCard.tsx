import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Product } from '../../types/product'
import { assetUrl } from '../../utils/asset'
import { formatCurrency } from '../../utils/format'

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link className="product-image-wrap" to={`/product/${product.id}`} aria-label={`View ${product.name}`}>
        <img src={assetUrl(product.image)} alt={product.imageAlt} loading="lazy" width="736" height="820" />
        <span className="image-action"><ArrowUpRight aria-hidden="true" /></span>
      </Link>
      <div className="product-card-body">
        <div>
          <h3><Link to={`/product/${product.id}`}>{product.name}</Link></h3>
          <p>{product.description}</p>
        </div>
        <span className="price">{formatCurrency(product.price)}</span>
      </div>
    </article>
  )
}
