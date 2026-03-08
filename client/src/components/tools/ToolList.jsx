import React from 'react';
import { FiTool } from 'react-icons/fi';
import ToolCard from './ToolCard';

const ToolList = ({ tools = [], onUpdate }) => {
  if (tools.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon"><FiTool /></div>
        <h3 className="empty-state-title">No tools found</h3>
        <p className="empty-state-desc">
          Know a great developer tool? Submit it to help the community discover useful resources.
        </p>
      </div>
    );
  }

  return (
    <div className="content-grid">
      {tools.map(tool => (
        <ToolCard key={tool._id} tool={tool} onUpdate={onUpdate} />
      ))}
    </div>
  );
};

export default ToolList;
