import React from 'react';

const BrandMark = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`shrink-0 ${className}`}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="anjoraColorGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#2563EB" />
        <stop offset="52%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#7C3AED" />
      </linearGradient>
    </defs>
    <rect x="1" y="1" width="34" height="34" rx="9" fill="url(#anjoraColorGrad)" />
    <path d="M18 8.5L26.5 27.5H22.3L18 17.4L13.7 27.5H9.5L18 8.5Z" fill="#FFFFFF" />
    <rect x="14.6" y="21.2" width="6.8" height="2.6" rx="1" fill="#38BDF8" />
  </svg>
);

export default BrandMark;
