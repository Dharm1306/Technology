import React from 'react';

const STYLE_MAP = {
  published: 'bg-[#EEF2FF] text-[#4338CA] border-[#C7D2FE]',
  approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  sent: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  active: 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  accepted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  converted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  in_progress: 'bg-[#F5F3FF] text-[#6D28D9] border-[#DDD6FE]',
  in_discussion: 'bg-[#ECFEFF] text-[#0E7490] border-[#A5F3FC]',
  new: 'bg-gradient-brand text-white border-transparent',
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  draft: 'bg-slate-100 text-slate-600 border-slate-200',
  inactive: 'bg-slate-100 text-slate-500 border-slate-200',
  archived: 'bg-slate-100 text-slate-500 border-slate-200',
  failed: 'bg-red-50 text-red-700 border-red-200',
  rejected: 'bg-red-50 text-red-700 border-red-200',
  spam: 'bg-red-50 text-red-700 border-red-200',
};

const StatusBadge = ({ status }) => {
  const key = String(status || '').toLowerCase();
  const label = String(status || '').replace(/_/g, ' ');
  const style = STYLE_MAP[key] || 'bg-slate-100 text-slate-700 border-slate-200';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-medium capitalize whitespace-nowrap ${style}`}
    >
      {label || '—'}
    </span>
  );
};

export default StatusBadge;
