import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCode, FiBook, FiBookmark, FiTool, FiArrowRight } from 'react-icons/fi';
import SnippetCard from '../components/snippets/SnippetCard';
import ArticleCard from '../components/articles/ArticleCard';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const FEATURES = [
  {
    icon: <FiCode />,
    title: 'Code Snippets',
    desc: 'Save and organize reusable code snippets with syntax highlighting for 20+ languages.',
    colorClass: 'cyan',
    to: '/snippets',
  },
  {
    icon: <FiBook />,
    title: 'Technical Articles',
    desc: 'Write and discover in-depth tutorials, opinions, and technical deep-dives.',
    colorClass: 'purple',
    to: '/articles',
  },
  {
    icon: <FiBookmark />,
    title: 'Dev Bookmarks',
    desc: 'Curate your favorite links, documentation, and resources in one place.',
    colorClass: 'amber',
    to: '/bookmarks',
  },
  {
    icon: <FiTool />,
    title: 'Dev Tools',
    desc: 'Discover and upvote the best developer tools, libraries, and frameworks.',
    colorClass: 'emerald',
    to: '/tools',
  },
];

const STATS = [
  { number: '10K+', label: 'Snippets' },
  { number: '5K+', label: 'Articles' },
  { number: '50K+', label: 'Developers' },
  { number: '100K+', label: 'Bookmarks' },
];

const Home = () => {
  const [snippets, setSnippets] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loadingSnippets, setLoadingSnippets] = useState(true);
  const [loadingArticles, setLoadingArticles] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [snipRes, artRes] = await Promise.all([
          api.get('/snippets?limit=6&sort=likes').catch(() => ({ data: { snippets: [] } })),
          api.get('/articles?limit=3&sort=likes').catch(() => ({ data: { articles: [] } })),
        ]);
        setSnippets(snipRes.data?.data || snipRes.data?.snippets || []);
        setArticles(artRes.data?.data || artRes.data?.articles || []);
      } catch {
        // silently fail
      } finally {
        setLoadingSnippets(false);
        setLoadingArticles(false);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="home-page">
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid-pattern" />
        <div className="hero-particles">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="particle" />
          ))}
        </div>
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            The Ultimate Developer Knowledge Platform
          </div>
          <h1 className="hero-title">
            Your Developer
            <span className="gradient-text"> Knowledge Vault</span>
          </h1>
          <p className="hero-subtitle">
            Store, share, and discover code snippets, articles, bookmarks, and developer tools.
            Built by developers, for developers.
          </p>
          <div className="hero-cta">
            <Link to="/register" className="btn btn-primary btn-lg">
              Get Started Free <FiArrowRight />
            </Link>
            <Link to="/explore" className="btn btn-ghost btn-lg">
              Explore Content
            </Link>
          </div>
          <div className="hero-stats">
            {STATS.map((stat, i) => (
              <React.Fragment key={stat.label}>
                {i > 0 && <div className="hero-stat-divider" />}
                <div className="hero-stat">
                  <div className="hero-stat-number">{stat.number}</div>
                  <div className="hero-stat-label">{stat.label}</div>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">What we offer</span>
            <h2 className="section-title">Everything a Developer Needs</h2>
            <p className="section-subtitle">
              One platform to organize your entire development knowledge base and connect with the community.
            </p>
          </div>
          <div className="features-grid">
            {FEATURES.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={feature.to} style={{ textDecoration: 'none' }}>
                  <div className="feature-card">
                    <div className={`feature-icon feature-icon-${feature.colorClass}`}>
                      {feature.icon}
                    </div>
                    <h3 className="feature-title">{feature.title}</h3>
                    <p className="feature-desc">{feature.desc}</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="home-stats">
        <div className="container">
          <div className="stats-grid">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="stat-item"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRENDING SNIPPETS */}
      <section className="home-trending">
        <div className="container">
          <div className="trending-header">
            <h2 className="trending-title">
              <span className="gradient-text">Trending</span> Snippets
            </h2>
            <Link to="/snippets" className="btn btn-ghost btn-sm">
              View all <FiArrowRight />
            </Link>
          </div>
          {loadingSnippets ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-8)' }}>
              <Loader size="md" />
            </div>
          ) : snippets.length > 0 ? (
            <div className="content-grid">
              {snippets.map(snippet => (
                <SnippetCard key={snippet._id} snippet={snippet} />
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 'var(--space-8)' }}>
              No snippets yet. <Link to="/register">Be the first to share!</Link>
            </p>
          )}
        </div>
      </section>

      {/* TRENDING ARTICLES */}
      <section style={{ paddingBottom: 'var(--space-20)', background: 'var(--bg-secondary)' }}>
        <div className="container" style={{ paddingTop: 'var(--space-12)' }}>
          <div className="trending-header">
            <h2 className="trending-title">
              <span className="gradient-text">Latest</span> Articles
            </h2>
            <Link to="/articles" className="btn btn-ghost btn-sm">
              View all <FiArrowRight />
            </Link>
          </div>
          {loadingArticles ? (
            <div style={{ display: 'flex', justifyContent: 'center', padding: 'var(--space-8)' }}>
              <Loader size="md" />
            </div>
          ) : articles.length > 0 ? (
            <div className="content-grid">
              {articles.map(article => (
                <ArticleCard key={article._id} article={article} />
              ))}
            </div>
          ) : (
            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: 'var(--space-8)' }}>
              No articles yet. <Link to="/register">Start writing!</Link>
            </p>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;
