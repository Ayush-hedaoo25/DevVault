import React from 'react';

const Avatar = ({ src, name = '', size = 'md', className = '' }) => {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const sizeMap = { xs: 24, sm: 32, md: 40, lg: 56, xl: 80, '2xl': 120 };
  const px = sizeMap[size] || 40;

  const colors = ['#06b6d4', '#8b5cf6', '#10b981', '#f59e0b', '#ef4444'];
  const colorIndex = name ? (name.charCodeAt(0) % colors.length) : 0;
  const bgColor = colors[colorIndex] || colors[0];

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`avatar avatar-${size} ${className}`}
        style={{ width: px, height: px }}
        onError={(e) => { e.target.style.display = 'none'; }}
      />
    );
  }

  return (
    <div
      className={`avatar avatar-${size} avatar-initials ${className}`}
      style={{ width: px, height: px, backgroundColor: bgColor, fontSize: px * 0.35 }}
    >
      {initials || '?'}
    </div>
  );
};

export default Avatar;
