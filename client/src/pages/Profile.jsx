import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiGithub, FiTwitter, FiGlobe, FiCode, FiBook, FiHeart, FiUserPlus, FiUserMinus } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';
import SnippetCard from '../components/snippets/SnippetCard';
import ArticleCard from '../components/articles/ArticleCard';
import Avatar from '../components/common/Avatar';
import Loader from '../components/common/Loader';
import api from '../api/axios';

const Profile = () => {
  const { id } = useParams();
  const { user: currentUser, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState(null);
  const [snippets, setSnippets] = useState([]);
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('snippets');

  const isOwnProfile = currentUser?._id === id;

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const [profileRes, snipRes, artRes] = await Promise.all([
          api.get(`/users/${id}`).catch(() => ({ data: null })),
          api.get(`/snippets?author=${id}&limit=20`).catch(() => ({ data: { snippets: [] } })),
          api.get(`/articles?author=${id}&limit=20`).catch(() => ({ data: { articles: [] } })),
        ]);
        setProfile(profileRes.data?.user || profileRes.data);
        setSnippets(snipRes.data?.data || snipRes.data?.snippets || []);
        setArticles(artRes.data?.data || artRes.data?.articles || []);
      } catch {
        toast.error('Failed to load profile');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) return <Loader fullPage />;

  if (!profile) {
    return (
      <div className="empty-state" style={{ minHeight: '60vh' }}>
        <h2>User not found</h2>
        <Link to="/" className="btn btn-primary">Go Home</Link>
      </div>
    );
  }

  const totalLikes =
    snippets.reduce((acc, s) => acc + (s.likes?.length || 0), 0) +
    articles.reduce((acc, a) => acc + (a.likes?.length || 0), 0);

  return (
    <div className="profile-page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          {/* Profile Hero */}
          <div className="profile-hero">
            <div className="profile-hero-content">
              <div className="profile-avatar-wrapper">
                <Avatar
                  src={profile.avatar}
                  name={profile.username || profile.name || 'User'}
                  size="2xl"
                />
              </div>

              <div className="profile-info">
                <h1 className="profile-name">{profile.name || profile.username}</h1>
                <p className="profile-username">@{profile.username}</p>
                {profile.bio && <p className="profile-bio">{profile.bio}</p>}

                <div className="profile-social">
                  {profile.github && (
                    <a href={`https://github.com/${profile.github}`} target="_blank" rel="noopener noreferrer" className="profile-social-link">
                      <FiGithub /> {profile.github}
                    </a>
                  )}
                  {profile.twitter && (
                    <a href={`https://twitter.com/${profile.twitter}`} target="_blank" rel="noopener noreferrer" className="profile-social-link">
                      <FiTwitter /> @{profile.twitter}
                    </a>
                  )}
                  {profile.website && (
                    <a href={profile.website} target="_blank" rel="noopener noreferrer" className="profile-social-link">
                      <FiGlobe /> {profile.website}
                    </a>
                  )}
                </div>
              </div>

              <div className="profile-stats">
                <div className="profile-stat">
                  <div className="profile-stat-num">{snippets.length}</div>
                  <div className="profile-stat-label">Snippets</div>
                </div>
                <div className="profile-stat">
                  <div className="profile-stat-num">{articles.length}</div>
                  <div className="profile-stat-label">Articles</div>
                </div>
                <div className="profile-stat">
                  <div className="profile-stat-num">{totalLikes}</div>
                  <div className="profile-stat-label">Likes</div>
                </div>
              </div>

              {isAuthenticated && !isOwnProfile && (
                <div className="profile-hero-actions">
                  <button className="btn btn-primary btn-sm">
                    <FiUserPlus /> Follow
                  </button>
                </div>
              )}

              {isOwnProfile && (
                <div className="profile-hero-actions">
                  <Link to="/settings" className="btn btn-secondary btn-sm">Edit Profile</Link>
                </div>
              )}
            </div>
          </div>

          {/* Tabs */}
          <div className="profile-tabs">
            <button
              className={`profile-tab ${activeTab === 'snippets' ? 'active' : ''}`}
              onClick={() => setActiveTab('snippets')}
            >
              <FiCode /> Snippets ({snippets.length})
            </button>
            <button
              className={`profile-tab ${activeTab === 'articles' ? 'active' : ''}`}
              onClick={() => setActiveTab('articles')}
            >
              <FiBook /> Articles ({articles.length})
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'snippets' && (
            snippets.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon"><FiCode /></div>
                <p className="empty-state-desc">No snippets shared yet.</p>
              </div>
            ) : (
              <div className="content-grid">
                {snippets.map(s => <SnippetCard key={s._id} snippet={s} />)}
              </div>
            )
          )}

          {activeTab === 'articles' && (
            articles.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon"><FiBook /></div>
                <p className="empty-state-desc">No articles written yet.</p>
              </div>
            ) : (
              <div className="content-grid">
                {articles.map(a => <ArticleCard key={a._id} article={a} />)}
              </div>
            )
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;
