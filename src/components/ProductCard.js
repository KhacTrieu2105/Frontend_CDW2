import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

const HeartIcon = ({ filled }) => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);

const EyeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" stroke="none">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 21 12 17.77 5.82 21 7 14.14l-5-4.87 6.91-1.01L12 2z" />
  </svg>
);

export default function ProductCard({ product, view = 'grid', onQuickView }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const formatPrice = (price) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);

  const hasSale = product.discountPercent && product.salePrice != null && product.salePrice < product.price;
  const displayPrice = hasSale ? product.salePrice : product.price;
  const wished = isWishlisted(product.id);

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView && onQuickView(product);
  };

  return (
    <Link to={`/products/${product.id}`} className={`product-card view-${view}`}>
      <div className="product-cover">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} />
        ) : (
          <div className="product-cover-placeholder">📖</div>
        )}
        {product.stock === 0 && <span className="badge-out-of-stock">Hết hàng</span>}
        {hasSale && <span className="badge-discount">-{product.discountPercent}%</span>}

        <button
          type="button"
          className={`btn-wishlist-heart ${wished ? 'active' : ''}`}
          onClick={handleWishlist}
          title={wished ? 'Bỏ yêu thích' : 'Thêm vào yêu thích'}
        >
          <HeartIcon filled={wished} />
        </button>

        {onQuickView && (
          <button type="button" className="btn-quick-view" onClick={handleQuickView}>
            <EyeIcon /> Xem nhanh
          </button>
        )}
      </div>
      <div className="product-info">
        <h3 className="product-title">{product.name}</h3>
        <p className="product-author">{product.author || 'Đang cập nhật tác giả'}</p>

        {(product.ratingCount > 0 || product.soldCount > 0) && (
          <div className="product-social-proof">
            {product.ratingCount > 0 && (
              <span className="product-rating">
                <StarIcon /> {product.ratingAvg?.toFixed(1)} ({product.ratingCount})
              </span>
            )}
            {product.soldCount > 0 && <span className="product-sold">Đã bán {product.soldCount}</span>}
          </div>
        )}

        <div className="product-price-row">
          <p className="product-price">{formatPrice(displayPrice)}</p>
          {hasSale && <span className="product-price-old">{formatPrice(product.price)}</span>}
        </div>

        {view === 'list' && product.description && (
          <p className="product-desc-preview">{product.description}</p>
        )}
      </div>
    </Link>
  );
}
