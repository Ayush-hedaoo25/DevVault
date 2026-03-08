import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';
import ArticleList from '../components/articles/ArticleList';
import ArticleForm from '../components/articles/ArticleForm';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const CATEGORIES = ['all', 'Tutorial', 'Opinion', 'News', 'Reference', 'Showcase'];

const Articles = () => {
  const { isAuthenticated } = useAuth();
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page,
        limit: 12,
        sort,
        ...(search && { search }),
        ...(category !== 'all' && { category }),
      });
      const { data } = await api.get(`/articles?${params}`);
      setArticles(data.data || data.articles || []);
      setTotalPages(data.pagination?.pages || data.totalPages || 1);
    } catch {
      toast.error('Failed to load articles');
    } finally {
      setLoading(false);
    }
  }, [page, sort, search, category]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  return (
    <div className="articles-page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">Articles</h1>
              <p className="page-subtitle">Read and share technical articles</p>
            </div>
            {isAuthenticated && (
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                <FiPlus /> Write Article
              </button>
            )}
          </div>

          <div className="filter-bar">
            <form
              onSubmit={(e) => { e.preventDefault(); setPage(1); fetchArticles(); }}
              style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flex: 1 }}
            >
              <div style={{ position: 'relative', flex: 1, maxWidth: '300px' }}>
                <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search articles..."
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
                onChange={(e) => { setCategory(e.target.value); setPage(1); }}
                className="filter-select"
              >
                {CATEGORIES.map(cat => (
                  <option key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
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
            <ArticleList articles={articles} onUpdate={fetchArticles} />
          )}

          {totalPages > 1 && (
            <div className="pagination">
              <button className="pagination-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>←</button>
              {[...Array(Math.min(totalPages, 5))].map((_, i) => (
                <button
                  key={i + 1}
                  className={`pagination-btn ${page === i + 1 ? 'active' : ''}`}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </button>
              ))}
              <button className="pagination-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>→</button>
            </div>
          )}
        </motion.div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Write Article" size="lg">
        <ArticleForm onSuccess={() => { setShowModal(false); fetchArticles(); }} onCancel={() => setShowModal(false)} />
      </Modal>
    </div>
  );
};

export default Articles;
