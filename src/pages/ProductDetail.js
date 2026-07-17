import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { productApi } from '../api/productApi';
import { reviewApi } from '../api/reviewApi';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './ProductDetail.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [adding, setAdding] = useState(false);
  const { addToCart } = useCart();
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewError, setReviewError] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);

  const loadReviews = () => {
    setReviewsLoading(true);
    reviewApi.getByProduct(id)
      .then((res) => setReviews(res.data))
      .catch(() => setReviews([]))
      .finally(() => setReviewsLoading(false));
  };

  useEffect(() => {
    productApi.getById(id).then((res) => setProduct(res.data));
    loadReviews();
  }, [id]);

  const myReview = reviews.find((r) => user && r.userId === user.userId);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewError('');
    setReviewSubmitting(true);
    try {
      await reviewApi.add(id, {
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment,
        username: user.username,
      });
      setReviewForm({ rating: 5, comment: '' });
      loadReviews();
      productApi.getById(id).then((res) => setProduct(res.data));
    } catch (e2) {
      setReviewError(e2?.response?.data?.message || 'Không thể gửi đánh giá. Vui lòng thử lại.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  const handleReviewDelete = async (reviewId) => {
    if (!window.confirm('Xóa đánh giá này?')) return;
    try {
      await reviewApi.remove(id, reviewId);
      loadReviews();
      productApi.getById(id).then((res) => setProduct(res.data));
    } catch {
      // bỏ qua
    }
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setError('');
    setAdding(true);
    try {
      await addToCart(product.id, quantity);
      setMessage('Đã thêm vào giỏ hàng!');
      setTimeout(() => setMessage(''), 2200);
    } catch (e) {
      const serverMessage = e?.response?.data?.message || e?.response?.data?.error;
      setError(serverMessage || 'Thêm vào giỏ hàng thất bại. Vui lòng thử lại.');
    } finally {
      setAdding(false);
    }
  };

  if (!product) return <p className="loading-text">Đang tải...</p>;

  const metaRows = [
    { label: 'Tác giả', value: product.author },
    { label: 'Nhà xuất bản', value: product.brandName },
    { label: 'Thể loại', value: product.categoryName },
    { label: 'Năm xuất bản', value: product.publicationYear },
    { label: 'Số trang', value: product.pages },
    { label: 'Ngôn ngữ', value: product.language },
    { label: 'Loại bìa', value: product.coverType },
    { label: 'ISBN', value: product.sku },
  ].filter((r) => r.value);

  return (
    <div className="product-detail-page">
      <div className="pd-breadcrumb">
        <Link to="/">Trang chủ</Link> <span>/</span> <span>{product.name}</span>
      </div>

      <div className="product-detail-main">
        <div className="product-detail-image">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} />
          ) : (
            <div className="placeholder">📖</div>
          )}
        </div>

        <div className="product-detail-info">
          <h1>{product.name}</h1>
          {product.author && <p className="bd-author">của <strong>{product.author}</strong></p>}

          {(product.ratingCount > 0 || product.soldCount > 0) && (
            <div className="product-social-proof" style={{ marginBottom: 8 }}>
              {product.ratingCount > 0 && (
                <span className="product-rating">★ {product.ratingAvg?.toFixed(1)} ({product.ratingCount} đánh giá)</span>
              )}
              {product.soldCount > 0 && <span className="product-sold">Đã bán {product.soldCount}</span>}
            </div>
          )}

          <div className="product-price-row">
            <p className="bd-price">
              {formatPrice(
                product.discountPercent && product.salePrice != null && product.salePrice < product.price
                  ? product.salePrice
                  : product.price
              )}
            </p>
            {product.discountPercent && product.salePrice != null && product.salePrice < product.price && (
              <>
                <span className="product-price-old">{formatPrice(product.price)}</span>
                <span className="badge-discount" style={{ position: 'static' }}>-{product.discountPercent}%</span>
              </>
            )}
          </div>

          {product.ageGroup && <p className="bd-age-group">Độ tuổi phù hợp: <strong>{product.ageGroup}</strong></p>}

          <p className={`bd-stock ${product.stock > 0 ? 'in-stock' : 'out-stock'}`}>
            {product.stock > 0 ? `Còn ${product.stock} cuốn trong kho` : 'Hiện đã hết hàng'}
          </p>

          {product.stock > 0 && (
            <div className="bd-actions">
              <div className="qty-stepper">
                <button type="button" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>−</button>
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Math.min(product.stock, Number(e.target.value))))}
                />
                <button type="button" onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}>+</button>
              </div>
              <button className="btn-add-cart" onClick={handleAddToCart} disabled={adding}>
                {adding ? 'Đang thêm...' : '🛒 Thêm vào giỏ hàng'}
              </button>
            </div>
          )}
          {message && <p className="bd-success">{message}</p>}
          {error && <p className="bd-error">{error}</p>}

          <table className="bd-meta-table">
            <tbody>
              {metaRows.map((r) => (
                <tr key={r.label}>
                  <td>{r.label}</td>
                  <td>{r.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bd-description-block">
        <h3>Giới thiệu nội dung</h3>
        <p className="bd-description">{product.description || 'Chưa có mô tả cho sách này.'}</p>
      </div>

      <div className="bd-reviews-block">
        <h3>Đánh giá từ độc giả {product.ratingCount > 0 && `(${product.ratingCount})`}</h3>

        {product.ratingCount > 0 && (
          <div className="bd-reviews-summary">
            <span className="bd-reviews-avg">★ {product.ratingAvg?.toFixed(1)}</span>
            <span className="bd-reviews-count">trên {product.ratingCount} đánh giá</span>
          </div>
        )}

        {user ? (
          myReview ? (
            <p className="bd-reviews-note">Bạn đã đánh giá sản phẩm này {'★'.repeat(myReview.rating)}.</p>
          ) : (
            <form className="bd-review-form" onSubmit={handleReviewSubmit}>
              <label className="field-label">Chấm điểm của bạn</label>
              <select
                value={reviewForm.rating}
                onChange={(e) => setReviewForm({ ...reviewForm, rating: e.target.value })}
              >
                {[5, 4, 3, 2, 1].map((n) => (
                  <option key={n} value={n}>{'★'.repeat(n)} ({n} sao)</option>
                ))}
              </select>
              <textarea
                rows={3}
                placeholder="Chia sẻ cảm nhận của bạn về cuốn sách này..."
                value={reviewForm.comment}
                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              />
              {reviewError && <p className="bd-error">{reviewError}</p>}
              <button type="submit" className="btn-add-cart" disabled={reviewSubmitting}>
                {reviewSubmitting ? 'Đang gửi...' : 'Gửi đánh giá'}
              </button>
            </form>
          )
        ) : (
          <p className="bd-reviews-note">
            <Link to="/login">Đăng nhập</Link> để viết đánh giá cho sản phẩm này sau khi mua hàng.
          </p>
        )}

        {reviewsLoading ? (
          <p className="loading-text">Đang tải đánh giá...</p>
        ) : reviews.length === 0 ? (
          <p className="bd-reviews-note">Chưa có đánh giá nào cho sản phẩm này. Hãy là người đầu tiên!</p>
        ) : (
          <ul className="bd-review-list">
            {reviews.map((r) => (
              <li key={r.id} className="bd-review-item">
                <div className="bd-review-head">
                  <span className="bd-review-author">{r.username || 'Độc giả'}</span>
                  <span className="bd-review-stars">{'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)}</span>
                  <span className="bd-review-date">{new Date(r.createdAt).toLocaleDateString('vi-VN')}</span>
                  {isAdmin && (
                    <button className="btn-icon btn-icon-danger" onClick={() => handleReviewDelete(r.id)} title="Xóa đánh giá">🗑</button>
                  )}
                </div>
                {r.comment && <p className="bd-review-comment">{r.comment}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
