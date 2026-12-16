import { useState } from 'react';
import { products } from '../products.js';
import ProductCard from './ProductCard.jsx';

export default function Products({ onEnquire }) {
  const [query, setQuery] = useState('');
  const shown = products.filter((p) => p.title.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <section id="products">
      <div className="product-tools">
        <div className="section-heading">
          <span className="eyebrow">Made for curious minds</span>
          <h2>Tools to turn ideas into action.</h2>
          <p>Everything students and educators need to create, experiment and explore.</p>
        </div>
        <input className="search-input" type="search" placeholder="Search products" aria-label="Search products"
          value={query} onChange={(e) => setQuery(e.target.value)} />
      </div>
      <div className="grid">
        {shown.map((p) => <ProductCard key={p.id} {...p} onEnquire={onEnquire} />)}
      </div>
      {shown.length === 0 && <p className="empty-state">No products match. Try a different word.</p>}
    </section>
  );
}
