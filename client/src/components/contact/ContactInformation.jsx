import React from 'react';
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { trackPlatformClick } from '../../services/homepageService';
import { sanitizeHref } from '../../utils/validateUrl';

const ContactInformation = ({ company, platforms = [], socialLinks = [] }) => {
  const contact = company?.contact || {};

  const openPlatform = async (p) => {
    window.open(sanitizeHref(p.profileUrl), '_blank', 'noopener,noreferrer');
    try {
      await trackPlatformClick(p._id);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-5">
      <div className="aww-card rounded-3xl p-7 space-y-5">
        <h3 className="font-heading text-xl font-bold text-[#09090B]">Direct Contact</h3>
        <div className="space-y-4 text-sm text-[#3F3F46]">
          {contact.email ? (
            <a
              href={`mailto:${contact.email}`}
              className="flex items-center gap-3 hover:text-[#09090B] transition-colors break-all"
            >
              <span className="w-9 h-9 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                <Mail className="w-4 h-4 text-[#09090B]" />
              </span>
              <span>{contact.email}</span>
            </a>
          ) : null}
          {contact.phone ? (
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                <Phone className="w-4 h-4 text-[#09090B]" />
              </span>
              <span>{contact.phone}</span>
            </div>
          ) : null}
          {contact.whatsapp ? (
            <a
              href={`https://wa.me/${contact.whatsapp.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 hover:text-[#09090B] transition-colors"
            >
              <span className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
                <MessageCircle className="w-4 h-4 text-emerald-600" />
              </span>
              <span>WhatsApp: {contact.whatsapp}</span>
            </a>
          ) : null}
          {contact.address || contact.city || contact.country ? (
            <div className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4 text-[#09090B]" />
              </span>
              <span className="pt-1.5">
                {[contact.address, contact.city, contact.country].filter(Boolean).join(', ')}
              </span>
            </div>
          ) : null}
          {contact.workingHours ? (
            <div className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-lg bg-[#FAFAFA] border border-[#E4E4E7] flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4 text-[#09090B]" />
              </span>
              <span>{contact.workingHours}</span>
            </div>
          ) : null}
        </div>
      </div>

      {platforms.length > 0 ? (
        <div className="aww-card rounded-3xl p-7 space-y-4">
          <h3 className="font-heading text-lg font-bold text-[#09090B]">Freelancing Platforms</h3>
          <div className="space-y-2.5">
            {platforms.map((p) => (
              <button
                key={p._id || p.name}
                type="button"
                onClick={() => openPlatform(p)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl border border-[#E4E4E7] bg-white hover:bg-[#09090B] hover:text-white hover:border-[#09090B] text-sm font-medium text-[#09090B] transition-all"
              >
                <span>{p.buttonText || p.name}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {socialLinks.length > 0 ? (
        <div className="aww-card rounded-3xl p-7 space-y-4">
          <h3 className="font-heading text-lg font-bold text-[#09090B]">Social Channels</h3>
          <div className="flex flex-wrap gap-2">
            {socialLinks.map((s) => (
              <a
                key={s._id || s.platform}
                href={sanitizeHref(s.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full border border-[#E4E4E7] bg-white text-xs font-medium text-[#3F3F46] hover:text-white hover:bg-[#09090B] hover:border-[#09090B] transition-all"
              >
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ContactInformation;
