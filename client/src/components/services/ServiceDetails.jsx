import React from 'react';
import { ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';
import Button from '../common/Button';
import DynamicIcon from '../common/DynamicIcon';
import { formatCurrency } from '../../utils/formatCurrency';

const ServiceDetailsView = ({ service }) => (
  <div className="space-y-12">
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
      <div className="lg:col-span-8 space-y-6">
        <div className="w-14 h-14 rounded-2xl bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center">
          <DynamicIcon name={service.icon} className="w-6 h-6 text-[#09090B]" fallback="Code2" />
        </div>
        {service.shortDescription ? (
          <p className="font-heading text-xl md:text-2xl font-medium text-[#09090B] leading-snug">
            {service.shortDescription}
          </p>
        ) : null}
        <p className="text-[#52525B] text-base leading-relaxed whitespace-pre-line">
          {service.description}
        </p>

        {service.thumbnail?.url ? (
          <img
            src={service.thumbnail.url}
            alt={service.thumbnail.altText || service.name}
            className="w-full rounded-2xl border border-[#E4E4E7] aspect-[16/9] object-cover"
          />
        ) : null}
      </div>

      <aside className="lg:col-span-4 aww-beam rounded-3xl lg:sticky lg:top-28">
        <div className="aww-beam-inner rounded-[23px] p-7 md:p-8 space-y-6">
          {service.startingPrice > 0 ? (
            <div>
              <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                Starting Investment
              </span>
              <p className="font-heading text-4xl font-bold text-[#09090B] mt-1 tabular-nums">
                {formatCurrency(service.startingPrice, service.currency)}
              </p>
            </div>
          ) : null}

          {service.deliveryTime ? (
            <div className="flex items-center gap-2 text-sm text-[#3F3F46] border-t border-[#E4E4E7] pt-5">
              <Clock className="w-4 h-4 text-[#09090B]" />
              <span>Delivery: {service.deliveryTime}</span>
            </div>
          ) : null}

          {service.technologies?.length > 0 ? (
            <div className="border-t border-[#E4E4E7] pt-5 space-y-3">
              <span className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
                Technologies
              </span>
              <div className="flex flex-wrap gap-2">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full border border-[#E4E4E7] bg-white font-accent text-[11px] text-[#09090B]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <Button
            to={`/contact?service=${encodeURIComponent(service.name)}`}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Request a Quote <ArrowUpRight className="w-4 h-4" />
          </Button>
        </div>
      </aside>
    </div>

    {service.features?.length > 0 ? (
      <div className="aww-card rounded-3xl p-8 md:p-10 space-y-6">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-[#09090B]">
          What&apos;s Included
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {service.features.map((feat) => (
            <div
              key={feat}
              className="flex items-start gap-3 rounded-xl border border-[#E4E4E7] bg-white p-5"
            >
              <CheckCircle2 className="w-4 h-4 text-[#09090B] shrink-0 mt-0.5" />
              <span className="text-sm font-medium text-[#09090B]">{feat}</span>
            </div>
          ))}
        </div>
      </div>
    ) : null}
  </div>
);

export default ServiceDetailsView;
