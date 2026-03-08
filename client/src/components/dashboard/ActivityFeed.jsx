import React from 'react';
import { Link } from 'react-router-dom';
import { FiCode, FiBook, FiBookmark, FiTool } from 'react-icons/fi';
import { timeAgo } from '../../utils/helpers';

const TYPE_ICONS = {
  snippet: <FiCode />,
  article: <FiBook />,
  bookmark: <FiBookmark />,
  tool: <FiTool />,
};

const TYPE_PATHS = {
  snippet: '/snippets',
  article: '/articles',
  bookmark: '/bookmarks',
  tool: '/tools',
};

const ActivityFeed = ({ items = [] }) => {
  if (items.length === 0) {
    return (
      <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)', textAlign: 'center', padding: 'var(--space-6)' }}>
        No recent activity yet.
      </p>
    );
  }

  return (
    <div className="activity-feed">
      {items.map((item, i) => {
        const type = item.type || 'snippet';
        const path = `${TYPE_PATHS[type] || '/snippets'}/${item._id}`;
        return (
          <div key={item._id || i} className="activity-item">
            <div className={`activity-icon activity-icon-${type}`}>
              {TYPE_ICONS[type] || <FiCode />}
            </div>
            <div className="activity-content">
              <div className="activity-title">
                <Link to={path}>{item.title || item.name || 'Untitled'}</Link>
              </div>
              <div className="activity-time">{timeAgo(item.createdAt)}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ActivityFeed;
