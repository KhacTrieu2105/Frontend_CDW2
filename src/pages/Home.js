import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { productApi } from "../api/productApi";
import ProductCard from "../components/ProductCard";
import BannerSlider from "../components/BannerSlider";
import ProductCarousel from "../components/ProductCarousel";
import QuickViewModal from "../components/QuickViewModal";
import BestSellerPanel from "../components/BestSellerPanel";
import LatestPosts from "../components/LatestPosts";
import "./Home.css";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [onSale, setOnSale] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(true);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const keyword = searchParams.get("keyword") || "";
  const categoryId = searchParams.get("categoryId") || "";

  const loadProducts = async (params = {}) => {
    setLoading(true);
    try {
      const res = await productApi.getAll(params);
      setProducts(res.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    productApi
      .getCategories()
      .then((res) => setCategories(res.data))
      .catch(() => {});

    productApi.getNewArrivals().then((res) => setNewArrivals(res.data)).catch(() => {});
    productApi.getTopRated().then((res) => setTopRated(res.data)).catch(() => {});
    productApi.getOnSale().then((res) => setOnSale(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    loadProducts({
      keyword: keyword || undefined,
      categoryId: categoryId || undefined,
    });
  }, [keyword, categoryId]);

  const handleCategoryClick = (id) => {
    const nextParams = {};
    if (keyword) nextParams.keyword = keyword;
    if (id) nextParams.categoryId = id;
    setSearchParams(nextParams);
  };

  return (
    <div className="home-page page-fade">
      <div className="banner-wrapper">
        <BannerSlider />
      </div>

      <div className="container" style={{ maxWidth: 1240, margin: '0 auto', padding: '0 20px' }}>
        {onSale.length > 0 && (
          <ProductCarousel
            title="Đang giảm giá"
            subtitle="Ưu đãi thật, cập nhật bởi quản trị viên"
            products={onSale}
            seeAllHref="/category?sort=priceAsc"
          />
        )}
        <BestSellerPanel categories={categories} />
        <ProductCarousel
          title="Sách mới phát hành"
          subtitle="Cập nhật những đầu sách mới nhất"
          products={newArrivals}
          seeAllHref="/category?sort=newest"
        />
        <ProductCarousel
          title="Đánh giá cao nhất"
          subtitle="Gợi ý dành riêng cho bạn"
          products={topRated}
          seeAllHref="/category?sort=ratingDesc"
        />
      </div>

      <section className="catalog-section container">
        <div className="catalog-header">
          <div>
            <span className="catalog-eyebrow">Luxury Book Collection</span>
            <h2 className="catalog-title">Khám phá sản phẩm</h2>
            {keyword && (
              <p className="catalog-subtitle">
                Kết quả tìm kiếm cho <strong>“{keyword}”</strong>
              </p>
            )}
          </div>
          <span className="catalog-count">{products.length} sản phẩm</span>
        </div>

        <div className="category-filters">
          <button
            className={!categoryId ? "active" : ""}
            onClick={() => handleCategoryClick("")}
          >
            Tất cả
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              className={categoryId === String(c.id) ? "active" : ""}
              onClick={() => handleCategoryClick(String(c.id))}
            >
              {c.name}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="state-message">Đang tải sản phẩm...</div>
        ) : products.length === 0 ? (
          <div className="state-message">Không tìm thấy sản phẩm nào.</div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
            ))}
          </div>
        )}

        <div className="catalog-see-all">
          <Link to="/category" className="btn-ghost-sm">Xem toàn bộ danh mục sản phẩm →</Link>
        </div>
      </section>

      <LatestPosts />

      <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
    </div>
  );
}
