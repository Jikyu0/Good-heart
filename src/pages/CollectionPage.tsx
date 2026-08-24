import { Search, SlidersHorizontal } from 'lucide-react'
import { useMemo, useState } from 'react'
import { ProductGrid } from '../components/product/ProductGrid'
import { products } from '../data/products'

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc' | 'name-desc'

export function CollectionPage() {
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<SortOption>('featured')
  const filtered = useMemo(() => {
    const matches = products.filter((product) => product.name.toLowerCase().includes(query.trim().toLowerCase()))
    return [...matches].sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price
      if (sort === 'price-desc') return b.price - a.price
      if (sort === 'name-asc') return a.name.localeCompare(b.name)
      if (sort === 'name-desc') return b.name.localeCompare(a.name)
      return 0
    })
  }, [query, sort])

  return (
    <div className="shell page section">
      <header className="page-header"><p className="eyebrow">Four signatures</p><h1>The collection</h1><p>Explore every GOOD HEART piece and find the detail that feels most like you.</p></header>
      <div className="collection-toolbar">
        <label className="search-field"><span className="sr-only">Search products by name</span><Search aria-hidden="true" /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name" /></label>
        <label className="sort-field"><SlidersHorizontal aria-hidden="true" /><span className="sr-only">Sort products</span><select value={sort} onChange={(event) => setSort(event.target.value as SortOption)}><option value="featured">Featured</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="name-asc">Name: A–Z</option><option value="name-desc">Name: Z–A</option></select></label>
      </div>
      <p className="result-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}</p>
      {filtered.length > 0 ? <ProductGrid items={filtered} /> : <div className="empty-state"><Search aria-hidden="true" /><h2>No pieces found</h2><p>Try a different name or clear your search.</p><button className="button button-secondary" type="button" onClick={() => setQuery('')}>Clear search</button></div>}
    </div>
  )
}
