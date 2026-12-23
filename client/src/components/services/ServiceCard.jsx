import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import DynamicIcon from '../common/DynamicIcon';
import SpotlightTiltCard from '../animations/SpotlightTiltCard';
import { formatCurrency } from '../../utils/formatCurrency';

const ICON_PALETTES = [
  'bg-[#EFF6FF] border-[#BFDBFE] text-[#2563EB] group-hover:bg-[#2563EB]',
  'bg-[#F5F3FF] border-[#DDD6FE] text-[#7C3AED] group-hover:bg-[#7C3AED]',
  'bg-[#ECFEFF] border-[#A5F3FC] text-[#0891B2] group-hover:bg-[#0891B2]',
  'bg-[#ECFDF5] border-[#A7F3D0] text-[#059669] group-hover:bg-[#059669]',
  'bg-[#FDF2F8] border-[#FBCFE8] text-[#DB2777] group-hover:bg-[#DB2777]',
  'bg-[#FFF7ED] border-[#FED7AA] text-[#EA580C] group-hover:bg-[#EA580C]',
];

const ServiceCard = ({ service, index = 0 }) => {
  const palette = ICON_PALETTES[index % ICON_PALETTES.length];
  return (
    <Link to={`/services/${service.slug}`} className="block h-full group">
      <SpotlightTiltCard className="p-7 md:p-8 flex flex-col justify-between gap-8 h-full">
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <span
              className={`w-12 h-12 rounded-xl border flex items-center justify-center group-hover:border-transparent transition-all ${palette}`}
            >
              <DynamicIcon
                name={service.icon}
                className="w-5 h-5 group-hover:text-white transition-colors"
                fallback="Code2"
              />
            </span>
            <span className="font-accent text-xs font-semibold text-[#64748B] tabular-nums">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <h3 className="font-heading text-2xl font-bold leading-snug text-[#0F172A] group-hover:text-[#4F46E5] transition-colors">
            {service.name}
          </h3>
          <p className="text-sm text-[#475569] leading-relaxed">
            {service.shortDescription || service.description?.slice(0, 150)}
          </p>

          {service.technologies?.length > 0 ? (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {service.technologies.slice(0, 5).map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] font-accent text-[10px] text-[#334155]"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </div>

        <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-5">
          <div>
            {service.startingPrice > 0 ? (
              <p className="font-heading text-sm font-bold text-[#0F172A] tabular-nums">
                From {formatCurrency(service.startingPrice, service.currency)}
              </p>
            ) : (
              <span className="font-accent text-xs uppercase tracking-[0.14em] text-[#4F46E5]">
                View Details
              </span>
            )}
            {service.deliveryTime ? (
              <p className="font-accent text-[10px] text-[#64748B] mt-0.5">{service.deliveryTime}</p>
            ) : null}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C7D2FE] bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#4338CA] group-hover:bg-gradient-brand group-hover:text-white group-hover:border-transparent transition-all">
            View Details
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </SpotlightTiltCard>
    </Link>
  );
};

export default ServiceCard;
