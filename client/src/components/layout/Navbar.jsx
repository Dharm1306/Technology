import React, { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu } from 'lucide-react';
import BrandMark from '../common/BrandMark';
import MobileMenu from './MobileMenu';
import { isExternalUrl, sanitizeHref } from '../../utils/validateUrl';

const Navbar = ({ company, navigation = [], socialLinks = [] }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerItems = navigation.filter(
    (item) => item.location === 'header' || item.location === 'both'
  );
  const regularLinks = headerItems.filter((item) => !item.isButton);
  const ctaButton = headerItems.find((item) => item.isButton) || null;
  const brandName = company?.companyName || '';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="section-container">
          <div
            className={`flex items-center justify-between gap-4 rounded-full px-4 sm:px-6 py-2.5 transition-all duration-300 ${
              scrolled
                ? 'bg-white/92 backdrop-blur-xl border border-[#CBD5E1]/90 shadow-[0_12px_36px_rgba(79,70,229,0.08)]'
                : 'bg-white/85 backdrop-blur-md border border-[#E2E8F0]'
            }`}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 text-[#0F172A] shrink-0 hover:opacity-85 transition-opacity"
            >
              {company?.logo?.url ? (
                <img
                  src={company.logo.url}
                  alt={company.logo.altText || brandName || 'Logo'}
                  className="h-8 w-auto object-contain"
                />
              ) : (
                <BrandMark className="w-8 h-8" />
              )}
              {brandName ? (
                <span className="font-heading font-bold text-sm tracking-[-0.02em] uppercase whitespace-nowrap text-[#0F172A]">
                  {brandName}
                </span>
              ) : null}
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              {regularLinks.map((item) => {
                const href = sanitizeHref(item.url);
                const external = item.isExternal || isExternalUrl(href);

                const cls = (active = false) =>
                  `px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all whitespace-nowrap ${
                    active
                      ? 'bg-gradient-brand text-white shadow-[0_4px_14px_rgba(79,70,229,0.28)]'
                      : 'text-[#475569] hover:text-[#4F46E5] hover:bg-[#EEF2FF]'
                  }`;

                return external ? (
                  <a
                    key={item._id || item.label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cls(false)}
                  >
                    {item.label}
                  </a>
                ) : (
                  <NavLink
                    key={item._id || item.label}
                    to={href}
                    end={href === '/'}
                    className={({ isActive }) => cls(isActive)}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              {ctaButton ? (
                <Link
                  to={sanitizeHref(ctaButton.url)}
                  className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-brand hover:brightness-110 text-white px-5 py-2 text-xs md:text-[13px] font-semibold shadow-[0_6px_20px_rgba(79,70,229,0.28)] transition-all whitespace-nowrap"
                >
                  <span>{ctaButton.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              ) : null}

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#EEF2FF] hover:text-[#4F46E5] transition-colors"
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        links={regularLinks}
        ctaButton={ctaButton}
        company={company}
        socialLinks={socialLinks}
      />
    </>
  );
};

export default Navbar;
