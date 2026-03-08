import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import BookmarkList from '../components/bookmarks/BookmarkList';
import BookmarkForm from '../components/bookmarks/BookmarkForm';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const CATEGORIES = ['all', 'Article', 'Tool', 'Documentation', 'Tutorial', 'Video', 'Other'];

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');

  const fetchBookmarks = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: 50,
        ...(search && { search }),
        ...(category !== 'all' && { category }),
      });
      const { data } = await api.get(`/bookmarks?${params}`);
      setBookmarks(data.data || data.bookmarks || []);
    } catch {
      toast.error('Failed to load bookmarks');
    } finally {
      setLoading(false);
    }
  }, [search, category]);

  useEffect(() => {
    fetchBookmarks();
  }, [fetchBookmarks]);

  const handleDelete = (deletedId) => {
    setBookmarks(prev => prev.filter(b => b._id !== deletedId));
  };

  return (
    <div className="bookmarks-page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">Bookmarks</h1>
              <p className="page-subtitle">Your curated collection of developer resources</p>
            </div>
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <FiPlus /> Add Bookmark
            </button>
          </div>

          <div className="filter-bar">
            <form
              onSubmit={(e) => { e.preventDefault(); fetchBookmarks(); }}
              style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flex: 1 }}
            >
              <div style={{ position: 'relative', flex: 1, maxWidth: '300px' }}>
                <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search bookmarks..."
                  className="form-input"
                  style={{ paddingLeft: '36px' }}
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">Search</button>
            </form>

            <div className="filter-group">
              <span className="filter-label">Category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="filter-select"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-16)' }}>
              <Loader size="lg" />
            </div>
          ) : (
            <BookmarkList bookmarks={bookmarks} onDelete={handleDelete} />
          )}
        </motion.div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Add Bookmark" size="md">
        <BookmarkForm onSuccess={() => { setShowModal(false); fetchBookmarks(); }} onCancel={() => setShowModal(false)} />
      </Modal>
    </div>
  );
};

export default Bookmarks;
