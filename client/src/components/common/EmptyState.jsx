import React from 'react';
import { Inbox } from 'lucide-react';

const EmptyState = ({ title = 'No items published yet', description = '' }) => (
  <div className="rounded-2xl border border-dashed border-[#C7D2FE] bg-[#F8FAFF] p-12 text-center">
    <div className="w-12 h-12 rounded-xl border border-[#C7D2FE] bg-white flex items-center justify-center mx-auto mb-4 shadow-sm">
      <Inbox className="w-5 h-5 text-[#4F46E5]" />
    </div>
    <h3 className="font-heading text-lg font-bold text-[#0F172A] mb-1.5">{title}</h3>
    {description ? (
      <p className="text-[#475569] text-sm max-w-md mx-auto leading-relaxed">{description}</p>
    ) : null}
  </div>
);

export default EmptyState;
