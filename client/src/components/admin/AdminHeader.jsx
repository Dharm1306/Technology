import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Menu } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const AdminHeader = ({ onMenuClick }) => {
  const { admin } = useAuth();

  return (
    <header className="sticky top-0 z-30 border-b border-[#E4E4E7] bg-white/95 backdrop-blur-md px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg border border-[#D4D4D8] bg-white text-[#09090B]"
          aria-label="Open admin menu"
        >
          <Menu className="w-4 h-4" />
        </button>
        <span className="text-xs font-accent uppercase tracking-[0.16em] text-[#52525B]">
          Content Management Studio
        </span>
      </div>

      <div className="flex items-center gap-4">
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-[#4F46E5] hover:text-[#7C3AED] transition-colors"
        >
          View Site <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <Link
          to="/admin/profile"
          className="flex items-center gap-2.5 pl-4 border-l border-[#E4E4E7]"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-brand text-white font-heading font-bold text-xs flex items-center justify-center uppercase">
            {(admin?.name || 'A').slice(0, 1)}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-xs font-semibold text-[#09090B] leading-tight">{admin?.name}</p>
            <p className="text-[10px] text-[#71717A] uppercase tracking-wider">
              {admin?.role?.replace(/_/g, ' ')}
            </p>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default AdminHeader;
