import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiExternalLink, FiArrowUp, FiTool } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../../hooks/useAuth';
import api from '../../api/axios';

const PRICING_STYLES = {
  Free: { color: 'var(--accent-emerald)', bg: 'rgba(16, 185, 129, 0.15)' },
  Paid: { color: 'var(--accent-amber)', bg: 'rgba(245, 158, 11, 0.15)' },
  Freemium: { color: 'var(--accent-cyan)', bg: 'rgba(6, 182, 212, 0.15)' },
  'Open Source': { color: 'var(--accent-emerald)', bg: 'rgba(16, 185, 129, 0.15)' },
};

const ToolCard = ({ tool, onUpdate }) => {
  const { isAuthenticated, user } = useAuth();
  const [votes, setVotes] = useState(tool.votes?.length || tool.upvotes || 0);
  const [voted, setVoted] = useState(tool.votes?.includes?.(user?._id) || false);
  const [voting, setVoting] = useState(false);

  const pricingStyle = PRICING_STYLES[tool.pricing] || PRICING_STYLES.Free;

  let domain = '';
  try {
    domain = new URL(tool.url || tool.website || '').hostname;
  } catch {
    domain = '';
  }

  const handleVote = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.info('Please login to upvote tools');
      return;
    }
    if (voting) return;
    setVoting(true);
    const wasVoted = voted;
    setVoted(!wasVoted);
    setVotes(prev => wasVoted ? prev - 1 : prev + 1);
    try {
      await api.put(`/tools/${tool._id}/vote`, { vote: voted ? 'down' : 'up' });
      onUpdate?.();
    } catch {
      setVoted(wasVoted);
      setVotes(prev => wasVoted ? prev + 1 : prev - 1);
      toast.error('Failed to update vote');
    } finally {
      setVoting(false);
    }
  };

  const logoUrl = tool.logo || tool.logoUrl;
  const name = tool.name || tool.title || 'Tool';
  const websiteUrl = tool.url || tool.website || '#';

  return (
    <motion.div
      className="tool-card"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div className="tool-card-header">
        <div className="tool-card-logo">
          {logoUrl ? (
            <img
              src={logoUrl}
              alt={name}
              style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          ) : (
            <FiTool />
          )}
        </div>
        <div className="tool-card-info">
          <div className="tool-card-name">{name}</div>
          <a
            href={websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tool-card-website"
          >
            <FiExternalLink size={11} />
            {domain || 'Visit website'}
          </a>
        </div>
      </div>

      {tool.description && (
        <p className="tool-card-desc">{tool.description}</p>
      )}

      <div className="tool-card-meta">
        {tool.category && (
          <span className="badge badge-article" style={{ textTransform: 'capitalize' }}>
            {tool.category}
          </span>
        )}
        {tool.pricing && (
          <span
            className="badge"
            style={{
              color: pricingStyle.color,
              background: pricingStyle.bg,
              border: `1px solid ${pricingStyle.color}40`,
            }}
          >
            {tool.pricing}
          </span>
        )}
        {tool.tags?.slice(0, 3).map(tag => (
          <span key={tag} className="tag">#{tag}</span>
        ))}
      </div>

      <div className="tool-card-actions">
        <a
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-ghost btn-sm"
        >
          <FiExternalLink size={14} /> Visit
        </a>
        <button className={`vote-btn ${voted ? 'voted' : ''}`} onClick={handleVote}>
          <FiArrowUp size={14} />
          {votes} {votes === 1 ? 'vote' : 'votes'}
        </button>
      </div>
    </motion.div>
  );
};

export default ToolCard;
