import React, { useState, useEffect, useCallback } from 'react';
import { FiMessageCircle } from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';
import { Link } from 'react-router-dom';
import CommentForm from './CommentForm';
import CommentItem from './CommentItem';
import Loader from '../common/Loader';
import api from '../../api/axios';

const CommentSection = ({ resourceId, resourceType }) => {
  const { isAuthenticated } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchComments = useCallback(async () => {
    if (!resourceId) return;
    setLoading(true);
    try {
      const { data } = await api.get(`/comments?resourceId=${resourceId}&resourceType=${resourceType}`);
      setComments(data.data || data.comments || []);
    } catch {
      setComments([]);
    } finally {
      setLoading(false);
    }
  }, [resourceId, resourceType]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleDelete = (deletedId) => {
    setComments(prev => prev.filter(c => c._id !== deletedId));
  };

  return (
    <div className="comment-section">
      <h3 className="comment-section-title">
        <FiMessageCircle />
        Comments
        <span className="comment-count">{comments.length}</span>
      </h3>

      {isAuthenticated ? (
        <CommentForm
          resourceId={resourceId}
          resourceType={resourceType}
          onSuccess={fetchComments}
        />
      ) : (
        <div
          style={{
            padding: 'var(--space-4)',
            background: 'var(--glass-bg)',
            border: '1px solid var(--border-color)',
            borderRadius: 'var(--border-radius)',
            marginBottom: 'var(--space-6)',
            textAlign: 'center',
            color: 'var(--text-muted)',
            fontSize: 'var(--font-size-sm)',
          }}
        >
          <Link to="/login" style={{ color: 'var(--accent-cyan)' }}>Login</Link> to post a comment
        </div>
      )}

      {loading ? (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-8)' }}>
          <Loader size="md" />
        </div>
      ) : comments.length === 0 ? (
        <div className="empty-state" style={{ padding: 'var(--space-8)' }}>
          <div className="empty-state-icon" style={{ fontSize: '2rem' }}><FiMessageCircle /></div>
          <p className="empty-state-desc">No comments yet. Be the first to share your thoughts!</p>
        </div>
      ) : (
        <div className="comment-list">
          {comments.map(comment => (
            <CommentItem key={comment._id} comment={comment} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
};

export default CommentSection;
