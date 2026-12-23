import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ pagination, onPageChange }) => {
  if (!pagination || pagination.totalPages <= 1) return null;
  const { page, totalPages, hasPrevPage, hasNextPage } = pagination;

  return (
    <div className="flex items-center justify-center gap-3 mt-12">
      <button
        type="button"
        disabled={!hasPrevPage}
        onClick={() => onPageChange(page - 1)}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D4D4D8] bg-white text-sm font-medium text-[#09090B] disabled:opacity-30 hover:bg-[#09090B] hover:text-white hover:border-[#09090B] transition-all"
      >
        <ChevronLeft className="w-4 h-4" /> Prev
      </button>
      <span className="text-xs font-accent text-[#52525B] px-3 tabular-nums">
        {page} / {totalPages}
      </span>
      <button
        type="button"
        disabled={!hasNextPage}
        onClick={() => onPageChange(page + 1)}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#D4D4D8] bg-white text-sm font-medium text-[#09090B] disabled:opacity-30 hover:bg-[#09090B] hover:text-white hover:border-[#09090B] transition-all"
      >
        Next <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default Pagination;
