import React, { useEffect, useState } from 'react';
import { orderApi } from '../../api/orderApi';

const STATUS_OPTIONS = ['PENDING', 'CONFIRMED', 'SHIPPING', 'COMPLETED', 'CANCELLED'];

export default function ManageOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = () => orderApi.getAllOrders().then((res) => setOrders(res.data)).finally(() => setLoading(false));

  useEffect(() => { loadOrders(); }, []);

  const handleStatusChange = async (orderId, status) => {
    await orderApi.updateStatus(orderId, status);
    loadOrders();
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <h2>Quản lý đơn hàng</h2>
          <p className="admin-page-sub">{orders.length} đơn hàng</p>
        </div>
      </div>
      <div className="admin-card">
        {loading ? (
          <p className="loading-text">Đang tải...</p>
        ) : orders.length === 0 ? (
          <p className="loading-text">Chưa có đơn hàng nào.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr><th>Mã ĐH</th><th>Khách hàng</th><th>Tổng tiền</th><th>Thanh toán</th><th>Trạng thái</th><th>Ngày đặt</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="cell-strong">#{o.id}</td>
                  <td>{o.receiverName}<br /><small style={{ color: 'var(--ink-400)' }}>{o.receiverPhone}</small></td>
                  <td className="cell-price">{formatPrice(o.totalAmount)}</td>
                  <td>{o.paymentMethod}</td>
                  <td>
                    <select className="status-select" value={o.status} onChange={(e) => handleStatusChange(o.id, e.target.value)}>
                      {STATUS_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleDateString('vi-VN')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
