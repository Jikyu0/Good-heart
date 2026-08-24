import { ArrowRight, Heart, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ProductGrid } from '../components/product/ProductGrid'
import { products } from '../data/products'
import { assetUrl } from '../utils/asset'

export function HomePage() {
  return (
    <>
      <section className="hero shell-wide" aria-labelledby="hero-title">
        <img src={assetUrl('assets/banner1.png')} alt="GOOD HEART new merchandise artwork with chrome hearts and a pink grid" width="1280" height="800" />
        <div className="hero-copy">
          <p className="eyebrow">The necklace edit · 01</p>
          <h1 id="hero-title">Sweet details,<br /><em>boldly worn.</em></h1>
          <p>A delicate collection shaped by hearts, flowers, butterflies, and the pleasure of dressing for yourself.</p>
          <Link className="button button-primary" to="/collection">Explore the collection <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="intro shell section">
        <p className="eyebrow">GOOD HEART, in a few words</p>
        <h2>Romantic at heart.<br />Modern by instinct.</h2>
        <p className="lead">GOOD HEART brings together expressive necklaces with a soft, playful point of view. Four pieces, each with its own way of catching the light—and attention.</p>
      </section>

      <section className="collection-section shell section" aria-labelledby="new-arrivals-title">
        <div className="section-heading">
          <div><p className="eyebrow">The full edit</p><h2 id="new-arrivals-title">The collection</h2></div>
          <Link className="text-link" to="/collection">View all <ArrowRight aria-hidden="true" /></Link>
        </div>
        <ProductGrid items={products} />
      </section>

      <section className="editorial shell section">
        <div className="editorial-image">
          <img src={assetUrl('assets/banner2.png')} alt="Pastel GOOD HEART Collection Sunshine artwork with butterflies and a rose" loading="lazy" width="1920" height="1080" />
        </div>
        <div className="editorial-copy">
          <Sparkles aria-hidden="true" />
          <p className="eyebrow">Wear it your way</p>
          <h2>Designed around a feeling, not a dress code.</h2>
          <p>Choose the motif that feels like you, then make it part of your everyday rotation. A necklace can be the smallest detail and still set the whole mood.</p>
          <Link className="text-link" to="/collection">Find your piece <ArrowRight aria-hidden="true" /></Link>
        </div>
      </section>

      <section className="care-strip shell section" aria-labelledby="care-title">
        <Heart aria-hidden="true" />
        <div><p className="eyebrow">A little care goes a long way</p><h2 id="care-title">Keep every detail looking lovely.</h2></div>
        <p>Store pieces separately, keep them away from moisture and fragrance, and wipe them gently after wear.</p>
      </section>
    </>
  )
}
