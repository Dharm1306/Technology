import React from 'react';
import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-gradient-brand text-white border border-transparent font-semibold hover:brightness-110 shadow-[0_8px_24px_rgba(79,70,229,0.28)] hover:shadow-[0_12px_30px_rgba(37,99,235,0.34)]',
  secondary:
    'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] font-semibold hover:bg-[#DBEAFE]',
  outline:
    'bg-white text-[#0F172A] border border-[#CBD5E1] font-medium hover:border-[#4F46E5] hover:text-[#4F46E5] hover:bg-[#F5F3FF]',
  ghost:
    'bg-transparent text-[#475569] border border-transparent hover:text-[#4F46E5] hover:bg-[#EEF2FF]',
};

const SIZES = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm md:text-[15px]',
};

const Button = ({
  children,
  to,
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  openInNewTab = false,
  type = 'button',
  ...props
}) => {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full transition-all duration-200 whitespace-nowrap disabled:opacity-45 disabled:pointer-events-none ${
    VARIANTS[variant] || VARIANTS.primary
  } ${SIZES[size] || SIZES.md} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={openInNewTab ? '_blank' : undefined}
        rel={openInNewTab ? 'noopener noreferrer' : undefined}
        className={classes}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
