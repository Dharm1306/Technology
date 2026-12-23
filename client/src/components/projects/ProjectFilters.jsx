import React from 'react';

const ProjectFilters = ({ categories = [], selected, onSelect }) => {
  if (!categories.length) return null;

  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onSelect('')}
        className={`px-4 py-2 rounded-full font-accent text-[11px] uppercase tracking-[0.14em] transition-all border ${
          selected === ''
            ? 'bg-gradient-brand text-white border-transparent shadow-[0_4px_14px_rgba(79,70,229,0.28)]'
            : 'bg-white border-[#CBD5E1] text-[#475569] hover:border-[#4F46E5] hover:text-[#4F46E5]'
        }`}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => onSelect(cat)}
          className={`px-4 py-2 rounded-full font-accent text-[11px] uppercase tracking-[0.14em] transition-all border ${
            selected === cat
              ? 'bg-gradient-brand text-white border-transparent shadow-[0_4px_14px_rgba(79,70,229,0.28)]'
              : 'bg-white border-[#CBD5E1] text-[#475569] hover:border-[#4F46E5] hover:text-[#4F46E5]'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default ProjectFilters;
