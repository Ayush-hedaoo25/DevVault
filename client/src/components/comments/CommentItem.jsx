import React from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2 } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { timeAgo } from '../../utils/helpers';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../common/Avatar';
import api from '../../api/axios';

const CommentItem = ({ comment, onDelete }) => {
  const { user } = useAuth();
  const isOwner = user?._id === (comment.user?._id || comment.author?._id || comment.user || comment.author);
  const author = comment.user || comment.author || {};
  const authorName = author.username || author.name || 'User';

  const handleDelete = async () => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await api.delete(`/comments/${comment._id}`);
      toast.success('Comment deleted');
      onDelete?.(comment._id);
    } catch {
      toast.error('Failed to delete comment');
    }
  };

  return (
    <div className="comment-item">
      <Avatar src={author.avatar} name={authorName} size="sm" />
      <div className="comment-body">
        <div className="comment-header">
          <Link
            to={`/profile/${author._id}`}
            className="comment-author"
          >
            {authorName}
          </Link>
          <span className="comment-date">{timeAgo(comment.createdAt)}</span>
        </div>
        <p className="comment-content">{comment.content || comment.text}</p>
        {isOwner && (
          <div className="comment-actions">
            <button className="action-btn" onClick={handleDelete} style={{ color: 'var(--accent-rose)' }}>
              <FiTrash2 size={12} /> Delete
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommentItem;
