import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiHeart, FiEdit2, FiTrash2, FiClock, FiUser } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';
import { timeAgo, getLanguageColor } from '../utils/helpers';
import CodeBlock from '../components/snippets/CodeBlock';
import SnippetForm from '../components/snippets/SnippetForm';
import CommentSection from '../components/comments/CommentSection';
import Avatar from '../components/common/Avatar';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const SnippetDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [snippet, setSnippet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [editModal, setEditModal] = useState(false);

  const fetchSnippet = async () => {
    try {
      const { data } = await api.get(`/snippets/${id}`);
      const s = data.data || data.snippet || data;
      setSnippet(s);
      setLiked(s.likes?.includes?.(user?._id) || false);
      setLikeCount(s.likes?.length || 0);
    } catch {
      toast.error('Snippet not found');
      navigate('/snippets');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSnippet();
  }, [id]);

  const handleLike = async () => {
    if (!isAuthenticated) { toast.info('Please login to like'); return; }
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLikeCount(prev => wasLiked ? prev - 1 : prev + 1);
    try {
      await api.put(`/snippets/${id}/like`);
    } catch {
      setLiked(wasLiked);
      setLikeCount(prev => wasLiked ? prev + 1 : prev - 1);
      toast.error('Failed to update like');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this snippet?')) return;
    try {
      await api.delete(`/snippets/${id}`);
      toast.success('Snippet deleted');
      navigate('/snippets');
    } catch {
      toast.error('Failed to delete snippet');
    }
  };

  if (loading) return <Loader fullPage />;
  if (!snippet) return null;

  const isOwner = user?._id === (snippet.author?._id || snippet.author);
  const langColor = getLanguageColor(snippet.language);

  return (
    <div className="snippet-detail-page">
      <div className="container">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Link to="/snippets" className="detail-back">
            <FiArrowLeft /> Back to Snippets
          </Link>

          <div className="detail-layout">
            <div className="detail-main">
              <div className="detail-header">
                <div className="detail-meta">
                  <span
                    className="badge"
                    style={{
                      background: `${langColor}20`,
                      color: langColor,
                      border: `1px solid ${langColor}40`,
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    {snippet.language}
                  </span>
                  <span className={`badge badge-${snippet.isPublic !== false ? 'public' : 'private'}`}>
                    {snippet.isPublic !== false ? 'Public' : 'Private'}
                  </span>
                </div>

                <h1 className="detail-title">{snippet.title}</h1>

                <div className="detail-author">
                  <Avatar src={snippet.author?.avatar} name={snippet.author?.username || 'User'} size="sm" />
                  <div>
                    <Link to={`/profile/${snippet.author?._id}`} className="detail-author-name">
                      {snippet.author?.username || 'Unknown'}
                    </Link>
                    <div className="detail-author-date">
                      <FiClock size={12} style={{ marginRight: 4 }} />
                      {timeAgo(snippet.createdAt)}
                    </div>
                  </div>
                </div>

                {snippet.description && (
                  <p className="detail-desc">{snippet.description}</p>
                )}

                <div className="detail-actions">
                  <button
                    className={`like-btn ${liked ? 'liked' : ''}`}
                    onClick={handleLike}
                  >
                    <FiHeart />
                    {likeCount} {likeCount === 1 ? 'Like' : 'Likes'}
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

                {snippet.tags && snippet.tags.length > 0 && (
                  <div className="detail-tags">
                    {snippet.tags.map(tag => (
                      <span key={tag} className="tag">#{tag}</span>
                    ))}
                  </div>
                )}
              </div>

              <CodeBlock code={snippet.code || ''} language={snippet.language || 'javascript'} />

              <CommentSection resourceId={id} resourceType="snippet" />
            </div>

            <div className="detail-sidebar">
              <div className="detail-sidebar-card">
                <div className="detail-sidebar-card-title">About</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)' }}>
                    <FiUser size={14} />
                    <Link to={`/profile/${snippet.author?._id}`} style={{ color: 'var(--accent-cyan)' }}>
                      {snippet.author?.username || 'Unknown'}
                    </Link>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)' }}>
                    <FiClock size={14} />
                    {timeAgo(snippet.createdAt)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)' }}>
                    <FiHeart size={14} />
                    {likeCount} likes
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Modal isOpen={editModal} onClose={() => setEditModal(false)} title="Edit Snippet" size="lg">
        <SnippetForm
          snippet={snippet}
          onSuccess={() => { setEditModal(false); fetchSnippet(); }}
          onCancel={() => setEditModal(false)}
        />
      </Modal>
    </div>
  );
};

export default SnippetDetail;
