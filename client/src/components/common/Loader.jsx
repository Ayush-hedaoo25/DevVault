import React from 'react';

const Loader = ({ size = 'md', fullPage = false, text = '' }) => {
  if (fullPage) {
    return (
      <div className="loader-fullpage">
        <div className={`loader loader-${size}`} />
        {text && <p className="loader-text">{text}</p>}
      </div>
    );
  }
  return <div className={`loader loader-${size}`} />;
};

export default Loader;
