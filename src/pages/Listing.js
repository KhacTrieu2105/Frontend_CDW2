import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productApi } from '../api/productApi';
import ProductCard from '../components/ProductCard';
import QuickViewModal from '../components/QuickViewModal';
import './Listing.css';

const SORT_OPTIONS = [
  { value: 'newest', label: 'Mới nhất' },
  { value: 'bestseller', label: 'Bán chạy nhất' },
  { value: 'priceAsc', label: 'Giá thấp đến cao' },
  { value: 'priceDesc', label: 'Giá cao đến thấp' },
  { value: 'ratingDesc', label: 'Đánh giá cao nhất' },
];

const AGE_GROUPS = ['3-6 tuổi', '7-12 tuổi', '13-17 tuổi', 'Người lớn'];
const COVER_TYPES = ['Bìa mềm', 'Bìa cứng', 'Ebook', 'Đặc biệt'];
const PAGE_SIZE = 12;

export default function Listing() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [result, setResult] = useState({ content: [], page: 0, totalPages: 0, totalElements: 0 });
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('grid');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  // --- filter state được đồng bộ 2 chiều với URL để có thể share link / back-forward ---
  const keyword = searchParams.get('keyword') || '';
  const categoryId = searchParams.get('categoryId') || '';
  const brandId = searchParams.get('brandId') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const minRating = searchParams.get('minRating') || '';
  const ageGroup = searchParams.get('ageGroup') || '';
  const coverType = searchParams.get('coverType') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = parseInt(searchParams.get('page') || '0', 10);

  // Ô nhập giá cục bộ (chỉ áp dụng khi bấm "Áp dụng" để tránh gọi API liên tục khi gõ)
  const [priceDraft, setPriceDraft] = useState({ min: minPrice, max: maxPrice });
  useEffect(() => setPriceDraft({ min: minPrice, max: maxPrice }), [minPrice, maxPrice]);

  useEffect(() => {
    productApi.getCategories().then((res) => setCategories(res.data)).catch(() => {});
    productApi.getBrands().then((res) => setBrands(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {
      keyword: keyword || undefined,
      categoryId: categoryId || undefined,
      brandId: brandId || undefined,
      minPrice: minPrice || undefined,
      maxPrice: maxPrice || undefined,
      minRating: minRating || undefined,
      ageGroup: ageGroup || undefined,
      coverType: coverType || undefined,
      sort,
      page,
      size: PAGE_SIZE,
    };
    productApi
      .filterProducts(params)
      .then((res) => setResult(res.data))
      .catch(() => setResult({ content: [], page: 0, totalPages: 0, totalElements: 0 }))
      .finally(() => setLoading(false));
  }, [keyword, categoryId, brandId, minPrice, maxPrice, minRating, ageGroup, coverType, sort, page]);

  const updateParam = (key, value, resetPage = true) => {
    const next = new URLSearchParams(searchParams);
    if (value === '' || value === undefined || value === null) {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    if (resetPage) next.delete('page');
    setSearchParams(next);
  };

  const toggleParam = (key, value) => {
    updateParam(key, searchParams.get(key) === String(value) ? '' : value);
  };

  const applyPriceRange = () => {
    const next = new URLSearchParams(searchParams);
    priceDraft.min ? next.set('minPrice', priceDraft.min) : next.delete('minPrice');
    priceDraft.max ? next.set('maxPrice', priceDraft.max) : next.delete('maxPrice');
    next.delete('page');
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    const next = new URLSearchParams();
    if (keyword) next.set('keyword', keyword);
    setSearchParams(next);
  };

  const activeFilterCount = useMemo(
    () => [categoryId, brandId, minPrice, maxPrice, minRating, ageGroup, coverType].filter(Boolean).length,
    [categoryId, brandId, minPrice, maxPrice, minRating, ageGroup, coverType]
  );

  const goToPage = (p) => {
    updateParam('page', p, false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="listing-page page-fade">
      <div className="listing-header">
        <div>
          <span className="catalog-eyebrow">Luxury Book Collection</span>
          <h1 className="listing-title">
            {keyword ? `Kết quả cho "${keyword}"` : categories.find((c) => String(c.id) === categoryId)?.name || 'Tất cả sản phẩm'}
          </h1>
          <p className="listing-count">{loading ? 'Đang tải...' : `${result.totalElements} sản phẩm`}</p>
        </div>
      </div>

      <div className="listing-body">
        {/* ---- Sidebar Filters ---- */}
        <aside className="listing-sidebar">
          <div className="filter-block">
            <div className="filter-block-header">
              <h3>Bộ lọc</h3>
              {activeFilterCount > 0 && (
                <button className="filter-clear-btn" onClick={clearAllFilters}>
                  Xoá tất cả ({activeFilterCount})
                </button>
              )}
            </div>
          </div>

          <div className="filter-block">
            <h4>Khoảng giá</h4>
            <div className="price-range-inputs">
              <input
                type="number"
                min="0"
                placeholder="Từ"
                value={priceDraft.min}
                onChange={(e) => setPriceDraft((p) => ({ ...p, min: e.target.value }))}
              />
              <span>—</span>
              <input
                type="number"
                min="0"
                placeholder="Đến"
                value={priceDraft.max}
                onChange={(e) => setPriceDraft((p) => ({ ...p, max: e.target.value }))}
              />
            </div>
            <button className="btn-apply-price" onClick={applyPriceRange}>Áp dụng</button>
          </div>

          <div className="filter-block">
            <h4>Đánh giá</h4>
            {[5, 4, 3].map((star) => (
              <label key={star} className="filter-checkbox">
                <input
                  type="radio"
                  name="minRating"
                  checked={minRating === String(star)}
                  onChange={() => toggleParam('minRating', star)}
                />
                <span>{'★'.repeat(star)}{'☆'.repeat(5 - star)} trở lên</span>
              </label>
            ))}
          </div>

          <div className="filter-block">
            <h4>Nhà xuất bản</h4>
            <div className="filter-scroll">
              {brands.map((b) => (
                <label key={b.id} className="filter-checkbox">
                  <input
                    type="checkbox"
                    checked={brandId === String(b.id)}
                    onChange={() => toggleParam('brandId', b.id)}
                  />
                  <span>{b.name}</span>
                </label>
              ))}
              {brands.length === 0 && <p className="filter-empty">Chưa có dữ liệu</p>}
            </div>
          </div>

          <div className="filter-block">
            <h4>Độ tuổi</h4>
            {AGE_GROUPS.map((age) => (
              <label key={age} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={ageGroup === age}
                  onChange={() => toggleParam('ageGroup', age)}
                />
                <span>{age}</span>
              </label>
            ))}
          </div>

          <div className="filter-block">
            <h4>Định dạng</h4>
            {COVER_TYPES.map((ct) => (
              <label key={ct} className="filter-checkbox">
                <input
                  type="checkbox"
                  checked={coverType === ct}
                  onChange={() => toggleParam('coverType', ct)}
                />
                <span>{ct}</span>
              </label>
            ))}
          </div>
        </aside>

        {/* ---- Main listing ---- */}
        <div className="listing-main">
          <div className="listing-toolbar">
            <div className="category-filters listing-cat-chips">
              <button className={!categoryId ? 'active' : ''} onClick={() => updateParam('categoryId', '')}>
                Tất cả
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  className={categoryId === String(c.id) ? 'active' : ''}
                  onClick={() => updateParam('categoryId', String(c.id))}
                >
                  {c.name}
                </button>
              ))}
            </div>

            <div className="listing-toolbar-right">
              <select className="sort-select" value={sort} onChange={(e) => updateParam('sort', e.target.value, false)}>
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>

              <div className="view-toggle">
                <button className={view === 'grid' ? 'active' : ''} onClick={() => setView('grid')} title="Dạng lưới">▦</button>
                <button className={view === 'list' ? 'active' : ''} onClick={() => setView('list')} title="Dạng danh sách">☰</button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="state-message">Đang tải sản phẩm...</div>
          ) : result.content.length === 0 ? (
            <div className="state-message">Không tìm thấy sản phẩm phù hợp bộ lọc.</div>
          ) : (
            <div className={view === 'grid' ? 'product-grid' : 'product-list'}>
              {result.content.map((product) => (
                <ProductCard key={product.id} product={product} view={view} onQuickView={setQuickViewProduct} />
              ))}
            </div>
          )}

          {result.totalPages > 1 && (
            <div className="listing-pagination">
              <button disabled={page <= 0} onClick={() => goToPage(page - 1)}>‹ Trước</button>
              {Array.from({ length: result.totalPages }).map((_, i) => (
                <button key={i} className={i === page ? 'active' : ''} onClick={() => goToPage(i)}>
                  {i + 1}
                </button>
              ))}
              <button disabled={page >= result.totalPages - 1} onClick={() => goToPage(page + 1)}>Sau ›</button>
            </div>
          )}
        </div>
      </div>

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
