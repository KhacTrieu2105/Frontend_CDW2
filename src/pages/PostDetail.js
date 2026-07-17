import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { postApi } from '../api/postApi';
import './ReadingCorner.css';

export default function PostDetail() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const isNumeric = /^\d+$/.test(slug);
    const request = isNumeric ? postApi.getById(slug) : postApi.getBySlug(slug);
    request
      .then((res) => setPost(res.data))
      .catch(() => setNotFound(true));
  }, [slug]);

  if (notFound) {
    return (
      <div className="reading-corner-page page-fade">
        <p className="state-message">Không tìm thấy bài viết này.</p>
        <Link to="/goc-doc-sach" className="btn-ghost-sm">← Quay lại Góc đọc sách</Link>
      </div>
    );
  }

  if (!post) return <p className="loading-text">Đang tải bài viết...</p>;

  return (
    <div className="post-detail-page page-fade">
      <div className="pd-breadcrumb">
        <Link to="/goc-doc-sach">Góc đọc sách</Link> <span>/</span> <span>{post.title}</span>
      </div>

      {post.coverImageUrl && (
        <div className="post-detail-cover">
          <img src={post.coverImageUrl} alt={post.title} />
        </div>
      )}

      <h1>{post.title}</h1>
      <div className="post-detail-meta">
        {post.author && <span>Bởi {post.author}</span>}
        <span>{new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>
      </div>

      <div className="post-detail-content">
        {post.content.split('\n').map((para, i) => para.trim() && <p key={i}>{para}</p>)}
      </div>
    </div>
  );
}
