import { COMPANY, type PageRoute } from '../data/rhrData';

interface FooterProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
}

export function Footer({ currentPage, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-outline-variant bg-surface-container-lowest py-gutter-xl">
      <div className="max-w-7xl mx-auto px-page-margin flex flex-col md:flex-row items-start md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <span className="font-headline text-title-md text-on-surface uppercase">
            {COMPANY.legalName}
          </span>
          <span className="font-mono text-label-sm uppercase text-on-surface-variant tabular-nums">
            © 2026 {COMPANY.legalName} • 13 LONGCLAW DR, MILNERTON, CAPE TOWN, 7441
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-lg">
          <a
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'services');
            }}
            className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            Services
          </a>
          <a
            href="#capabilities"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'capabilities');
            }}
            className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            Specs
          </a>
          <a
            href="#heritage"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', 'heritage');
            }}
            className="font-mono text-label-sm uppercase text-on-surface-variant hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            History &amp; Team
          </a>
          <a
            href="/location"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('location', 'top');
            }}
            className={`font-mono text-label-sm uppercase transition-colors duration-state-change ease-state-change whitespace-nowrap ${
              currentPage === 'location'
                ? 'text-secondary'
                : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            Shop Location
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              if (currentPage === 'location') {
                onNavigate('location', 'inquiry');
              } else {
                onNavigate('home', 'contact');
              }
            }}
            className="font-mono text-label-sm uppercase text-secondary hover:text-on-surface transition-colors duration-state-change ease-state-change whitespace-nowrap"
          >
            Contact Shop
          </a>
        </div>
      </div>
    </footer>
  );
}
