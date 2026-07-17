import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { productApi } from '../api/productApi';
import './BestSellerPanel.css';

const RANK_ICON = '🔥';

export default function BestSellerPanel({ categories }) {
  const usableCategories = useMemo(() => (categories || []).slice(0, 8), [categories]);
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  // Chọn tab đầu tiên khi danh mục sẵn sàng
  useEffect(() => {
    if (usableCategories.length > 0 && activeCategoryId === null) {
      setActiveCategoryId(usableCategories[0].id);
    }
  }, [usableCategories, activeCategoryId]);

  useEffect(() => {
    if (activeCategoryId === null) return;
    let cancelled = false;
    setLoading(true);
    productApi
      .filterProducts({ categoryId: activeCategoryId, sort: 'bestseller', size: 4 })
      .then((res) => {
        if (cancelled) return;
        const list = res.data?.content || [];
        setItems(list);
        setSelected(list[0] || null);
      })
      .catch(() => {
        if (!cancelled) {
          setItems([]);
          setSelected(null);
        }
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [activeCategoryId]);

  const formatPrice = (price) =>
    price != null ? new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price) : '';

  if (usableCategories.length === 0) return null;

  const hasSale =
    selected && selected.discountPercent && selected.salePrice != null && selected.salePrice < selected.price;
  const displayPrice = hasSale ? selected.salePrice : selected?.price;

  return (
    <section className="bestseller-panel">
      <div className="bestseller-panel-header">
        <span className="bestseller-panel-icon" aria-hidden="true">{RANK_ICON}</span>
        <h2>Best Sellers</h2>
      </div>

      <div className="bestseller-panel-tabs">
        {usableCategories.map((c) => (
          <button
            key={c.id}
            type="button"
            className={activeCategoryId === c.id ? 'active' : ''}
            onClick={() => setActiveCategoryId(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="bestseller-panel-body">
        <ol className="bestseller-rank-list">
          {loading ? (
            <li className="bestseller-empty">Đang tải...</li>
          ) : items.length === 0 ? (
            <li className="bestseller-empty">Chưa có sách bán chạy trong danh mục này.</li>
          ) : (
            items.map((item, idx) => (
              <li
                key={item.id}
                className={selected?.id === item.id ? 'active' : ''}
                onClick={() => setSelected(item)}
              >
                <span className="bestseller-rank-number">{idx + 1}</span>
                <div className="bestseller-rank-thumb">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt={item.name} />
                  ) : (
                    <div className="bestseller-rank-thumb-placeholder">📖</div>
                  )}
                </div>
                <div className="bestseller-rank-info">
                  <span className="bestseller-rank-badge">🔥 Top {idx + 1}</span>
                  <p className="bestseller-rank-title">{item.name}</p>
                  <span className="bestseller-rank-sold">
                    Đã bán trong tuần {item.soldCount ?? 0}
                  </span>
                </div>
              </li>
            ))
          )}
        </ol>

        <div className="bestseller-detail">
          {selected ? (
            <>
              <div className="bestseller-detail-cover">
                {selected.imageUrl ? (
                  <img src={selected.imageUrl} alt={selected.name} />
                ) : (
                  <div className="bestseller-rank-thumb-placeholder">📖</div>
                )}
              </div>
              <div className="bestseller-detail-info">
                <h3>{selected.name}</h3>
                <div className="bestseller-detail-meta">
                  {selected.author && (
                    <span>
                      Tác giả: <strong>{selected.author}</strong>
                    </span>
                  )}
                  {selected.brandName && (
                    <span>
                      NXB: <strong>{selected.brandName}</strong>
                    </span>
                  )}
                </div>
                <div className="bestseller-detail-price-row">
                  <span className="bestseller-detail-price">{formatPrice(displayPrice)}</span>
                  {hasSale && (
                    <>
                      <span className="bestseller-detail-price-old">{formatPrice(selected.price)}</span>
                      <span className="bestseller-detail-discount">-{selected.discountPercent}%</span>
                    </>
                  )}
                </div>
                <Link to={`/products/${selected.id}`} className="bestseller-detail-cta">
                  🛒 Xem sản phẩm
                </Link>
                {selected.description && (
                  <div className="bestseller-detail-desc">
                    <h4>Mô tả sản phẩm</h4>
                    <p>{selected.description}</p>
                  </div>
                )}
                <div className="bestseller-detail-rating">
                  <span>Đánh giá sản phẩm</span>
                  <strong>{selected.ratingAvg != null ? selected.ratingAvg.toFixed(1) : '0'}/5</strong>
                  <span className="bestseller-detail-rating-count">{selected.ratingCount ?? 0} đánh giá</span>
                </div>
              </div>
            </>
          ) : (
            !loading && <p className="bestseller-empty">Chọn một sách để xem chi tiết.</p>
          )}
        </div>
      </div>
    </section>
  );
}
