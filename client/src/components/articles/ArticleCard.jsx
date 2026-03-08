import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHeart, FiClock, FiBook } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { timeAgo, truncate, calculateReadingTime } from '../../utils/helpers';
import { useAuth } from '../../hooks/useAuth';
import Avatar from '../common/Avatar';
import api from '../../api/axios';

const CATEGORY_GRADIENTS = {
  Tutorial: 'linear-gradient(135deg, #06b6d4, #3178c6)',
  Opinion: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
  News: 'linear-gradient(135deg, #f59e0b, #f97316)',
  Reference: 'linear-gradient(135deg, #10b981, #06b6d4)',
  Showcase: 'linear-gradient(135deg, #8b5cf6, #06b6d4)',
};

const ArticleCard = ({ article, onUpdate }) => {
  const { isAuthenticated, user } = useAuth();
  const [liked, setLiked] = useState(
    article.likes?.includes?.(user?._id) || false
  );
  const [likeCount, setLikeCount] = useState(article.likes?.length || 0);
  const [liking, setLiking] = useState(false);

  const handleLike = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Please login to like articles');
      return;
    }
    if (liking) return;
    setLiking(true);
    const wasLiked = liked;
    setLiked(!wasLiked);
    setLikeCount(prev => wasLiked ? prev - 1 : prev + 1);
    try {
      await api.put(`/articles/${article._id}/like`);
      onUpdate?.();
    } catch {
      setLiked(wasLiked);
      setLikeCount(prev => wasLiked ? prev + 1 : prev - 1);
      toast.error('Failed to update like');
    } finally {
      setLiking(false);
    }
  };

  const gradient = CATEGORY_GRADIENTS[article.category] || CATEGORY_GRADIENTS.Tutorial;

  return (
    <motion.div
      className="article-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      {article.coverImage ? (
        <img
          src={article.coverImage}
          alt={article.title}
          className="article-card-image"
          onError={(e) => { e.target.style.display = 'none'; }}
        />
      ) : (
        <div
          className="article-card-image-placeholder"
          style={{ background: gradient }}
        >
          <FiBook />
        </div>
      )}

      <div className="article-card-body">
        <div className="article-card-meta">
          {article.category && (
            <span className="article-card-category">{article.category}</span>
          )}
          <span className="article-card-reading-time">
            <FiClock size={12} style={{ marginRight: 4 }} />
            {calculateReadingTime(article.content)}
          </span>
        </div>

        <Link to={`/articles/${article._id}`} className="article-card-title">
          {article.title}
        </Link>

        <p className="article-card-excerpt">
          {truncate(article.excerpt || article.content, 180)}
        </p>

        <div className="article-card-footer">
          <Link
            to={`/profile/${article.author?._id || article.author}`}
            className="article-card-author"
          >
            <Avatar
              src={article.author?.avatar}
              name={article.author?.username || 'User'}
              size="xs"
            />
            <span>{article.author?.username || 'Unknown'}</span>
          </Link>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
            <span className="action-btn" style={{ cursor: 'default', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {timeAgo(article.createdAt)}
            </span>
            <button
              className={`action-btn ${liked ? 'liked' : ''}`}
              onClick={handleLike}
              title="Like"
            >
              <FiHeart size={14} />
              {likeCount}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ArticleCard;
