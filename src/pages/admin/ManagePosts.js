import React, { useEffect, useState } from 'react';
import { postApi } from '../../api/postApi';
import { useToast, ToastContainer } from '../../components/Toast';

const emptyForm = {
  title: '', slug: '', summary: '', content: '', coverImageUrl: '', author: '', published: true,
};

export default function ManagePosts() {
  const [posts, setPosts] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const { toasts, showToast } = useToast();

  const loadAll = async () => {
    setLoading(true);
    try {
      const res = await postApi.getAllForAdmin();
      setPosts(res.data);
    } catch {
      showToast('Không tải được danh sách bài viết.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []); // eslint-disable-line

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await postApi.update(editingId, form);
        showToast('Đã cập nhật bài viết.');
      } else {
        await postApi.create(form);
        showToast('Đã đăng bài viết mới.');
      }
      setForm(emptyForm);
      setEditingId(null);
      setFormOpen(false);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.', 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (post) => {
    setEditingId(post.id);
    setFormOpen(true);
    setForm({
      title: post.title, slug: post.slug || '', summary: post.summary || '',
      content: post.content || '', coverImageUrl: post.coverImageUrl || '',
      author: post.author || '', published: post.published,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(true);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
    setFormOpen(false);
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Xóa bài viết "${title}"?`)) return;
    try {
      await postApi.remove(id);
      showToast('Đã xóa bài viết.');
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Có lỗi xảy ra.', 'error');
    }
  };

  return (
    <div className="admin-page">
      <ToastContainer toasts={toasts} />
      <div className="admin-page-header">
        <div>
          <h2>Góc đọc sách - Quản lý bài viết</h2>
          <p className="admin-page-sub">{posts.length} bài viết</p>
        </div>
        <button className="btn-gold" onClick={handleAddNew}>+ Viết bài mới</button>
      </div>

      {formOpen && (
        <form className="admin-card admin-form" onSubmit={handleSubmit}>
          <div className="admin-form-title">{editingId ? 'Cập nhật bài viết' : 'Viết bài mới'}</div>

          <div className="field-row">
            <label className="field">
              <span className="field-label">Tiêu đề *</span>
              <input name="title" value={form.title} onChange={handleChange} required placeholder="10 cuốn sách nên đọc trong năm nay" />
            </label>
            <label className="field">
              <span className="field-label">Đường dẫn (slug)</span>
              <input name="slug" value={form.slug} onChange={handleChange} placeholder="Để trống sẽ tự tạo" />
            </label>
          </div>

          <div className="field-row">
            <label className="field">
              <span className="field-label">Tác giả bài viết</span>
              <input name="author" value={form.author} onChange={handleChange} placeholder="Đội ngũ BookStore" />
            </label>
            <label className="field">
              <span className="field-label">Ảnh bìa (URL)</span>
              <input name="coverImageUrl" value={form.coverImageUrl} onChange={handleChange} placeholder="https://..." />
            </label>
          </div>

          <label className="field">
            <span className="field-label">Mô tả ngắn</span>
            <textarea name="summary" rows={2} value={form.summary} onChange={handleChange} placeholder="Xuất hiện ở danh sách bài viết..." />
          </label>

          <label className="field">
            <span className="field-label">Nội dung bài viết *</span>
            <textarea name="content" rows={8} value={form.content} onChange={handleChange} required placeholder="Nội dung đầy đủ của bài viết..." />
          </label>

          <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
            <input type="checkbox" name="published" checked={!!form.published} onChange={handleChange} style={{ width: 18, height: 18 }} />
            Xuất bản ngay (bỏ chọn để lưu nháp)
          </label>

          <div className="admin-form-actions">
            <button type="submit" className="btn-gold" disabled={saving}>
              {saving ? 'Đang lưu...' : editingId ? 'Lưu thay đổi' : 'Đăng bài'}
            </button>
            <button type="button" className="btn-ghost" onClick={handleCancelEdit}>Hủy</button>
          </div>
        </form>
      )}

      <div className="admin-card">
        {loading ? (
          <p className="loading-text">Đang tải danh sách bài viết...</p>
        ) : posts.length === 0 ? (
          <p className="loading-text">Chưa có bài viết nào.</p>
        ) : (
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr><th>Bài viết</th><th>Tác giả</th><th>Trạng thái</th><th>Ngày đăng</th><th></th></tr>
              </thead>
              <tbody>
                {posts.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="cell-book">
                        <div className="cell-thumb">
                          {p.coverImageUrl ? <img src={p.coverImageUrl} alt={p.title} /> : <span>📝</span>}
                        </div>
                        <div>
                          <div className="cell-book-title">{p.title}</div>
                          <div className="cell-book-sub">/{p.slug}</div>
                        </div>
                      </div>
                    </td>
                    <td>{p.author || '—'}</td>
                    <td>
                      <span className={`badge ${p.published ? 'badge-success' : 'badge-neutral'}`}>
                        {p.published ? 'Đã đăng' : 'Bản nháp'}
                      </span>
                    </td>
                    <td>{new Date(p.createdAt).toLocaleDateString('vi-VN')}</td>
                    <td>
                      <div className="row-actions">
                        <button className="btn-icon" title="Sửa" onClick={() => handleEdit(p)}>✎</button>
                        <button className="btn-icon btn-icon-danger" title="Xóa" onClick={() => handleDelete(p.id, p.title)}>🗑</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
