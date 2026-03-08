import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiCopy, FiCheck, FiClock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { getLanguageColor, timeAgo, truncate, copyToClipboard } from '../../utils/helpers';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../common/Avatar';
import api from '../../api/axios';

const SnippetCard = ({ snippet, onUpdate }) => {
  const { isAuthenticated, user } = useAuth();
  const [liked, setLiked] = useState(
    snippet.likes?.includes?.(user?._id) || false
  );
  const [likeCount, setLikeCount] = useState(snippet.likes?.length || 0);
  const [copied, setCopied] = useState(false);
  const [liking, setLiking] = useState(false);

  const langColor = getLanguageColor(snippet.language);

  const handleLike = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Please login to like snippets');
      return;
    }
    if (liking) return;
    setLiking(true);
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLikeCount(prev => wasLiked ? prev - 1 : prev + 1);
    try {
      await api.put(`/snippets/${snippet._id}/like`);
      onUpdate?.();
    } catch {
      setLiked(wasLiked);
      setLikeCount(prev => wasLiked ? prev + 1 : prev - 1);
      toast.error('Failed to update like');
    } finally {
      setLiking(false);
    }
  };

  const handleCopy = async (e) => {
    e.preventDefault();
    const success = await copyToClipboard(snippet.code || '');
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Code copied to clipboard!');
    }
  };

  return (
    <motion.div
      className="snippet-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="snippet-card-header">
        <span
          className="snippet-card-lang"
          style={{
            backgroundColor: `${langColor}20`,
            color: langColor,
            border: `1px solid ${langColor}40`,
          }}
        >
          {snippet.language || 'text'}
        </span>
        {snippet.isPublic === false && (
          <span className="badge badge-private">Private</span>
        )}
      </div>

      <div className="snippet-card-body">
        <Link to={`/snippets/${snippet._id}`} className="snippet-card-title">
          {snippet.title}
        </Link>
        {snippet.description && (
          <p className="snippet-card-desc">{truncate(snippet.description, 120)}</p>
        )}
        {snippet.tags && snippet.tags.length > 0 && (
          <div className="snippet-card-tags">
            {snippet.tags.slice(0, 4).map(tag => (
              <span key={tag} className="tag">#{tag}</span>
            ))}
          </div>
        )}
      </div>

      <div className="snippet-card-footer">
        <Link
          to={`/profile/${snippet.author?._id || snippet.author}`}
          className="snippet-card-author"
        >
          <Avatar
            src={snippet.author?.avatar}
            name={snippet.author?.username || 'User'}
            size="xs"
          />
          <span>{snippet.author?.username || 'Unknown'}</span>
        </Link>

        <div className="snippet-card-actions">
          <span className="action-btn" style={{ cursor: 'default' }}>
            <FiClock />
            {timeAgo(snippet.createdAt)}
          </span>
          <button
            className={`action-btn ${liked ? 'liked' : ''}`}
            onClick={handleLike}
            title="Like"
          >
            <FiHeart />
            {likeCount}
          </button>
          <button className="action-btn" onClick={handleCopy} title="Copy code">
            {copied ? <FiCheck /> : <FiCopy />}
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default SnippetCard;
