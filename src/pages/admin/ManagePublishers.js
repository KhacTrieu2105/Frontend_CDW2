import React, { useEffect, useState } from 'react';
import { productApi } from '../../api/productApi';
import { useToast, ToastContainer } from '../../components/Toast';

const emptyForm = { name: '', description: '' };

export default function ManagePublishers() {
  const [publishers, setPublishers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toasts, showToast } = useToast();

  const loadAll = () => {
    setLoading(true);
    productApi.getBrands().then((res) => setPublishers(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { loadAll(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    try {
      if (editingId) {
        await productApi.updateBrand(editingId, form);
        showToast('Đã cập nhật nhà xuất bản.');
      } else {
        await productApi.createBrand(form);
        showToast('Đã thêm nhà xuất bản mới.');
      }
      setForm(emptyForm);
      setEditingId(null);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.', 'error');
    }
  };

  const handleEdit = (publisher) => {
    setEditingId(publisher.id);
    setForm({ name: publisher.name || '', description: publisher.description || '' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Xóa nhà xuất bản "${name}"?`)) return;
    try {
      await productApi.deleteBrand(id);
      showToast('Đã xóa nhà xuất bản.');
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.', 'error');
    }
  };

  return (
    <div className="admin-page">
      <ToastContainer toasts={toasts} />
      <div className="admin-page-header">
        <div>
          <h2>Nhà xuất bản</h2>
          <p className="admin-page-sub">{publishers.length} nhà xuất bản trong hệ thống</p>
        </div>
      </div>

      <form className="admin-card admin-form" onSubmit={handleSubmit} style={{ gridTemplateColumns: '1fr 1.4fr auto' }}>
        <label className="field">
          <span className="field-label">Tên nhà xuất bản</span>
          <input name="name" value={form.name} onChange={handleChange} required placeholder="NXB Trẻ, NXB Kim Đồng..." />
        </label>
        <label className="field">
          <span className="field-label">Mô tả</span>
          <input name="description" value={form.description} onChange={handleChange} placeholder="Mô tả ngắn (không bắt buộc)" />
        </label>
        <div className="admin-form-actions" style={{ marginTop: 0 }}>
          <button type="submit" className="btn-gold">{editingId ? 'Cập nhật' : 'Thêm'}</button>
          {editingId && <button type="button" className="btn-ghost" onClick={handleCancelEdit}>Hủy</button>}
        </div>
      </form>

      <div className="admin-card">
        {loading ? (
          <p className="loading-text">Đang tải...</p>
        ) : publishers.length === 0 ? (
          <p className="loading-text">Chưa có nhà xuất bản nào.</p>
        ) : (
          <table className="admin-table">
            <thead><tr><th>Tên nhà xuất bản</th><th>Mô tả</th><th></th></tr></thead>
            <tbody>
              {publishers.map((b) => (
                <tr key={b.id}>
                  <td className="cell-strong">{b.name}</td>
                  <td>{b.description || '—'}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn-icon" title="Sửa" onClick={() => handleEdit(b)}>✎</button>
                      <button className="btn-icon btn-icon-danger" title="Xóa" onClick={() => handleDelete(b.id, b.name)}>🗑</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
