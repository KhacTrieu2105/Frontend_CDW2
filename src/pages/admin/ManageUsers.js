import React, { useEffect, useState } from 'react';
import { userApi } from '../../api/userApi';
import { useToast, ToastContainer } from '../../components/Toast';

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const { toasts, showToast } = useToast();

  const loadUsers = () => userApi.getAll().then((res) => setUsers(res.data)).finally(() => setLoading(false));

  useEffect(() => { loadUsers(); }, []);

  const handleDelete = async (id, username) => {
    if (!window.confirm(`Xóa người dùng "${username}"?`)) return;
    try {
      await userApi.remove(id);
      showToast('Đã xóa người dùng.');
      loadUsers();
    } catch (err) {
      showToast(err.response?.data?.message || 'Có lỗi xảy ra, vui lòng thử lại.', 'error');
    }
  };

  return (
    <div className="admin-page">
      <ToastContainer toasts={toasts} />
      <div className="admin-page-header">
        <div>
          <h2>Quản lý người dùng</h2>
          <p className="admin-page-sub">{users.length} người dùng đã đăng ký</p>
        </div>
      </div>
      <div className="admin-card">
        {loading ? (
          <p className="loading-text">Đang tải...</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr><th>Username</th><th>Email</th><th>Họ tên</th><th>Vai trò</th><th></th></tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td className="cell-strong">{u.username}</td>
                  <td>{u.email}</td>
                  <td>{u.fullName || '—'}</td>
                  <td><span className={`badge ${u.role === 'ADMIN' ? 'badge-gold' : 'badge-neutral'}`}>{u.role}</span></td>
                  <td>
                    {u.role !== 'ADMIN' && (
                      <button className="btn-icon btn-icon-danger" title="Xóa" onClick={() => handleDelete(u.id, u.username)}>🗑</button>
                    )}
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
