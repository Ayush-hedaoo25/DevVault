import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiCode, FiBook, FiTool, FiCompass, FiUser } from 'react-icons/fi';
import SnippetCard from '../components/snippets/SnippetCard';
import ArticleCard from '../components/articles/ArticleCard';
import ToolCard from '../components/tools/ToolCard';
import Loader from '../components/common/Loader';
import SearchBar from '../components/common/SearchBar';
import api from '../api/axios';

const TABS = [
  { id: 'all', label: 'All', icon: <FiCompass /> },
  { id: 'snippets', label: 'Snippets', icon: <FiCode /> },
  { id: 'articles', label: 'Articles', icon: <FiBook /> },
  { id: 'tools', label: 'Tools', icon: <FiTool /> },
];

const Explore = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [activeTab, setActiveTab] = useState('all');
  const [results, setResults] = useState({ snippets: [], articles: [], tools: [] });
  const [loading, setLoading] = useState(false);

  const fetchResults = useCallback(async (q) => {
    if (!q.trim()) {
      setResults({ snippets: [], articles: [], tools: [] });
      return;
    }
    setLoading(true);
    try {
      const [snipRes, artRes, toolRes] = await Promise.all([
        api.get(`/snippets?search=${encodeURIComponent(q)}&limit=12`).catch(() => ({ data: { snippets: [] } })),
        api.get(`/articles?search=${encodeURIComponent(q)}&limit=12`).catch(() => ({ data: { articles: [] } })),
        api.get(`/tools?search=${encodeURIComponent(q)}&limit=12`).catch(() => ({ data: { tools: [] } })),
      ]);
      setResults({
        snippets: snipRes.data?.data || snipRes.data?.snippets || [],
        articles: artRes.data?.data || artRes.data?.articles || [],
        tools: toolRes.data?.data || toolRes.data?.tools || [],
      });
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchResults(query);
  }, [query, fetchResults]);

  const totalResults = results.snippets.length + results.articles.length + results.tools.length;

  return (
    <div className="explore-page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="explore-hero">
            <h1 className="explore-title">
              <span className="gradient-text">Explore</span> DevVault
            </h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: 'var(--space-6)' }}>
              Search across all snippets, articles, and developer tools
            </p>
            <div className="explore-search">
              <SearchBar
                placeholder="Search everything..."
                inline
              />
            </div>
            {query && (
              <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)' }}>
                {loading ? 'Searching...' : `${totalResults} results for "${query}"`}
              </p>
            )}
          </div>

          {/* Tabs */}
          <div className="explore-tabs">
            {TABS.map(tab => (
              <button
                key={tab.id}
                className={`explore-tab ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.icon} {tab.label}
                {query && tab.id !== 'all' && (
                  <span
                    style={{
                      marginLeft: 'var(--space-1)',
                      background: 'var(--glass-bg)',
                      padding: '0 6px',
                      borderRadius: '10px',
                      fontSize: '0.7rem',
                    }}
                  >
                    {tab.id === 'snippets' ? results.snippets.length :
                     tab.id === 'articles' ? results.articles.length :
                     tab.id === 'tools' ? results.tools.length : totalResults}
                  </span>
                )}
              </button>
            ))}
          </div>

          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-16)' }}>
              <Loader size="lg" />
            </div>
          ) : !query ? (
            <div className="empty-state">
              <div className="empty-state-icon"><FiSearch /></div>
              <h3 className="empty-state-title">Search for anything</h3>
              <p className="empty-state-desc">
                Type in the search box above to find snippets, articles, and tools from the DevVault community.
              </p>
            </div>
          ) : totalResults === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon"><FiSearch /></div>
              <h3 className="empty-state-title">No results found</h3>
              <p className="empty-state-desc">
                We couldn't find anything matching "{query}". Try different keywords.
              </p>
            </div>
          ) : (
            <div>
              {(activeTab === 'all' || activeTab === 'snippets') && results.snippets.length > 0 && (
                <section style={{ marginBottom: 'var(--space-10)' }}>
                  {activeTab === 'all' && (
                    <h2 style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-xl)', fontWeight: 600 }}>
                      <FiCode style={{ marginRight: 'var(--space-2)' }} />
                      Snippets
                    </h2>
                  )}
                  <div className="content-grid">
                    {results.snippets.map(s => <SnippetCard key={s._id} snippet={s} />)}
                  </div>
                </section>
              )}

              {(activeTab === 'all' || activeTab === 'articles') && results.articles.length > 0 && (
                <section style={{ marginBottom: 'var(--space-10)' }}>
                  {activeTab === 'all' && (
                    <h2 style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-xl)', fontWeight: 600 }}>
                      <FiBook style={{ marginRight: 'var(--space-2)' }} />
                      Articles
                    </h2>
                  )}
                  <div className="content-grid">
                    {results.articles.map(a => <ArticleCard key={a._id} article={a} />)}
                  </div>
                </section>
              )}

              {(activeTab === 'all' || activeTab === 'tools') && results.tools.length > 0 && (
                <section style={{ marginBottom: 'var(--space-10)' }}>
                  {activeTab === 'all' && (
                    <h2 style={{ marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-xl)', fontWeight: 600 }}>
                      <FiTool style={{ marginRight: 'var(--space-2)' }} />
                      Tools
                    </h2>
                  )}
                  <div className="content-grid">
                    {results.tools.map(t => <ToolCard key={t._id} tool={t} />)}
                  </div>
                </section>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Explore;
