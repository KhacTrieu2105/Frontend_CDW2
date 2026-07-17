import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postApi } from '../api/postApi';
import './ReadingCorner.css';

export default function ReadingCorner() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    postApi.getPublished()
      .then((res) => setPosts(res.data))
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="reading-corner-page page-fade">
      <div className="reading-corner-hero">
        <span className="catalog-eyebrow">Dành cho người yêu sách</span>
        <h1>Góc đọc sách</h1>
        <p>Cảm nhận, review và những câu chuyện xoay quanh từng trang sách - chia sẻ bởi đội ngũ BookStore.</p>
      </div>

      {loading ? (
        <p className="loading-text">Đang tải bài viết...</p>
      ) : posts.length === 0 ? (
        <p className="state-message">Chưa có bài viết nào. Hãy quay lại sau nhé!</p>
      ) : (
        <div className="post-grid">
          {posts.map((post) => (
            <Link to={`/goc-doc-sach/${post.slug || post.id}`} key={post.id} className="post-card">
              <div className="post-card-cover">
                {post.coverImageUrl ? (
                  <img src={post.coverImageUrl} alt={post.title} />
                ) : (
                  <div className="post-card-placeholder">📚</div>
                )}
              </div>
              <div className="post-card-body">
                <h3>{post.title}</h3>
                {post.summary && <p>{post.summary}</p>}
                <div className="post-card-meta">
                  {post.author && <span>{post.author}</span>}
                  <span>{new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
