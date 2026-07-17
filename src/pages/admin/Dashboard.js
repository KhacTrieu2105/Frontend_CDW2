import React, { useEffect, useState } from 'react';
import { productApi } from '../../api/productApi';
import { userApi } from '../../api/userApi';
import { orderApi } from '../../api/orderApi';

export default function Dashboard() {
  const [stats, setStats] = useState({ products: 0, users: 0, orders: 0, revenue: 0, outOfStock: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([productApi.getAll(), userApi.getAll(), orderApi.getAllOrders()])
      .then(([productsRes, usersRes, ordersRes]) => {
        const orders = ordersRes.data;
        const revenue = orders
          .filter((o) => o.status !== 'CANCELLED')
          .reduce((sum, o) => sum + o.totalAmount, 0);
        const outOfStock = productsRes.data.filter((p) => p.stock <= 0).length;
        setStats({
          products: productsRes.data.length,
          users: usersRes.data.length,
          orders: orders.length,
          revenue,
          outOfStock,
        });
        setRecentOrders(
          [...orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5)
        );
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const formatPrice = (price) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);

  const cards = [
    { label: 'Tổng số đầu sách', value: stats.products, icon: '📚', tone: 'navy' },
    { label: 'Người dùng', value: stats.users, icon: '👤', tone: 'gold' },
    { label: 'Đơn hàng', value: stats.orders, icon: '🧾', tone: 'navy' },
    { label: 'Doanh thu', value: formatPrice(stats.revenue), icon: '💰', tone: 'gold' },
  ];

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>Tổng quan cửa hàng</h2>
          <p className="admin-page-sub">Số liệu cập nhật theo thời gian thực</p>
        </div>
      </div>

      <div className="stat-grid">
        {cards.map((c) => (
          <div className={`stat-card stat-card-${c.tone}`} key={c.label}>
            <div className="stat-icon">{c.icon}</div>
            <div>
              <h4>{c.label}</h4>
              <div className="stat-value">{loading ? '—' : c.value}</div>
            </div>
          </div>
        ))}
      </div>

      {stats.outOfStock > 0 && (
        <div className="admin-alert">
          ⚠️ Có <strong>{stats.outOfStock}</strong> đầu sách đang hết hàng, cần nhập thêm.
        </div>
      )}

      <div className="admin-card">
        <div className="admin-card-title">Đơn hàng gần đây</div>
        {loading ? (
          <p className="loading-text">Đang tải...</p>
        ) : recentOrders.length === 0 ? (
          <p className="loading-text">Chưa có đơn hàng nào.</p>
        ) : (
          <table className="admin-table">
            <thead><tr><th>Mã đơn</th><th>Người nhận</th><th>Trạng thái</th><th>Tổng tiền</th></tr></thead>
            <tbody>
              {recentOrders.map((o) => (
                <tr key={o.id}>
                  <td className="cell-strong">#{o.id}</td>
                  <td>{o.receiverName || '—'}</td>
                  <td><span className="badge badge-neutral">{o.status}</span></td>
                  <td className="cell-price">{formatPrice(o.totalAmount)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
