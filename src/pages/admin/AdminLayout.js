import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import './Admin.css';

const navItems = [
  { to: '/admin', label: 'Tổng quan', icon: '📊', end: true },
  { to: '/admin/products', label: 'Quản lý sách', icon: '📚' },
  { to: '/admin/categories', label: 'Thể loại', icon: '🏷️' },
  { to: '/admin/publishers', label: 'Nhà xuất bản', icon: '🏢' },
  { to: '/admin/banners', label: 'Banner', icon: '🖼️' },
  { to: '/admin/posts', label: 'Góc đọc sách', icon: '📝' },
  { to: '/admin/orders', label: 'Đơn hàng', icon: '🧾' },
  { to: '/admin/users', label: 'Người dùng', icon: '👤' },
  { to: '/admin/contacts', label: 'Liên hệ', icon: '✉️' },
];

export default function AdminLayout() {
  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-brand">
          <span className="admin-sidebar-logo">📖</span>
          <div>
            <div className="admin-sidebar-title">BookStore</div>
            <div className="admin-sidebar-subtitle">Trang quản trị</div>
          </div>
        </div>
        <nav className="admin-sidebar-nav">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end}>
              <span className="admin-nav-icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="admin-sidebar-footer">
          <NavLink to="/">← Về trang bán hàng</NavLink>
        </div>
      </aside>
      <div className="admin-content">
        <Outlet />
      </div>
    </div>
  );
}
