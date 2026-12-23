import React from 'react';

const Loader = ({ label = 'Loading...', fullScreen = false }) => {
  const spinner = (
    <div className="flex flex-col items-center justify-center gap-4 py-16">
      <div className="relative w-10 h-10">
        <div className="absolute inset-0 rounded-full border-2 border-[#E2E8F0]" />
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#2563EB] border-r-[#7C3AED] animate-spin" />
      </div>
      {label ? (
        <span className="text-[10px] uppercase tracking-[0.24em] font-accent text-[#4F46E5]">
          {label}
        </span>
      ) : null}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-[#0F172A]">
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default Loader;
