import React from 'react';
import { Link } from 'react-router-dom';
import { FiGithub, FiTwitter, FiCode, FiBook, FiBookmark, FiTool, FiCompass, FiGrid, FiUser, FiSettings } from 'react-icons/fi';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">&lt;/&gt;</span>
              <span className="logo-text gradient-text">DevVault</span>
            </Link>
            <p className="footer-tagline">
              The ultimate knowledge platform for developers. Store, share, and discover code snippets, articles, bookmarks, and tools.
            </p>
            <div className="footer-social">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                title="GitHub"
              >
                <FiGithub />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
                title="Twitter"
              >
                <FiTwitter />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer-section-title">Resources</h4>
            <div className="footer-links">
              <Link to="/snippets" className="footer-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FiCode size={14} /> Snippets
                </span>
              </Link>
              <Link to="/articles" className="footer-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FiBook size={14} /> Articles
                </span>
              </Link>
              <Link to="/bookmarks" className="footer-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FiBookmark size={14} /> Bookmarks
                </span>
              </Link>
              <Link to="/tools" className="footer-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FiTool size={14} /> Tools
                </span>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="footer-section-title">Community</h4>
            <div className="footer-links">
              <Link to="/explore" className="footer-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FiCompass size={14} /> Explore
                </span>
              </Link>
              <Link to="/dashboard" className="footer-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FiGrid size={14} /> Dashboard
                </span>
              </Link>
              <Link to="/settings" className="footer-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <FiSettings size={14} /> Settings
                </span>
              </Link>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {year} DevVault. Built for developers, by developers.
          </p>
          <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <span className="footer-copyright">Privacy Policy</span>
            <span className="footer-copyright">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
