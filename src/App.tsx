import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { type DivisionId, type PageRoute } from './data/rhrData';
import { HomePage } from './pages/HomePage';
import { LocationPage } from './pages/LocationPage';

function getInitialPage(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const path = window.location.pathname.toLowerCase();
  if (path === '/location' || path === '/contact' || window.location.hash === '#location') {
    return 'location';
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(getInitialPage);
  const [selectedDivision, setSelectedDivision] = useState<DivisionId>('truck-repair');

  useEffect(() => {
    document.title =
      currentPage === 'location'
        ? 'RHR Engineering — Contact & Location'
        : 'RHR Engineering — Heavy Truck Repair & Precision Manufacturing';
  }, [currentPage]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getInitialPage());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = useCallback(
    (page: PageRoute, sectionId?: string) => {
      const targetUrl =
        page === 'location'
          ? `/location${sectionId && sectionId !== 'top' ? `#${sectionId}` : ''}`
          : `/${sectionId && sectionId !== 'top' ? `#${sectionId}` : ''}`;

      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }

      if (page !== currentPage) {
        setCurrentPage(page);
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (sectionId && sectionId !== 'top') {
              const el = document.getElementById(sectionId);
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                return;
              }
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
        });
      } else if (sectionId && sectionId !== 'top') {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPage],
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />

      <main id="top" className="flex-1">
        {currentPage === 'location' ? (
          <LocationPage />
        ) : (
          <HomePage
            selectedDivision={selectedDivision}
            onSelectDivision={setSelectedDivision}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}
