import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiGrid, FiCode, FiBook, FiBookmark, FiTool,
  FiUser, FiSettings, FiCompass
} from 'react-icons/fi';
import { useAuth } from '../../hooks/useAuth';

const sidebarLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: <FiGrid /> },
  { to: '/snippets', label: 'Snippets', icon: <FiCode /> },
  { to: '/articles', label: 'Articles', icon: <FiBook /> },
  { to: '/bookmarks', label: 'Bookmarks', icon: <FiBookmark /> },
  { to: '/tools', label: 'Tools', icon: <FiTool /> },
  { to: '/explore', label: 'Explore', icon: <FiCompass /> },
];

const accountLinks = [
  { to: '/settings', label: 'Settings', icon: <FiSettings /> },
];

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-title">Navigation</div>
      {sidebarLinks.map(link => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          {link.icon}
          {link.label}
        </NavLink>
      ))}
      <div className="sidebar-title" style={{ marginTop: 'var(--space-4)' }}>Account</div>
      {user && (
        <NavLink
          to={`/profile/${user._id}`}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          <FiUser /> Profile
        </NavLink>
      )}
      {accountLinks.map(link => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
        >
          {link.icon}
          {link.label}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;
