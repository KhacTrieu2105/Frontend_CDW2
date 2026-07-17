import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

export default function Cart() {
  const { cart, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();

  const formatPrice = (price) =>
    new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);

  if (!cart.items || cart.items.length === 0) {
    return (
      <div className="cart-page page-fade cart-page-empty">
        <div className="empty-cart-card">
          <span className="cart-eyebrow">Shopping Bag</span>
          <h2>Giỏ hàng của bạn</h2>
          <p className="empty-cart">Giỏ hàng đang trống. Hãy chọn thêm vài cuốn sách yêu thích để bắt đầu đơn hàng.</p>
          <Link to="/" className="btn-primary-inline">Tiếp tục mua sắm</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-fade">
      <div className="cart-hero">
        <span className="cart-eyebrow">Luxury Shopping Bag</span>
        <h2>Giỏ hàng của bạn</h2>
        <p>Kiểm tra lại sản phẩm, số lượng và hoàn tất thanh toán.</p>
      </div>

      <div className="cart-layout">
        <div className="cart-list-panel">
          <div className="cart-list-header">
            <span>Sản phẩm</span>
            <span>Số lượng</span>
            <span>Tạm tính</span>
          </div>

          <div className="cart-list">
            {cart.items.map((item) => (
              <div className="cart-item" key={item.productId}>
                <div className="cart-item-product">
                  <div className="cart-item-image">
                    {item.imageUrl ? <img src={item.imageUrl} alt={item.name} /> : <div className="placeholder">📖</div>}
                  </div>
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    {item.author && <p className="cart-item-variant">{item.author}</p>}
                    <p>{formatPrice(item.price)}</p>
                  </div>
                </div>

                <div className="cart-item-qty">
                  <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} aria-label="Giảm số lượng">−</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} aria-label="Tăng số lượng">+</button>
                </div>

                <div className="cart-item-total">{formatPrice(item.price * item.quantity)}</div>
                <button className="cart-item-remove" onClick={() => removeItem(item.productId)} aria-label="Xóa sản phẩm">✕</button>
              </div>
            ))}
          </div>
        </div>

        <aside className="cart-summary">
          <span className="summary-label">Tóm tắt đơn hàng</span>
          <div className="cart-summary-row">
            <span>Số sản phẩm</span>
            <strong>{cart.totalItems}</strong>
          </div>
          <div className="cart-summary-row">
            <span>Tạm tính</span>
            <strong>{formatPrice(cart.totalAmount)}</strong>
          </div>
          <div className="cart-summary-divider" />
          <div className="cart-summary-row cart-summary-total">
            <span>Tổng cộng</span>
            <span className="cart-total-amount">{formatPrice(cart.totalAmount)}</span>
          </div>
          <button className="btn-checkout" onClick={() => navigate('/checkout')}>Tiến hành thanh toán</button>
          <Link to="/" className="continue-shopping">Tiếp tục mua sắm</Link>
        </aside>
      </div>
    </div>
  );
}
