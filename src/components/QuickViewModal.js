import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './QuickViewModal.css';

export default function QuickViewModal({ product, onClose }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!product) return null;

  const formatPrice = (price) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);

  const hasSale = product.discountPercent && product.salePrice != null && product.salePrice < product.price;
  const displayPrice = hasSale ? product.salePrice : product.price;

  const handleAddToCart = async () => {
    if (!user) {
      onClose();
      navigate('/login');
      return;
    }
    try {
      await addToCart(product.id, 1);
      onClose();
    } catch (e) {
      // lỗi sẽ được axios interceptor / trang giỏ hàng xử lý
    }
  };

  return (
    <div className="quickview-overlay" onClick={onClose}>
      <div className="quickview-modal" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="quickview-close" onClick={onClose}>×</button>

        <div className="quickview-body">
          <div className="quickview-cover">
            {product.imageUrl ? (
              <img src={product.imageUrl} alt={product.name} />
            ) : (
              <div className="product-cover-placeholder">📖</div>
            )}
            {hasSale && <span className="badge-discount">-{product.discountPercent}%</span>}
          </div>

          <div className="quickview-info">
            <h2>{product.name}</h2>
            <p className="quickview-author">{product.author || 'Đang cập nhật tác giả'}</p>

            {(product.ratingCount > 0 || product.soldCount > 0) && (
              <div className="product-social-proof" style={{ marginBottom: 14 }}>
                {product.ratingCount > 0 && (
                  <span className="product-rating">★ {product.ratingAvg?.toFixed(1)} ({product.ratingCount} đánh giá)</span>
                )}
                {product.soldCount > 0 && <span className="product-sold">Đã bán {product.soldCount}</span>}
              </div>
            )}

            <div className="product-price-row" style={{ marginBottom: 14 }}>
              <p className="product-price" style={{ fontSize: '1.4rem' }}>{formatPrice(displayPrice)}</p>
              {hasSale && <span className="product-price-old">{formatPrice(product.price)}</span>}
            </div>

            <ul className="quickview-meta">
              {product.coverType && <li><strong>Định dạng:</strong> {product.coverType}</li>}
              {product.publicationYear && <li><strong>Năm XB:</strong> {product.publicationYear}</li>}
              {product.pages && <li><strong>Số trang:</strong> {product.pages}</li>}
              {product.language && <li><strong>Ngôn ngữ:</strong> {product.language}</li>}
              {product.ageGroup && <li><strong>Độ tuổi:</strong> {product.ageGroup}</li>}
              <li>
                <strong>Tình trạng:</strong>{' '}
                {product.stock > 0 ? <span className="in-stock">Còn hàng ({product.stock})</span> : <span className="out-stock">Hết hàng</span>}
              </li>
            </ul>

            {product.description && (
              <p className="quickview-desc">{product.description}</p>
            )}

            <div className="quickview-actions">
              <button
                type="button"
                className="btn-primary-sm"
                disabled={product.stock === 0}
                onClick={handleAddToCart}
              >
                {product.stock === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
              </button>
              <Link to={`/products/${product.id}`} className="btn-ghost-sm" onClick={onClose}>
                Xem chi tiết đầy đủ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
