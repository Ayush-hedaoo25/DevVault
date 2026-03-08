import React from 'react';
import { FiBook } from 'react-icons/fi';
import ArticleCard from './ArticleCard';

const ArticleList = ({ articles = [], onUpdate }) => {
  if (articles.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon"><FiBook /></div>
        <h3 className="empty-state-title">No articles found</h3>
        <p className="empty-state-desc">
          Share your knowledge! Write your first article to help the community.
        </p>
      </div>
    );
  }

  return (
    <div className="content-grid">
      {articles.map((article, i) => (
        <div key={article._id} style={{ animationDelay: `${i * 50}ms` }}>
          <ArticleCard article={article} onUpdate={onUpdate} />
        </div>
      ))}
    </div>
  );
};

export default ArticleList;
