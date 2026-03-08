import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiExternalLink, FiTrash2, FiClock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { timeAgo } from '../../utils/helpers';
import { useAuth } from '../../hooks/useAuth';
import api from '../../api/axios';

const BookmarkCard = ({ bookmark, onDelete }) => {
  const { user } = useAuth();
  const isOwner = user?._id === (bookmark.user?._id || bookmark.user);

  let domain = '';
  try {
    domain = new URL(bookmark.url).hostname;
  } catch {
    domain = '';
  }

  const handleDelete = async (e) => {
    e.preventDefault();
    if (!window.confirm('Delete this bookmark?')) return;
    try {
      await api.delete(`/bookmarks/${bookmark._id}`);
      toast.success('Bookmark deleted');
      onDelete?.(bookmark._id);
    } catch {
      toast.error('Failed to delete bookmark');
    }
  };

  return (
    <motion.div
      className="bookmark-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="bookmark-card-header">
        <div className="bookmark-card-favicon">
          {domain && (
            <img
              src={`https://www.google.com/s2/favicons?domain=${domain}&sz=32`}
              alt={domain}
              width={24}
              height={24}
              style={{ borderRadius: 4 }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          )}
        </div>
        <div className="bookmark-card-info">
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bookmark-card-title"
          >
            {bookmark.title}
          </a>
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="bookmark-card-url"
          >
            <FiExternalLink size={10} />
            {domain}
          </a>
        </div>
      </div>

      {bookmark.description && (
        <p className="bookmark-card-desc">{bookmark.description}</p>
      )}

      <div className="bookmark-card-meta">
        {bookmark.category && (
          <span className="badge badge-snippet" style={{ textTransform: 'capitalize' }}>
            {bookmark.category}
          </span>
        )}
        {bookmark.tags?.map(tag => (
          <span key={tag} className="tag">#{tag}</span>
        ))}
      </div>

      <div className="bookmark-card-actions">
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
          <FiClock size={12} />
          {timeAgo(bookmark.createdAt)}
        </span>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <a
            href={bookmark.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost btn-xs"
          >
            <FiExternalLink size={12} /> Visit
          </a>
          {isOwner && (
            <button className="btn btn-danger btn-xs" onClick={handleDelete}>
              <FiTrash2 size={12} />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default BookmarkCard;
