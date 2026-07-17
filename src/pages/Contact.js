import React, { useState } from 'react';
import { contactApi } from '../api/contactApi';
import { useAuth } from '../context/AuthContext';
import './Contact.css';

const emptyForm = { name: '', email: '', phone: '', subject: '', message: '' };

export default function Contact() {
  const { user } = useAuth();
  const [form, setForm] = useState({
    ...emptyForm,
    name: user?.username || '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSending(true);
    try {
      await contactApi.submit(form);
      setSent(true);
      setForm(emptyForm);
    } catch (err) {
      setError(err?.response?.data?.message || 'Gửi liên hệ thất bại. Vui lòng thử lại.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="contact-page page-fade">
      <div className="contact-hero">
        <span className="catalog-eyebrow">Chúng tôi luôn lắng nghe</span>
        <h1>Liên hệ với BookStore</h1>
        <p>Có câu hỏi về đơn hàng, sách hoặc góp ý cho chúng tôi? Gửi thông tin bên dưới, đội ngũ sẽ phản hồi sớm nhất.</p>
      </div>

      <div className="contact-grid">
        <div className="contact-info-card">
          <h3>Thông tin liên hệ</h3>
          <p>📍 123 Nguyễn Huệ, Quận 1, TP. Hồ Chí Minh</p>
          <p>📞 1900 6868</p>
          <p>✉️ support@bookstore.vn</p>
          <p>🕐 8:00 - 21:00, Thứ 2 - Chủ nhật</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="contact-success">
              ✅ Cảm ơn bạn! Chúng tôi đã nhận được liên hệ và sẽ phản hồi sớm nhất.
            </div>
          ) : (
            <>
              <div className="field-row">
                <label className="field">
                  <span className="field-label">Họ và tên *</span>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Nguyễn Văn A" />
                </label>
                <label className="field">
                  <span className="field-label">Email *</span>
                  <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="ban@email.com" />
                </label>
              </div>
              <div className="field-row">
                <label className="field">
                  <span className="field-label">Số điện thoại</span>
                  <input name="phone" value={form.phone} onChange={handleChange} placeholder="09xx xxx xxx" />
                </label>
                <label className="field">
                  <span className="field-label">Chủ đề</span>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="Hỏi về đơn hàng..." />
                </label>
              </div>
              <label className="field">
                <span className="field-label">Nội dung *</span>
                <textarea name="message" rows={5} value={form.message} onChange={handleChange} required placeholder="Nội dung bạn muốn gửi đến chúng tôi..." />
              </label>
              {error && <p className="bd-error">{error}</p>}
              <button type="submit" className="btn-gold" disabled={sending}>
                {sending ? 'Đang gửi...' : 'Gửi liên hệ'}
              </button>
            </>
          )}
        </form>
      </div>
    </div>
  );
}
