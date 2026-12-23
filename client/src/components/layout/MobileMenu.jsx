import React from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import { isExternalUrl, sanitizeHref } from '../../utils/validateUrl';

const MobileMenu = ({ isOpen, onClose, links = [], ctaButton, company, socialLinks = [] }) => (
  <AnimatePresence>
    {isOpen ? (
      <motion.div
        initial={{ opacity: 0, x: '100%' }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: '100%' }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[70] flex flex-col justify-between p-6 md:p-10 overflow-y-auto bg-white text-[#09090B]"
      >
        <div className="flex items-center justify-between border-b border-[#E4E4E7] pb-5">
          <div className="inline-flex items-center gap-2.5">
            <BrandMark className="w-8 h-8" />
            <span className="font-heading text-sm font-bold uppercase tracking-tight text-[#09090B]">
              {company?.companyName || ''}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="w-10 h-10 rounded-full border border-[#D4D4D8] text-[#09090B] hover:bg-[#09090B] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex flex-col my-8">
          {links.map((item, idx) => {
            const href = sanitizeHref(item.url);
            const external = item.isExternal || isExternalUrl(href);
            const content = (
              <div className="group flex items-center justify-between py-4 border-b border-[#E2E8F0] text-[#0F172A] hover:text-[#4F46E5] transition-colors">
                <div className="flex items-baseline gap-4">
                  <span className="font-accent text-xs text-[#4F46E5] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="font-heading text-2xl sm:text-4xl font-bold tracking-tight">
                    {item.label}
                  </span>
                </div>
                <ArrowUpRight className="w-5 h-5 opacity-60 group-hover:opacity-100" />
              </div>
            );

            return external ? (
              <a
                key={item._id || item.label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
              >
                {content}
              </a>
            ) : (
              <Link key={item._id || item.label} to={href} onClick={onClose}>
                {content}
              </Link>
            );
          })}
          {ctaButton ? (
            <div className="pt-8">
              <Link
                to={sanitizeHref(ctaButton.url)}
                onClick={onClose}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-brand text-white font-semibold px-7 py-3.5 text-sm shadow-[0_8px_24px_rgba(79,70,229,0.28)] hover:brightness-110 transition-all"
              >
                {ctaButton.label} <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ) : null}
        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E4E4E7] pt-5 text-xs text-[#52525B]">
          {company?.contact?.email ? (
            <a href={`mailto:${company.contact.email}`} className="hover:text-[#09090B]">
              {company.contact.email}
            </a>
          ) : (
            <span />
          )}
          <div className="flex flex-wrap gap-4">
            {socialLinks.map((s) => (
              <a
                key={s._id || s.platform}
                href={sanitizeHref(s.url)}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#09090B] transition-colors"
              >
                {s.platform}
              </a>
            ))}
          </div>
        </div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);

export default MobileMenu;
