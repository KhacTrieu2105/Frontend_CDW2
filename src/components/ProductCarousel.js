import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';
import './ProductCarousel.css';

export default function ProductCarousel({ title, subtitle, products, seeAllHref }) {
  const trackRef = useRef(null);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  if (!products || products.length === 0) return null;

  const scrollByAmount = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: dir * track.clientWidth * 0.85, behavior: 'smooth' });
  };

  return (
    <section className="carousel-section">
      <div className="carousel-header">
        <div>
          <h2 className="carousel-title">{title}</h2>
          {subtitle && <p className="carousel-subtitle">{subtitle}</p>}
        </div>
        <div className="carousel-controls">
          {seeAllHref && <Link to={seeAllHref} className="carousel-see-all">Xem tất cả →</Link>}
          <button type="button" className="carousel-arrow" onClick={() => scrollByAmount(-1)} aria-label="Trước">‹</button>
          <button type="button" className="carousel-arrow" onClick={() => scrollByAmount(1)} aria-label="Sau">›</button>
        </div>
      </div>

      <div className="carousel-track" ref={trackRef}>
        {products.map((p) => (
          <div className="carousel-item" key={p.id}>
            <ProductCard product={p} onQuickView={setQuickViewProduct} />
          </div>
        ))}
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </section>
  );
}
