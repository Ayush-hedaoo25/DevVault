import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiHeart, FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useAuth } from '../hooks/useAuth';
import { timeAgo, calculateReadingTime } from '../utils/helpers';
import ArticleForm from '../components/articles/ArticleForm';
import CommentSection from '../components/comments/CommentSection';
import Avatar from '../components/common/Avatar';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const CATEGORY_GRADIENTS = {
  Tutorial: 'linear-gradient(135deg, #06b6d4, #3178c6)',
  Opinion: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
  News: 'linear-gradient(135deg, #f59e0b, #f97316)',
  Reference: 'linear-gradient(135deg, #10b981, #06b6d4)',
  Showcase: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
};

const MarkdownComponents = {
  code({ node, inline, className, children, ...props }) {
    const match = /language-(\w+)/.exec(className || '');
    const lang = match ? match[1] : '';
    if (!inline && lang) {
      return (
        <SyntaxHighlighter
          style={oneDark}
          language={lang}
          showLineNumbers
          customStyle={{ borderRadius: '8px', fontSize: '0.875rem' }}
          {...props}
        >
          {String(children).replace(/\n$/, '')}
        </SyntaxHighlighter>
      );
    }
    return <code className={className} {...props}>{children}</code>;
  },
};

const ArticleDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [editModal, setEditModal] = useState(false);

  const fetchArticle = async () => {
    try {
      const { data } = await api.get(`/articles/${id}`);
      const a = data.data || data.article || data;
      setArticle(a);
      setLiked(a.likes?.includes?.(user?._id) || false);
      setLikeCount(a.likes?.length || 0);
    } catch {
      toast.error('Article not found');
      navigate('/articles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticle();
  }, [id]);

  const handleLike = async () => {
    if (!isAuthenticated) { toast.info('Please login to like'); return; }
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLikeCount(prev => wasLiked ? prev - 1 : prev + 1);
    try {
      await api.put(`/articles/${id}/like`);
    } catch {
      setLiked(wasLiked);
      setLikeCount(prev => wasLiked ? prev + 1 : prev - 1);
      toast.error('Failed to update like');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this article?')) return;
    try {
      await api.delete(`/articles/${id}`);
      toast.success('Article deleted');
      navigate('/articles');
    } catch {
      toast.error('Failed to delete article');
    }
  };

  if (loading) return <Loader fullPage />;
  if (!article) return null;

  const isOwner = user?._id === (article.author?._id || article.author);
  const gradient = CATEGORY_GRADIENTS[article.category] || CATEGORY_GRADIENTS.Tutorial;

  return (
    <div className="article-detail-page">
      <div className="container container-sm">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Link to="/articles" className="detail-back">
            <FiArrowLeft /> Back to Articles
          </Link>

          {article.coverImage ? (
            <img src={article.coverImage} alt={article.title} className="article-cover" />
          ) : (
            <div className="article-cover-placeholder" style={{ background: gradient }}>
              ✍️
            </div>
          )}

          <div className="article-header">
            <div className="article-header-meta">
              {article.category && (
                <span className="article-card-category">{article.category}</span>
              )}
              <span className="article-reading-time">
                <FiClock size={12} style={{ marginRight: 4 }} />
                {calculateReadingTime(article.content)}
              </span>
            </div>

            <h1 className="article-detail-title">{article.title}</h1>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)', marginBottom: 'var(--space-4)' }}>
              <div className="detail-author" style={{ marginBottom: 0 }}>
                <Avatar src={article.author?.avatar} name={article.author?.username || 'User'} size="md" />
                <div>
                  <Link to={`/profile/${article.author?._id}`} className="detail-author-name">
                    {article.author?.username || 'Unknown'}
                  </Link>
                  <div className="detail-author-date">{timeAgo(article.createdAt)}</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                <button className={`like-btn ${liked ? 'liked' : ''}`} onClick={handleLike}>
                  <FiHeart /> {likeCount} {likeCount === 1 ? 'Like' : 'Likes'}
                </button>
                {isOwner && (
                  <>
                    <button className="btn btn-secondary btn-sm" onClick={() => setEditModal(true)}>
                      <FiEdit2 /> Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={handleDelete}>
                      <FiTrash2 /> Delete
                    </button>
                  </>
                )}
              </div>
            </div>

            {article.tags && article.tags.length > 0 && (
              <div className="detail-tags">
                {article.tags.map(tag => (
                  <span key={tag} className="tag">#{tag}</span>
                ))}
              </div>
            )}
          </div>

          <div className="markdown-content">
            <ReactMarkdown components={MarkdownComponents}>
              {article.content || ''}
            </ReactMarkdown>
          </div>

          <CommentSection resourceId={id} resourceType="article" />
        </motion.div>
      </div>

      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Article" size="lg">
        <ArticleForm
          article={article}
          onSuccess={() => { setEditModal(false); fetchArticle(); }}
          onCancel={() => setEditModal(false)}
        />
      </Modal>
    </div>
  );
};

export default ArticleDetail;
