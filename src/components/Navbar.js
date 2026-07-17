import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { productApi } from '../api/productApi';
import './Navbar.css';

const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
  </svg>
);

const CartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="9" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.5 3h2l2.68 12.39a2 2 0 0 0 2 1.61h8.64a2 2 0 0 0 2-1.61L22 7H6" />
  </svg>
);

const OrdersIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <path d="M14 2v6h6" />
    <path d="M8 13h8M8 17h8" />
  </svg>
);

const ShieldIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2 3 6v6c0 5 4 8 9 10 5-2 9-5 9-10V6z" />
  </svg>
);

const LogoutIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    <path d="M16 17l5-5-5-5" />
    <path d="M21 12H9" />
  </svg>
);

const BookLogo = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
  </svg>
);

const SearchIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { cart } = useCart();
  const { wishlistIds } = useWishlist();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearchKeyword(params.get('keyword') || '');
  }, [location.search]);

  useEffect(() => {
    productApi.getCategories().then((res) => setCategories(res.data)).catch(() => {});
  }, []);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/login');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const keyword = searchKeyword.trim();
    if (keyword) {
      navigate(`/category?keyword=${encodeURIComponent(keyword)}`);
    } else {
      navigate('/category');
    }
  };

  const initial = user?.username ? user.username.charAt(0).toUpperCase() : '';

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand" onClick={() => setMenuOpen(false)}>
          <span className="navbar-brand-icon"><BookLogo /></span>
          <span className="navbar-brand-text">BookStore</span>
        </Link>

        <nav className="navbar-links">
          <Link to="/">Trang chủ</Link>

          <div
            className="navbar-megamenu-wrap"
            onMouseEnter={() => setCategoryMenuOpen(true)}
            onMouseLeave={() => setCategoryMenuOpen(false)}
          >
            <Link to="/category">Danh mục</Link>
            {categoryMenuOpen && categories.length > 0 && (
              <div className="navbar-megamenu">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    to={`/category?categoryId=${c.id}`}
                    onClick={() => setCategoryMenuOpen(false)}
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/goc-doc-sach">Góc đọc sách</Link>
          <Link to="/lien-he">Liên hệ</Link>

          {isAdmin && (
            <Link to="/admin" className="navbar-link-admin">
              <ShieldIcon />
              Quản trị
            </Link>
          )}
        </nav>

        <form className="navbar-search" onSubmit={handleSearch}>
          <span className="navbar-search-icon"><SearchIcon /></span>
          <input
            type="text"
            value={searchKeyword}
            onChange={(e) => setSearchKeyword(e.target.value)}
            placeholder="Tìm sách, tác giả, thể loại..."
            aria-label="Tìm kiếm sách"
          />
          <button type="submit">Tìm</button>
        </form>

        <div className="navbar-actions">
          {user ? (
            <>
              <Link to="/profile?tab=wishlist" className="nav-icon-btn" title="Yêu thích">
                <HeartIcon />
                <span className="nav-icon-label">Yêu thích</span>
                {wishlistIds.length > 0 && <span className="cart-badge">{wishlistIds.length}</span>}
              </Link>
              <Link to="/cart" className="nav-icon-btn" title="Giỏ hàng">
                <CartIcon />
                <span className="nav-icon-label">Giỏ hàng</span>
                {cart.totalItems > 0 && <span className="cart-badge">{cart.totalItems}</span>}
              </Link>
              <Link to="/orders" className="nav-icon-btn" title="Đơn hàng">
                <OrdersIcon />
                <span className="nav-icon-label">Đơn hàng</span>
              </Link>

              <div className="navbar-divider" />

              <div className="navbar-user" onClick={() => setMenuOpen((v) => !v)}>
                <span className="user-avatar">{initial}</span>
                <span className="user-name">{user.username}</span>
                <svg className={`chevron ${menuOpen ? 'open' : ''}`} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>

                {menuOpen && (
                  <div className="user-dropdown" onClick={(e) => e.stopPropagation()}>
                    <Link to="/profile" onClick={() => setMenuOpen(false)}>Tài khoản của tôi</Link>
                    <Link to="/orders" onClick={() => setMenuOpen(false)}>Đơn hàng</Link>
                    <button className="dropdown-logout" onClick={handleLogout}>
                      <LogoutIcon />
                      Đăng xuất
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost-sm">Đăng nhập</Link>
              <Link to="/register" className="btn-primary-sm">Đăng ký</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
