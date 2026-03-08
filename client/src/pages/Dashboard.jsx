import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCode, FiBook, FiBookmark, FiHeart, FiPlus } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import StatsCard from '../components/dashboard/StatsCard';
import ActivityFeed from '../components/dashboard/ActivityFeed';
import Modal from '../components/common/Modal';
import SnippetForm from '../components/snippets/SnippetForm';
import ArticleForm from '../components/articles/ArticleForm';
import BookmarkForm from '../components/bookmarks/BookmarkForm';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ snippets: 0, articles: 0, bookmarks: 0, likes: 0 });
  const [recentSnippets, setRecentSnippets] = useState([]);
  const [recentArticles, setRecentArticles] = useState([]);
  const [activityItems, setActivityItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [snippetModal, setSnippetModal] = useState(false);
  const [articleModal, setArticleModal] = useState(false);
  const [bookmarkModal, setBookmarkModal] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [snipRes, artRes, bkRes] = await Promise.all([
        api.get('/snippets?limit=5&mySnippets=true').catch(() => ({ data: { snippets: [] } })),
        api.get('/articles?limit=5&myArticles=true').catch(() => ({ data: { articles: [] } })),
        api.get('/bookmarks?limit=5').catch(() => ({ data: { bookmarks: [] } })),
      ]);

      const snippets = snipRes.data?.data || snipRes.data?.snippets || [];
      const articles = artRes.data?.data || artRes.data?.articles || [];
      const bookmarks = bkRes.data?.data || bkRes.data?.bookmarks || [];

      setRecentSnippets(snippets.slice(0, 3));
      setRecentArticles(articles.slice(0, 3));

      const totalLikes =
        snippets.reduce((acc, s) => acc + (s.likes?.length || 0), 0) +
        articles.reduce((acc, a) => acc + (a.likes?.length || 0), 0);

      setStats({
        snippets: snippets.length,
        articles: articles.length,
        bookmarks: bookmarks.length,
        likes: totalLikes,
      });

      const activity = [
        ...snippets.map(s => ({ ...s, type: 'snippet' })),
        ...articles.map(a => ({ ...a, type: 'article' })),
      ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 8);
      setActivityItems(activity);
    } catch (err) {
      console.error('Dashboard fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <Loader fullPage text="Loading your dashboard..." />;

  return (
    <div className="dashboard-page">
      <div className="container">
        <motion.div
          className="dashboard-header"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="dashboard-welcome">
            Hello, <span className="username">{user?.username || user?.name || 'Developer'}</span> 👋
          </h1>
          <p className="dashboard-subtitle">Here's what's happening in your vault today.</p>
        </motion.div>

        {/* Quick Actions */}
        <div className="dashboard-quick-actions">
          <button className="btn btn-primary btn-sm" onClick={() => setSnippetModal(true)}>
            <FiPlus /> New Snippet
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setArticleModal(true)}>
            <FiPlus /> Write Article
          </button>
          <button className="btn btn-secondary btn-sm" onClick={() => setBookmarkModal(true)}>
            <FiPlus /> Add Bookmark
          </button>
        </div>

        {/* Stats */}
        <div className="dashboard-stats-grid">
          <StatsCard icon={<FiCode />} label="My Snippets" value={stats.snippets} colorClass="cyan" />
          <StatsCard icon={<FiBook />} label="My Articles" value={stats.articles} colorClass="purple" />
          <StatsCard icon={<FiBookmark />} label="Bookmarks" value={stats.bookmarks} colorClass="amber" />
          <StatsCard icon={<FiHeart />} label="Total Likes" value={stats.likes} colorClass="emerald" />
        </div>

        {/* Content sections */}
        <div className="dashboard-content">
          {/* Recent Snippets */}
          <div className="dashboard-section">
            <div className="dashboard-section-header">
              <h2 className="dashboard-section-title">Recent Snippets</h2>
              <Link to="/snippets" className="btn btn-ghost btn-sm">View all</Link>
            </div>
            {recentSnippets.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                <FiCode style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }} />
                <p>No snippets yet.</p>
                <button className="btn btn-primary btn-sm" style={{ marginTop: 'var(--space-3)' }} onClick={() => setSnippetModal(true)}>
                  Create your first snippet
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {recentSnippets.map(snippet => (
                  <Link
                    key={snippet._id}
                    to={`/snippets/${snippet._id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-3)',
                      padding: 'var(--space-3)',
                      borderRadius: 'var(--border-radius-sm)',
                      background: 'var(--glass-bg)',
                      textDecoration: 'none',
                      transition: 'background var(--transition-fast)',
                    }}
                    className="hover-bg"
                  >
                    <div className="badge badge-snippet" style={{ fontFamily: 'var(--font-mono)' }}>
                      {snippet.language}
                    </div>
                    <span style={{ color: 'var(--text-primary)', fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>
                      {snippet.title}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Recent Articles */}
          <div className="dashboard-section">
            <div className="dashboard-section-header">
              <h2 className="dashboard-section-title">Recent Articles</h2>
              <Link to="/articles" className="btn btn-ghost btn-sm">View all</Link>
            </div>
            {recentArticles.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 'var(--space-6)', color: 'var(--text-muted)' }}>
                <FiBook style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }} />
                <p>No articles yet.</p>
                <button className="btn btn-primary btn-sm" style={{ marginTop: 'var(--space-3)' }} onClick={() => setArticleModal(true)}>
                  Write your first article
                </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {recentArticles.map(article => (
                  <Link
                    key={article._id}
                    to={`/articles/${article._id}`}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-3)',
                      padding: 'var(--space-3)',
                      borderRadius: 'var(--border-radius-sm)',
                      background: 'var(--glass-bg)',
                      textDecoration: 'none',
                    }}
                  >
                    <div className="badge badge-article">{article.category || 'Article'}</div>
                    <span style={{ color: 'var(--text-primary)', fontSize: 'var(--font-size-sm)', fontWeight: 500 }}>
                      {article.title}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Activity Feed */}
        <div className="dashboard-section" style={{ marginTop: 'var(--space-6)' }}>
          <div className="dashboard-section-header">
            <h2 className="dashboard-section-title">Recent Activity</h2>
          </div>
          <ActivityFeed items={activityItems} />
        </div>
      </div>

      <Modal isOpen={snippetModal} onClose={() => setSnippetModal(false)} title="New Snippet" size="lg">
        <SnippetForm onSuccess={() => { setSnippetModal(false); fetchData(); }} onCancel={() => setSnippetModal(false)} />
      </Modal>

      <Modal isOpen={articleModal} onClose={() => setArticleModal(false)} title="Write Article" size="lg">
        <ArticleForm onSuccess={() => { setArticleModal(false); fetchData(); }} onCancel={() => setArticleModal(false)} />
      </Modal>

      <Modal isOpen={bookmarkModal} onClose={() => setBookmarkModal(false)} title="Add Bookmark" size="md">
        <BookmarkForm onSuccess={() => { setBookmarkModal(false); fetchData(); }} onCancel={() => setBookmarkModal(false)} />
      </Modal>
    </div>
  );
};

export default Dashboard;
