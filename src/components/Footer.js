import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to="/goc-doc-sach">Góc đọc sách</Link>
        <Link to="/lien-he">Liên hệ</Link>
      </div>
      <p>© 2026 BookStore - Đồ án Xây dựng Website bán sách theo kiến trúc Microservices</p>
    </footer>
  );
}
