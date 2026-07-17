import React, { useEffect, useState } from 'react';
import { contactApi } from '../../api/contactApi';
import { useToast, ToastContainer } from '../../components/Toast';

export default function ManageContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toasts, showToast } = useToast();

  const loadAll = async () => {
    setLoading(true);
    try {
      const res = await contactApi.getAll();
      setContacts(res.data);
    } catch {
      showToast('Không tải được danh sách liên hệ.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []); // eslint-disable-line

  const handleResolve = async (id) => {
    try {
      await contactApi.updateStatus(id, 'RESOLVED');
      showToast('Đã đánh dấu là đã xử lý.');
      loadAll();
    } catch {
      showToast('Có lỗi xảy ra.', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Xóa liên hệ này?')) return;
    try {
      await contactApi.remove(id);
      showToast('Đã xóa liên hệ.');
      loadAll();
    } catch {
      showToast('Có lỗi xảy ra.', 'error');
    }
  };

  return (
    <div className="admin-page">
      <ToastContainer toasts={toasts} />
      <div className="admin-page-header">
        <div>
          <h2>Liên hệ từ khách hàng</h2>
          <p className="admin-page-sub">{contacts.length} liên hệ</p>
        </div>
      </div>

      <div className="admin-card">
        {loading ? (
          <p className="loading-text">Đang tải danh sách liên hệ...</p>
        ) : contacts.length === 0 ? (
          <p className="loading-text">Chưa có liên hệ nào từ khách hàng.</p>
        ) : (
          <div className="table-scroll">
            <table className="admin-table">
              <thead>
                <tr><th>Khách hàng</th><th>Chủ đề / Nội dung</th><th>Trạng thái</th><th>Ngày gửi</th><th></th></tr>
              </thead>
              <tbody>
                {contacts.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="cell-book-title">{c.name}</div>
                      <div className="cell-book-sub">{c.email}{c.phone ? ` · ${c.phone}` : ''}</div>
                    </td>
                    <td style={{ maxWidth: 340 }}>
                      {c.subject && <div className="cell-book-title">{c.subject}</div>}
                      <div className="cell-book-sub" style={{ whiteSpace: 'pre-line' }}>{c.message}</div>
                    </td>
                    <td>
                      <span className={`badge ${c.status === 'RESOLVED' ? 'badge-success' : 'badge-warn'}`}>
                        {c.status === 'RESOLVED' ? 'Đã xử lý' : 'Mới'}
                      </span>
                    </td>
                    <td>{new Date(c.createdAt).toLocaleDateString('vi-VN')}</td>
                    <td>
                      <div className="row-actions">
                        {c.status !== 'RESOLVED' && (
                          <button className="btn-icon" title="Đánh dấu đã xử lý" onClick={() => handleResolve(c.id)}>✔</button>
                        )}
                        <button className="btn-icon btn-icon-danger" title="Xóa" onClick={() => handleDelete(c.id)}>🗑</button>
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
