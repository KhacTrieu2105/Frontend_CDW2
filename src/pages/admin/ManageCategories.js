import React, { useEffect, useState } from 'react';
import { productApi } from '../../api/productApi';
import { useToast, ToastContainer } from '../../components/Toast';

const emptyForm = { name: '', description: '' };

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toasts, showToast } = useToast();

  const loadAll = () => {
    setLoading(true);
    productApi.getCategories().then((res) => setCategories(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { loadAll(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    try {
      if (editingId) {
        await productApi.updateCategory(editingId, form);
        showToast('Đã cập nhật thể loại.');
      } else {
        await productApi.createCategory(form);
        showToast('Đã thêm thể loại mới.');
      }
      setForm(emptyForm);
      setEditingId(null);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.', 'error');
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);
    setForm({ name: category.name || '', description: category.description || '' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Xóa thể loại "${name}"?`)) return;
    try {
      await productApi.deleteCategory(id);
      showToast('Đã xóa thể loại.');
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
          <h2>Thể loại sách</h2>
          <p className="admin-page-sub">{categories.length} thể loại đang được sử dụng</p>
        </div>
      </div>

      <form className="admin-card admin-form" onSubmit={handleSubmit} style={{ gridTemplateColumns: '1fr 1.4fr auto' }}>
        <label className="field">
          <span className="field-label">Tên thể loại</span>
          <input name="name" value={form.name} onChange={handleChange} required placeholder="Văn học, Kỹ năng sống, Kinh tế..." />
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
        ) : categories.length === 0 ? (
          <p className="loading-text">Chưa có thể loại nào.</p>
        ) : (
          <table className="admin-table">
            <thead><tr><th>Tên thể loại</th><th>Mô tả</th><th></th></tr></thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id}>
                  <td className="cell-strong">{c.name}</td>
                  <td>{c.description || '—'}</td>
                  <td>
                    <div className="row-actions">
                      <button className="btn-icon" title="Sửa" onClick={() => handleEdit(c)}>✎</button>
                      <button className="btn-icon btn-icon-danger" title="Xóa" onClick={() => handleDelete(c.id, c.name)}>🗑</button>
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
