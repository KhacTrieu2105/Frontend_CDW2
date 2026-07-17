import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { authApi } from '../api/authApi';
import { productApi } from '../api/productApi';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import './Auth.css';
import './Profile.css';

export default function Profile() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') === 'wishlist' ? 'wishlist' : 'info';

  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ fullName: '', phone: '', address: '' });
  const [message, setMessage] = useState('');

  const { wishlistIds, toggleWishlist } = useWishlist();
  const [wishlistProducts, setWishlistProducts] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  useEffect(() => {
    authApi.getProfile().then((res) => {
      setProfile(res.data);
      setForm({
        fullName: res.data.fullName || '',
        phone: res.data.phone || '',
        address: res.data.address || '',
      });
    });
  }, []);

  useEffect(() => {
    if (activeTab !== 'wishlist') return;
    if (wishlistIds.length === 0) {
      setWishlistProducts([]);
      return;
    }
    setWishlistLoading(true);
    Promise.all(wishlistIds.map((id) => productApi.getById(id).then((res) => res.data).catch(() => null)))
      .then((results) => setWishlistProducts(results.filter(Boolean)))
      .finally(() => setWishlistLoading(false));
  }, [activeTab, wishlistIds]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await authApi.updateProfile(form);
    setProfile(res.data);
    setMessage('Cập nhật thông tin thành công!');
    setTimeout(() => setMessage(''), 2000);
  };

  const switchTab = (tab) => setSearchParams(tab === 'wishlist' ? { tab: 'wishlist' } : {});

  if (!profile) return <p className="loading-text">Đang tải...</p>;

  return (
    <div className="profile-page">
      <div className="profile-tabs">
        <button
          className={`profile-tab ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => switchTab('info')}
        >
          👤 Thông tin tài khoản
        </button>
        <button
          className={`profile-tab ${activeTab === 'wishlist' ? 'active' : ''}`}
          onClick={() => switchTab('wishlist')}
        >
          ❤️ Sản phẩm yêu thích {wishlistIds.length > 0 && `(${wishlistIds.length})`}
        </button>
      </div>

      {activeTab === 'info' && (
        <div className="auth-page" style={{ minHeight: 'auto', padding: '24px 0' }}>
          <form className="auth-card profile-card" onSubmit={handleSubmit}>
            <h2>Thông tin tài khoản</h2>
            {message && <div className="profile-success">{message}</div>}
            <label>Tên đăng nhập</label>
            <input value={profile.username} disabled />
            <label>Email</label>
            <input value={profile.email} disabled />
            <label>Họ và tên</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} />
            <label>Số điện thoại</label>
            <input name="phone" value={form.phone} onChange={handleChange} />
            <label>Địa chỉ</label>
            <input name="address" value={form.address} onChange={handleChange} />
            <button type="submit" className="btn-primary">Lưu thay đổi</button>
          </form>
        </div>
      )}

      {activeTab === 'wishlist' && (
        <div className="wishlist-panel">
          {wishlistLoading ? (
            <p className="loading-text">Đang tải danh sách yêu thích...</p>
          ) : wishlistProducts.length === 0 ? (
            <div className="wishlist-empty">
              <p>Bạn chưa có sản phẩm yêu thích nào.</p>
              <Link to="/category" className="btn-primary-sm">Khám phá sản phẩm →</Link>
            </div>
          ) : (
            <div className="product-grid">
              {wishlistProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
