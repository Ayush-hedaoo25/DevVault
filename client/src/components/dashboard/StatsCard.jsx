import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const StatsCard = ({ icon, label, value = 0, trend, colorClass = 'cyan' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (value === 0) return;
    const duration = 1200;
    const steps = 40;
    const increment = value / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      className={`stats-card stats-card-${colorClass}`}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={`stats-card-icon stats-card-icon-${colorClass}`}>
        {icon}
      </div>
      <div className="stats-card-content">
        <div className="stats-card-number">{count.toLocaleString()}</div>
        <div className="stats-card-label">{label}</div>
        {trend && <div className="stats-card-trend">{trend}</div>}
      </div>
    </motion.div>
  );
};

export default StatsCard;
