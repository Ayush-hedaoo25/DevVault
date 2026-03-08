import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiLock, FiGithub, FiTwitter, FiGlobe } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/common/Button';
import Avatar from '../components/common/Avatar';
import api from '../api/axios';

const Settings = () => {
  const { user, updateUser } = useAuth();
  const [activeSection, setActiveSection] = useState('profile');
  const [profileLoading, setProfileLoading] = useState(false);
  const [securityLoading, setSecurityLoading] = useState(false);

  const [profileForm, setProfileForm] = useState({
    username: user?.username || '',
    email: user?.email || '',
    bio: user?.bio || '',
    avatar: user?.avatar || '',
    github: user?.socialLinks?.github || '',
    twitter: user?.socialLinks?.twitter || '',
    website: user?.socialLinks?.website || '',
  });

  const [securityForm, setSecurityForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const handleProfileChange = (e) => {
    setProfileForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSecurityChange = (e) => {
    setSecurityForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setProfileLoading(true);
    try {
      const { data } = await api.put('/auth/update-profile', profileForm);
      updateUser(data.user || data.data || data);
      toast.success('Profile updated successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handleSecuritySubmit = async (e) => {
    e.preventDefault();
    if (securityForm.newPassword !== securityForm.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }
    if (securityForm.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }
    setSecurityLoading(true);
    try {
      await api.put('/auth/change-password', {
        currentPassword: securityForm.currentPassword,
        newPassword: securityForm.newPassword,
      });
      toast.success('Password changed successfully!');
      setSecurityForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to change password');
    } finally {
      setSecurityLoading(false);
    }
  };

  return (
    <div className="settings-page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="page-header">
            <div>
              <h1 className="page-title">Settings</h1>
              <p className="page-subtitle">Manage your account and preferences</p>
            </div>
          </div>

          <div className="settings-layout">
            {/* Nav */}
            <nav className="settings-nav">
              <button
                className={`settings-nav-item ${activeSection === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveSection('profile')}
              >
                <FiUser /> Profile
              </button>
              <button
                className={`settings-nav-item ${activeSection === 'security' ? 'active' : ''}`}
                onClick={() => setActiveSection('security')}
              >
                <FiLock /> Security
              </button>
            </nav>

            {/* Content */}
            <div className="settings-content">
              {activeSection === 'profile' && (
                <div>
                  <h2 className="settings-title">Profile Settings</h2>
                  <p className="settings-subtitle">Update your public profile information</p>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
                    <Avatar src={profileForm.avatar} name={profileForm.username} size="xl" />
                    <div>
                      <p style={{ fontWeight: 600, marginBottom: 'var(--space-1)' }}>Profile Picture</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: 'var(--font-size-sm)' }}>
                        Enter an avatar URL below to update your photo
                      </p>
                    </div>
                  </div>

                  <form onSubmit={handleProfileSubmit} className="settings-form">
                    <div className="settings-grid">
                      <div className="form-group">
                        <label className="form-label">Username</label>
                        <input
                          type="text"
                          name="username"
                          value={profileForm.username}
                          onChange={handleProfileChange}
                          className="form-input"
                          placeholder="username"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={profileForm.email}
                          onChange={handleProfileChange}
                          className="form-input"
                          placeholder="email@example.com"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label">Avatar URL</label>
                      <input
                        type="url"
                        name="avatar"
                        value={profileForm.avatar}
                        onChange={handleProfileChange}
                        className="form-input"
                        placeholder="https://example.com/avatar.jpg"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Bio</label>
                      <textarea
                        name="bio"
                        value={profileForm.bio}
                        onChange={handleProfileChange}
                        className="form-textarea"
                        placeholder="Tell the community about yourself..."
                        rows={3}
                      />
                    </div>

                    <div className="settings-section-title">Social Links</div>
                    <div className="settings-grid">
                      <div className="form-group">
                        <label className="form-label"><FiGithub /> GitHub Username</label>
                        <input
                          type="text"
                          name="github"
                          value={profileForm.github}
                          onChange={handleProfileChange}
                          className="form-input"
                          placeholder="your-github-username"
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label"><FiTwitter /> Twitter Username</label>
                        <input
                          type="text"
                          name="twitter"
                          value={profileForm.twitter}
                          onChange={handleProfileChange}
                          className="form-input"
                          placeholder="your-twitter-handle"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label className="form-label"><FiGlobe /> Website</label>
                      <input
                        type="url"
                        name="website"
                        value={profileForm.website}
                        onChange={handleProfileChange}
                        className="form-input"
                        placeholder="https://yourwebsite.com"
                      />
                    </div>

                    <div className="settings-actions">
                      <Button type="submit" loading={profileLoading}>Save Profile</Button>
                    </div>
                  </form>
                </div>
              )}

              {activeSection === 'security' && (
                <div>
                  <h2 className="settings-title">Security Settings</h2>
                  <p className="settings-subtitle">Change your password to keep your account secure</p>

                  <form onSubmit={handleSecuritySubmit} className="settings-form">
                    <div className="form-group">
                      <label className="form-label">Current Password</label>
                      <input
                        type="password"
                        name="currentPassword"
                        value={securityForm.currentPassword}
                        onChange={handleSecurityChange}
                        className="form-input"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">New Password</label>
                      <input
                        type="password"
                        name="newPassword"
                        value={securityForm.newPassword}
                        onChange={handleSecurityChange}
                        className="form-input"
                        placeholder="••••••••"
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label">Confirm New Password</label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={securityForm.confirmPassword}
                        onChange={handleSecurityChange}
                        className={`form-input ${securityForm.confirmPassword && securityForm.newPassword !== securityForm.confirmPassword ? 'error' : ''}`}
                        placeholder="••••••••"
                        required
                      />
                      {securityForm.confirmPassword && securityForm.newPassword !== securityForm.confirmPassword && (
                        <span className="form-error">Passwords do not match</span>
                      )}
                    </div>

                    <div className="settings-actions">
                      <Button type="submit" loading={securityLoading}>Change Password</Button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
