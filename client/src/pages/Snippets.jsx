import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';
import SnippetList from '../components/snippets/SnippetList';
import SnippetForm from '../components/snippets/SnippetForm';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const LANGUAGES = ['all', 'javascript', 'typescript', 'python', 'rust', 'go', 'java', 'cpp', 'css', 'html', 'shell', 'sql', 'php', 'ruby'];

const Snippets = () => {
  const { isAuthenticated } = useAuth();
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [language, setLanguage] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchSnippets = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page,
        limit: 12,
        sort,
        ...(search && { search }),
        ...(language !== 'all' && { language }),
      });
      const { data } = await api.get(`/snippets?${params}`);
      setSnippets(data.data || data.snippets || []);
      setTotalPages(data.pagination?.pages || data.totalPages || 1);
    } catch {
      toast.error('Failed to load snippets');
    } finally {
      setLoading(false);
    }
  }, [page, sort, search, language]);

  useEffect(() => {
    fetchSnippets();
  }, [fetchSnippets]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setPage(1);
    fetchSnippets();
  };

  return (
    <div className="snippets-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="page-header">
            <div>
              <h1 className="page-title">Code Snippets</h1>
              <p className="page-subtitle">Discover and share reusable code snippets</p>
            </div>
            {isAuthenticated && (
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                <FiPlus /> New Snippet
              </button>
            )}
          </div>

          {/* Filters */}
          <div className="filter-bar">
            <form onSubmit={handleSearchSubmit} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flex: 1 }}>
              <div style={{ position: 'relative', flex: 1, maxWidth: '300px' }}>
                <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search snippets..."
                  className="form-input"
                  style={{ paddingLeft: '36px' }}
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">Search</button>
            </form>

            <div className="filter-group">
              <span className="filter-label">Language</span>
              <select
                value={language}
                onChange={(e) => { setLanguage(e.target.value); setPage(1); }}
                className="filter-select"
              >
                {LANGUAGES.map(lang => (
                  <option key={lang} value={lang}>
                    {lang === 'all' ? 'All Languages' : lang.charAt(0).toUpperCase() + lang.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <span className="filter-label">Sort</span>
              <select
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                className="filter-select"
              >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="likes">Most Liked</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-16)' }}>
              <Loader size="lg" />
            </div>
          ) : (
            <SnippetList snippets={snippets} onUpdate={fetchSnippets} />
          )}

          {totalPages > 1 && (
            <div className="pagination">
              <button
                className="pagination-btn"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                ←
              </button>
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i + 1}
                  className={`pagination-btn ${page === i + 1 ? 'active' : ''}`}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button
                className="pagination-btn"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                →
              </button>
            </div>
          )}
        </motion.div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="New Snippet" size="lg">
        <SnippetForm
          onSuccess={() => { setShowModal(false); fetchSnippets(); }}
          onCancel={() => setShowModal(false)}
        />
      </Modal>
    </div>
  );
};

export default Snippets;
