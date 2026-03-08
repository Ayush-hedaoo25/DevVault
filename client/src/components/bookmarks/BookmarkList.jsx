import React from 'react';
import { FiBookmark } from 'react-icons/fi';
import BookmarkCard from './BookmarkCard';

const BookmarkList = ({ bookmarks = [], onDelete }) => {
  if (bookmarks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon"><FiBookmark /></div>
        <h3 className="empty-state-title">No bookmarks yet</h3>
        <p className="empty-state-desc">
          Save useful links and resources. Click "Add Bookmark" to save your first one.
        </p>
      </div>
    );
  }

  return (
    <div className="content-grid">
      {bookmarks.map(bookmark => (
        <BookmarkCard key={bookmark._id} bookmark={bookmark} onDelete={onDelete} />
      ))}
    </div>
  );
};

export default BookmarkList;
