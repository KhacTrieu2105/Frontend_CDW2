import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { postApi } from '../api/postApi';
import './LatestPosts.css';

export default function LatestPosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    postApi
      .getPublished()
      .then((res) => {
        const sorted = [...(res.data || [])].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setPosts(sorted.slice(0, 3));
      })
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, []);

  if (!loading && posts.length === 0) return null;

  return (
    <section className="latest-posts-section">
      <div className="latest-posts-header">
        <div>
          <span className="catalog-eyebrow">Góc đọc sách</span>
          <h2 className="carousel-title">Bài viết mới nhất</h2>
        </div>
        <Link to="/goc-doc-sach" className="carousel-see-all">Xem tất cả →</Link>
      </div>

      {loading ? (
        <p className="loading-text">Đang tải bài viết...</p>
      ) : (
        <div className="latest-posts-grid">
          {posts.map((post) => (
            <Link to={`/goc-doc-sach/${post.slug || post.id}`} key={post.id} className="latest-post-card">
              <div className="latest-post-cover">
                {post.coverImageUrl ? (
                  <img src={post.coverImageUrl} alt={post.title} />
                ) : (
                  <div className="latest-post-placeholder">📚</div>
                )}
              </div>
              <div className="latest-post-body">
                <h3>{post.title}</h3>
                {post.summary && <p>{post.summary}</p>}
                <div className="latest-post-meta">
                  {post.author && <span>{post.author}</span>}
                  {post.createdAt && <span>{new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
