import React, { useEffect, useState } from "react";
import { bannerApi } from "../../api/bannerApi";
import { useToast, ToastContainer } from "../../components/Toast";

const emptyForm = {
  title: "",
  imageUrl: "",
  linkUrl: "",
  description: "",
  displayOrder: 0,
  active: true,
};

export default function ManageBanners() {
  const [banners, setBanners] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const { toasts, showToast } = useToast();

  const loadAll = () => {
    bannerApi.getAllBanners().then((res) => setBanners(res.data));
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.imageUrl.trim()) return;
    const payload = { ...form, displayOrder: Number(form.displayOrder) || 0 };
    try {
      if (editingId) {
        await bannerApi.update(editingId, payload);
        showToast("Đã cập nhật banner.");
      } else {
        await bannerApi.create(payload);
        showToast("Đã thêm banner mới.");
      }
      setForm(emptyForm);
      setEditingId(null);
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || "Có lỗi xảy ra.", "error");
    }
  };

  const handleEdit = (banner) => {
    setEditingId(banner.id);
    setForm({ ...banner });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn chắc chắn muốn xóa banner này?")) return;
    try {
      await bannerApi.remove(id);
      showToast("Đã xóa banner.");
      loadAll();
    } catch (err) {
      showToast(err.response?.data?.message || "Lỗi khi xóa.", "error");
    }
  };

  return (
    <div
      className="admin-page"
      style={{ padding: "24px", maxWidth: "1000px", margin: "0 auto" }}
    >
      <ToastContainer toasts={toasts} />

      <div className="admin-page-header" style={{ marginBottom: "24px" }}>
        <h2>{editingId ? "Chỉnh sửa banner" : "Thêm banner mới"}</h2>
      </div>

      <form
        className="admin-card"
        onSubmit={handleSubmit}
        style={{
          padding: "24px",
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
          display: "grid",
          gap: "20px",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          <div className="field-group">
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
              }}
            >
              Tiêu đề
            </label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ddd",
              }}
            />
          </div>
          <div className="field-group">
            <label
              style={{
                display: "block",
                marginBottom: "8px",
                fontWeight: "600",
              }}
            >
              Thứ tự hiển thị
            </label>
            <input
              type="number"
              name="displayOrder"
              value={form.displayOrder}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "6px",
                border: "1px solid #ddd",
              }}
            />
          </div>
        </div>

        <div className="field-group">
          <label
            style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}
          >
            Link ảnh banner
          </label>
          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ddd",
            }}
          />
        </div>

        <div className="field-group">
          <label
            style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}
          >
            Link điều hướng (URL)
          </label>
          <input
            name="linkUrl"
            value={form.linkUrl}
            onChange={handleChange}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ddd",
            }}
          />
        </div>

        <div className="field-group">
          <label
            style={{ display: "block", marginBottom: "8px", fontWeight: "600" }}
          >
            Mô tả
          </label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows="3"
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "6px",
              border: "1px solid #ddd",
            }}
          />
        </div>

        <label
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            cursor: "pointer",
          }}
        >
          <input
            type="checkbox"
            name="active"
            checked={!!form.active}
            onChange={handleChange}
            style={{ width: "18px", height: "18px" }}
          />
          Kích hoạt hiển thị banner này
        </label>

        {form.imageUrl && (
          <div
            style={{
              marginTop: "10px",
              border: "1px solid #eee",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <p
              style={{ margin: "0 0 8px 0", fontSize: "0.9em", color: "#666" }}
            >
              Xem trước:
            </p>
            <img
              src={form.imageUrl}
              alt="preview"
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "6px",
              }}
            />
          </div>
        )}

        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button
            type="submit"
            style={{
              padding: "10px 24px",
              background: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            {editingId ? "Cập nhật" : "Thêm mới"}
          </button>
          {editingId && (
            <button
              type="button"
              onClick={handleCancelEdit}
              style={{
                padding: "10px 24px",
                background: "#6c757d",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Hủy
            </button>
          )}
        </div>
      </form>

      {/* Danh sách Table */}
      <div
        className="admin-card"
        style={{
          marginTop: "30px",
          background: "#fff",
          borderRadius: "12px",
          padding: "20px",
          boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
        }}
      >
        <table
          className="admin-table"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr
              style={{ textAlign: "left", borderBottom: "2px solid #f4f4f4" }}
            >
              <th style={{ padding: "12px" }}>Ảnh</th>
              <th style={{ padding: "12px" }}>Tiêu đề</th>
              <th style={{ padding: "12px" }}>Thứ tự</th>
              <th style={{ padding: "12px" }}>Trạng thái</th>
              <th style={{ padding: "12px" }}>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {banners.map((b) => (
              <tr key={b.id} style={{ borderBottom: "1px solid #f4f4f4" }}>
                <td style={{ padding: "12px" }}>
                  <img
                    src={b.imageUrl}
                    alt={b.title}
                    style={{
                      width: "120px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "6px",
                    }}
                  />
                </td>
                <td style={{ padding: "12px", fontWeight: "500" }}>
                  {b.title}
                </td>
                <td style={{ padding: "12px" }}>{b.displayOrder}</td>
                <td style={{ padding: "12px" }}>
                  <span
                    className={`badge ${b.active ? "badge-success" : "badge-neutral"}`}
                    style={{
                      padding: "4px 8px",
                      borderRadius: "4px",
                      fontSize: "0.85em",
                    }}
                  >
                    {b.active ? "Đang hiện" : "Đang ẩn"}
                  </span>
                </td>
                <td style={{ padding: "12px" }}>
                  <button
                    className="btn-icon"
                    onClick={() => handleEdit(b)}
                    style={{ marginRight: "8px" }}
                  >
                    ✎
                  </button>
                  <button
                    className="btn-icon btn-icon-danger"
                    onClick={() => handleDelete(b.id)}
                  >
                    🗑
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
