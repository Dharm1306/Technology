import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import { isExternalUrl, sanitizeHref } from '../../utils/validateUrl';

const Footer = ({
  footer,
  company,
  socialLinks = [],
  platforms = [],
  services = [],
  hideCta = false,
}) => {
  const year = new Date().getFullYear();
  if (!footer && !company) return null;

  const navLinks = footer?.navigationLinks || [];
  const legalLinks = footer?.legalLinks || [];
  const contact = company?.contact || {};
  const brandName = company?.companyName || '';
  const locationText = [contact.address, contact.city, contact.country]
    .filter(Boolean)
    .join(', ');
  const footerServices = footer?.showServices !== false ? services.slice(0, 6) : [];

  return (
    <footer className="relative bg-white text-[#09090B] border-t border-[#E4E4E7] pt-20 pb-10 overflow-hidden">
      <div className="section-container relative z-10">
        {!hideCta && (footer?.heading || footer?.ctaButton?.label) ? (
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 mb-16 border-b border-[#E4E4E7]">
            <div className="max-w-2xl space-y-3">
              {footer?.heading ? (
                <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-[#09090B] leading-[1.04] tracking-[-0.04em]">
                  {footer.heading}
                </h2>
              ) : null}
              {footer?.subHeading ? (
                <p className="text-[#52525B] text-base md:text-lg leading-relaxed">
                  {footer.subHeading}
                </p>
              ) : null}
            </div>
            {footer?.ctaButton?.label ? (
              <Link
                to={sanitizeHref(footer.ctaButton.url || '/contact')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-brand hover:brightness-110 text-white font-semibold px-7 py-4 text-sm md:text-[15px] shadow-[0_8px_24px_rgba(79,70,229,0.28)] transition-all shrink-0 w-fit"
              >
                <span>{footer.ctaButton.label}</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            ) : null}
          </div>
        ) : null}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-[#09090B]">
              {company?.logo?.url ? (
                <img
                  src={company.logo.url}
                  alt={company.logo.altText || brandName}
                  className="h-8 w-auto object-contain"
                />
              ) : (
                <BrandMark className="w-8 h-8" />
              )}
              {brandName ? (
                <span className="font-heading text-sm font-bold uppercase tracking-tight">
                  {brandName}
                </span>
              ) : null}
            </Link>
            {footer?.description || company?.tagline ? (
              <p className="text-sm text-[#52525B] max-w-xs leading-relaxed">
                {footer?.description || company?.tagline}
              </p>
            ) : null}
            {footer?.showSocialLinks !== false && socialLinks.length > 0 ? (
              <div className="flex flex-wrap gap-2 pt-2">
                {socialLinks.map((s) => (
                  <a
                    key={s._id || s.platform}
                    href={sanitizeHref(s.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full border border-[#E2E8F0] bg-white text-xs text-[#475569] hover:text-white hover:bg-gradient-brand hover:border-transparent transition-all"
                  >
                    {s.platform}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Navigation
            </p>
            <nav className="flex flex-col gap-2.5 text-sm">
              {navLinks.map((link) => {
                const href = sanitizeHref(link.url);
                const external = link.isExternal || isExternalUrl(href);
                return external ? (
                  <a
                    key={link.label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#52525B] hover:text-[#09090B] transition-colors w-fit"
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    key={link.label}
                    to={href}
                    className="text-[#52525B] hover:text-[#09090B] transition-colors w-fit"
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Services
            </p>
            {footerServices.length > 0 ? (
              <ul className="flex flex-col gap-2.5 text-sm">
                {footerServices.map((svc) => (
                  <li key={svc._id || svc.slug}>
                    <Link
                      to={`/services/${svc.slug}`}
                      className="text-[#52525B] hover:text-[#09090B] transition-colors"
                    >
                      {svc.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-accent text-[10px] uppercase tracking-[0.16em] text-[#71717A]">
              Contact
            </p>
            <div className="space-y-3 text-sm text-[#52525B]">
              {contact.email ? (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-start gap-2.5 hover:text-[#09090B] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                  <span>{contact.email}</span>
                </a>
              ) : null}
              {contact.phone ? (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#4F46E5] shrink-0" />
                  <span>{contact.phone}</span>
                </div>
              ) : null}
              {locationText ? (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                  <span>{locationText}</span>
                </div>
              ) : null}
            </div>
            {footer?.showPlatforms !== false && platforms.length > 0 ? (
              <div className="pt-2 flex flex-wrap gap-3">
                {platforms.map((p) => (
                  <a
                    key={p._id || p.name}
                    href={sanitizeHref(p.profileUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#4F46E5] hover:text-[#7C3AED] underline underline-offset-4"
                  >
                    {p.name}
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-[#E4E4E7] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>
            &copy; {year} {footer?.copyrightText || brandName}
          </p>
          <div className="flex flex-wrap gap-5">
            {legalLinks.map((l) => (
              <Link
                key={l.label}
                to={sanitizeHref(l.url)}
                className="hover:text-[#09090B] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
