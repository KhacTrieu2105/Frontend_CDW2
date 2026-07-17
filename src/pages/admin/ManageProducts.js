import React, { useEffect, useMemo, useState } from 'react';
import { productApi } from '../../api/productApi';
import { useToast, ToastContainer } from '../../components/Toast';

const emptyForm = {
  name: '', sku: '', author: '', description: '', price: '', salePrice: '', stock: '', imageUrl: '',
  publicationYear: '', pages: '', language: 'Tiếng Việt', coverType: 'Bìa mềm', ageGroup: '',
  categoryId: '', brandId: '',
};

const formatPrice = (price) =>
  price == null ? '—' : new Intl.NumberFormat('vi-VN').format(price) + 'đ';

export default function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const { toasts, showToast } = useToast();

  const loadAll = async () => {
    setLoading(true);
    try {
      const [p, c, b] = await Promise.all([
        productApi.getAll(), productApi.getCategories(), productApi.getBrands(),
      ]);
      setProducts(p.data);
      setCategories(c.data);
      setBrands(b.data);
    } catch {
      showToast('Không tải được dữ liệu sách.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []); // eslint-disable-line

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      price: Number(form.price),
      salePrice: form.salePrice ? Number(form.salePrice) : null,
      stock: Number(form.stock) || 0,
      publicationYear: form.publicationYear ? Number(form.publicationYear) : null,
      pages: form.pages ? Number(form.pages) : null,
      categoryId: form.categoryId || null,
      brandId: form.brandId || null,
    };
    try {
      if (editingId) {
        await productApi.update(editingId, payload);
        showToast('Đã cập nhật sách thành công.');
      } else {
        await productApi.create(payload);
        showToast('Đã thêm sách mới thành công.');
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

  const handleEdit = (product) => {
    setEditingId(product.id);
    setFormOpen(true);
    setForm({
      name: product.name, sku: product.sku || '', author: product.author || '',
      description: product.description || '', price: product.price, salePrice: product.salePrice || '',
      stock: product.stock,
      imageUrl: product.imageUrl || '', publicationYear: product.publicationYear || '',
      pages: product.pages || '', language: product.language || 'Tiếng Việt',
      coverType: product.coverType || 'Bìa mềm', ageGroup: product.ageGroup || '',
      categoryId: product.categoryId ? String(product.categoryId) : '',
      brandId: product.brandId ? String(product.brandId) : '',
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

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Xóa sách "${name}"? Hành động này không thể hoàn tác.`)) return;
    try {
      await productApi.remove(id);
      showToast('Đã xóa sách.');
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.', 'error');
    }
  };

  const filtered = useMemo(() => {
    const kw = search.trim().toLowerCase();
    if (!kw) return products;
    return products.filter((p) =>
      p.name?.toLowerCase().includes(kw) ||
      p.author?.toLowerCase().includes(kw) ||
      p.sku?.toLowerCase().includes(kw)
    );
  }, [products, search]);

  const stockBadge = (stock) => {
    if (stock <= 0) return <span className="badge badge-danger">Hết hàng</span>;
    if (stock <= 5) return <span className="badge badge-warn">Sắp hết ({stock})</span>;
    return <span className="badge badge-success">Còn {stock}</span>;
  };

  return (
    <div className="admin-page">
      <ToastContainer toasts={toasts} />
      <div className="admin-page-header">
        <div>
          <h2>Quản lý sách</h2>
          <p className="admin-page-sub">{products.length} đầu sách trong hệ thống</p>
        </div>
        <button className="btn-gold" onClick={handleAddNew}>+ Thêm sách mới</button>
      </div>

      {formOpen && (
        <form className="admin-card admin-form book-form" onSubmit={handleSubmit}>
          <div className="admin-form-title">
            {editingId ? 'Cập nhật thông tin sách' : 'Thêm sách mới'}
          </div>

          <div className="book-form-grid">
            <div className="book-form-cover">
              <label className="field-label">Ảnh bìa</label>
              <div className="cover-preview">
                {form.imageUrl ? (
                  <img src={form.imageUrl} alt="preview" onError={(e) => { e.target.style.display = 'none'; }} />
                ) : (
                  <div className="cover-placeholder">📖</div>
                )}
              </div>
              <input name="imageUrl" placeholder="Dán URL ảnh bìa sách" value={form.imageUrl} onChange={handleChange} />
            </div>

            <div className="book-form-fields">
              <div className="field-row">
                <label className="field">
                  <span className="field-label">Tên sách *</span>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Nhà Giả Kim" />
                </label>
                <label className="field">
                  <span className="field-label">Tác giả</span>
                  <input name="author" value={form.author} onChange={handleChange} placeholder="Paulo Coelho" />
                </label>
              </div>

              <div className="field-row">
                <label className="field">
                  <span className="field-label">Mã ISBN</span>
                  <input name="sku" value={form.sku} onChange={handleChange} placeholder="978-604-xxx-xxx" />
                </label>
                <label className="field">
                  <span className="field-label">Nhà xuất bản</span>
                  <select name="brandId" value={form.brandId} onChange={handleChange}>
                    <option value="">-- Chọn nhà xuất bản --</option>
                    {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
                  </select>
                </label>
              </div>

              <div className="field-row field-row-3">
                <label className="field">
                  <span className="field-label">Giá bán (đ) *</span>
                  <input name="price" type="number" min="0" value={form.price} onChange={handleChange} required />
                </label>
                <label className="field">
                  <span className="field-label">Giá khuyến mãi (đ)</span>
                  <input name="salePrice" type="number" min="0" value={form.salePrice} onChange={handleChange} placeholder="Để trống nếu không giảm giá" />
                </label>
                <label className="field">
                  <span className="field-label">Tồn kho</span>
                  <input name="stock" type="number" min="0" value={form.stock} onChange={handleChange} />
                </label>
                <label className="field">
                  <span className="field-label">Thể loại</span>
                  <select name="categoryId" value={form.categoryId} onChange={handleChange}>
                    <option value="">-- Chọn thể loại --</option>
                    {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </label>
              </div>

              <div className="field-row field-row-4">
                <label className="field">
                  <span className="field-label">Năm XB</span>
                  <input name="publicationYear" type="number" value={form.publicationYear} onChange={handleChange} placeholder="2024" />
                </label>
                <label className="field">
                  <span className="field-label">Số trang</span>
                  <input name="pages" type="number" value={form.pages} onChange={handleChange} placeholder="224" />
                </label>
                <label className="field">
                  <span className="field-label">Ngôn ngữ</span>
                  <input name="language" value={form.language} onChange={handleChange} />
                </label>
                <label className="field">
                  <span className="field-label">Loại bìa</span>
                  <select name="coverType" value={form.coverType} onChange={handleChange}>
                    <option value="Bìa mềm">Bìa mềm</option>
                    <option value="Bìa cứng">Bìa cứng</option>
                    <option value="Ebook">Ebook</option>
                    <option value="Đặc biệt">Đặc biệt</option>
                  </select>
                </label>
                <label className="field">
                  <span className="field-label">Độ tuổi phù hợp</span>
                  <select name="ageGroup" value={form.ageGroup} onChange={handleChange}>
                    <option value="">-- Không giới hạn --</option>
                    <option value="3-6 tuổi">3-6 tuổi</option>
                    <option value="7-12 tuổi">7-12 tuổi</option>
                    <option value="13-17 tuổi">13-17 tuổi</option>
                    <option value="Người lớn">Người lớn</option>
                  </select>
                </label>
              </div>

              <label className="field">
                <span className="field-label">Mô tả / Tóm tắt nội dung</span>
                <textarea name="description" rows={3} value={form.description} onChange={handleChange} placeholder="Giới thiệu ngắn về nội dung cuốn sách..." />
              </label>
            </div>
          </div>

          <div className="admin-form-actions">
            <button type="submit" className="btn-gold" disabled={saving}>
              {saving ? 'Đang lưu...' : editingId ? 'Lưu thay đổi' : 'Thêm sách'}
            </button>
            <button type="button" className="btn-ghost" onClick={handleCancelEdit}>Hủy</button>
          </div>
        </form>
      )}

      <div className="admin-card">
        <div className="table-toolbar">
          <input
            className="search-input"
            placeholder="🔍 Tìm theo tên sách, tác giả hoặc ISBN..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="loading-text">Đang tải danh sách sách...</p>
        ) : filtered.length === 0 ? (
          <p className="loading-text">Không tìm thấy sách phù hợp.</p>
        ) : (
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Sách</th><th>Tác giả</th><th>Thể loại</th><th>Giá</th><th>Tồn kho</th><th></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <div className="cell-book">
                        <div className="cell-thumb">
                          {p.imageUrl ? <img src={p.imageUrl} alt={p.name} /> : <span>📚</span>}
                        </div>
                        <div>
                          <div className="cell-book-title">{p.name}</div>
                          <div className="cell-book-sub">{p.sku || 'Chưa có ISBN'}</div>
                        </div>
                      </div>
                    </td>
                    <td>{p.author || '—'}</td>
                    <td>{p.categoryName ? <span className="badge badge-neutral">{p.categoryName}</span> : '—'}</td>
                    <td className="cell-price">{formatPrice(p.price)}</td>
                    <td>{stockBadge(p.stock)}</td>
                    <td>
                      <div className="row-actions">
                        <button className="btn-icon" title="Sửa" onClick={() => handleEdit(p)}>✎</button>
                        <button className="btn-icon btn-icon-danger" title="Xóa" onClick={() => handleDelete(p.id, p.name)}>🗑</button>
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
