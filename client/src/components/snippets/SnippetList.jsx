import React from 'react';
import { FiCode } from 'react-icons/fi';
import SnippetCard from './SnippetCard';

const SnippetList = ({ snippets = [], onUpdate }) => {
  if (snippets.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon"><FiCode /></div>
        <h3 className="empty-state-title">No snippets found</h3>
        <p className="empty-state-desc">
          Be the first to share a code snippet! Click "New Snippet" to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="content-grid">
      {snippets.map((snippet, i) => (
        <div key={snippet._id} style={{ animationDelay: `${i * 50}ms` }}>
          <SnippetCard snippet={snippet} onUpdate={onUpdate} />
        </div>
      ))}
    </div>
  );
};

export default SnippetList;
