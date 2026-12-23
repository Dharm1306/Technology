import React from 'react';

const AnimatedMarquee = ({ items = [], renderItem, className = '' }) => {
  if (!items.length) return null;
  const duplicated = [...items, ...items];

  return (
    <div className={`marquee-wrapper overflow-hidden w-full ${className}`}>
      <div className="marquee-track flex items-center gap-6">
        {duplicated.map((item, idx) => (
          <div key={`${item._id || item.name || idx}-${idx}`} className="shrink-0">
            {renderItem(item, idx)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnimatedMarquee;
