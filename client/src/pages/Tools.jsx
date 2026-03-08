import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FiPlus, FiSearch } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';
import ToolList from '../components/tools/ToolList';
import ToolForm from '../components/tools/ToolForm';
import Modal from '../components/common/Modal';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const CATEGORIES = ['all', 'Editor', 'Framework', 'Library', 'Database', 'DevOps', 'Design', 'Testing', 'Security', 'Other'];
const PRICING = ['all', 'Free', 'Paid', 'Freemium', 'Open Source'];

const Tools = () => {
  const { isAuthenticated } = useAuth();
  const [tools, setTools] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [pricing, setPricing] = useState('all');
  const [sort, setSort] = useState('votes');

  const fetchTools = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        limit: 50,
        sort,
        ...(search && { search }),
        ...(category !== 'all' && { category }),
        ...(pricing !== 'all' && { pricing }),
      });
      const { data } = await api.get(`/tools?${params}`);
      setTools(data.tools || data || []);
    } catch {
      toast.error('Failed to load tools');
    } finally {
      setLoading(false);
    }
  }, [search, category, pricing, sort]);

  useEffect(() => {
    fetchTools();
  }, [fetchTools]);

  return (
    <div className="tools-page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">Developer Tools</h1>
              <p className="page-subtitle">Discover the best tools and libraries for developers</p>
            </div>
            {isAuthenticated && (
              <button className="btn btn-primary" onClick={() => setShowModal(true)}>
                <FiPlus /> Submit Tool
              </button>
            )}
          </div>

          <div className="filter-bar">
            <form
              onSubmit={(e) => { e.preventDefault(); fetchTools(); }}
              style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', flex: 1 }}
            >
              <div style={{ position: 'relative', flex: 1, maxWidth: '260px' }}>
                <FiSearch style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search tools..."
                  className="form-input"
                  style={{ paddingLeft: '36px' }}
                />
              </div>
              <button type="submit" className="btn btn-secondary btn-sm">Search</button>
            </form>

            <div className="filter-group">
              <span className="filter-label">Category</span>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="filter-select">
                {CATEGORIES.map(cat => <option key={cat} value={cat}>{cat === 'all' ? 'All' : cat}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <span className="filter-label">Pricing</span>
              <select value={pricing} onChange={(e) => setPricing(e.target.value)} className="filter-select">
                {PRICING.map(p => <option key={p} value={p}>{p === 'all' ? 'All' : p}</option>)}
              </select>
            </div>

            <div className="filter-group">
              <span className="filter-label">Sort</span>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className="filter-select">
                <option value="votes">Most Voted</option>
                <option value="newest">Newest</option>
                <option value="name">Name A-Z</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-16)' }}>
              <Loader size="lg" />
            </div>
          ) : (
            <ToolList tools={tools} onUpdate={fetchTools} />
          )}
        </motion.div>
      </div>

      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Submit Tool" size="md">
        <ToolForm onSuccess={() => { setShowModal(false); fetchTools(); }} onCancel={() => setShowModal(false)} />
      </Modal>
    </div>
  );
};

export default Tools;
