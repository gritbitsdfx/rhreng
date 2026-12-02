import { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { COMPANY, type PageRoute } from '../data/rhrData';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(page, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-surface-container-lowest border-b border-outline-variant">
      {/* Dispatch Strip */}
      <div className="hidden sm:block border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-page-margin py-2 flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-md">
            <span className="font-mono text-label-sm uppercase text-primary tabular-nums">
              {COMPANY.locationBanner}
            </span>
            <span className="hidden md:inline text-outline" aria-hidden="true">
              |
            </span>
            <span className="hidden md:inline font-mono text-label-sm uppercase text-on-surface-variant tabular-nums">
              {COMPANY.tagline}
            </span>
          </div>
          <a
            href={COMPANY.phoneHref}
            className="inline-flex items-center gap-gutter-xs font-mono text-label-sm uppercase text-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change tabular-nums whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>SHOP DESK: {COMPANY.phoneDisplay}</span>
          </a>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-page-margin h-20 flex items-center justify-between gap-gutter-lg">
        {/* Brand Mark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home', 'top');
          }}
          className="flex items-center gap-gutter-md group shrink-0"
        >
          <div className="w-10 h-10 bg-primary-container border border-outline flex items-center justify-center rounded-sm group-hover:border-secondary transition-colors duration-state-change ease-state-change shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 4H14L19 9V20H3V4Z" stroke="#C0C7D6" strokeWidth="2" />
              <path d="M7 10H13M7 14H15" stroke="#D97724" strokeWidth="2" />
            </svg>
          </div>
          <div className="flex flex-col">
            <span className="font-title text-title-lg text-on-surface tracking-tight uppercase leading-none whitespace-nowrap">
              {COMPANY.brandShort}
            </span>
            <span className="hidden sm:block font-mono text-label-sm text-on-surface-variant uppercase whitespace-nowrap">
              {COMPANY.brandSub}
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-gutter-xl">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'services');
            }}
            className="font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#capabilities"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'capabilities');
            }}
            className="font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            Machining Specs
          </a>
          <a
            href="#heritage"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'heritage');
            }}
            className="font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0"
          >
            History &amp; Team
          </a>
          <a
            href="/location"
            aria-current={currentPage === 'location' ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('location', 'top');
            }}
            className={`font-label text-label-lg uppercase transition-colors duration-state-change ease-state-change whitespace-nowrap shrink-0 ${
              currentPage === 'location'
                ? 'text-secondary border-b-2 border-secondary pb-1'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Shop Location
          </a>
        </nav>

        {/* Primary Direct Contact Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-gutter-sm shrink-0">
          {currentPage === 'location' ? (
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2.5 sm:py-3 bg-secondary text-on-secondary rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              <span>Contact Shop</span>
            </a>
          ) : (
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('home', 'contact');
              }}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md sm:px-gutter-lg py-2.5 sm:py-3 bg-secondary text-on-secondary rounded-sm font-label text-label-lg uppercase tracking-wider hover:bg-secondary-container hover:text-on-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              <span>Contact Shop</span>
            </a>
          )}

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 bg-surface-container border border-outline-variant rounded-sm text-on-surface hover:border-secondary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-outline-variant bg-surface-container-low px-page-margin py-gutter-md flex flex-col gap-gutter-sm"
        >
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'services');
            }}
            className="py-2.5 font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface border-b border-outline-variant"
          >
            Services
          </a>
          <a
            href="#capabilities"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'capabilities');
            }}
            className="py-2.5 font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface border-b border-outline-variant"
          >
            Machining Specs
          </a>
          <a
            href="#heritage"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home', 'heritage');
            }}
            className="py-2.5 font-label text-label-lg uppercase text-on-surface-variant hover:text-on-surface border-b border-outline-variant"
          >
            History &amp; Team
          </a>
          <a
            href="/location"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('location', 'top');
            }}
            className={`py-2.5 font-label text-label-lg uppercase border-b border-outline-variant ${
              currentPage === 'location' ? 'text-secondary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Shop Location
          </a>
          <a
            href={COMPANY.phoneHref}
            className="pt-2 inline-flex items-center gap-gutter-xs font-mono text-label-sm uppercase text-secondary tabular-nums"
          >
            <Phone className="w-4 h-4" aria-hidden="true" />
            <span>SHOP DESK: {COMPANY.phoneDisplay}</span>
          </a>
        </nav>
      )}
    </header>
  );
}
