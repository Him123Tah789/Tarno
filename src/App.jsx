import { useState, useEffect } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { AppProvider } from './context/AppContext';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import BirthdayModal from './components/BirthdayModal';
import Dashboard from './pages/Dashboard';
import Routine from './pages/Routine';
import Tasks from './pages/Tasks';
import Notes from './pages/Notes';
import StudyTracker from './pages/StudyTracker';
import Goals from './pages/Goals';
import PilotJourney from './pages/PilotJourney';
import Puzzles from './pages/Puzzles';
import Settings from './pages/Settings';

const VALID_PAGES = new Set([
  'dashboard',
  'routine',
  'tasks',
  'notes',
  'study',
  'goals',
  'pilot-journey',
  'puzzles',
  'settings',
]);

function getInitialPage() {
  const hash = window.location.hash.replace(/^#/, '');
  return VALID_PAGES.has(hash) ? hash : 'dashboard';
}

function SkyboundShell() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (VALID_PAGES.has(hash)) {
        setActivePage(hash);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (pageId) => {
    const target = VALID_PAGES.has(pageId) ? pageId : 'dashboard';
    setActivePage(target);
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (activePage) {
      case 'routine':
        return <Routine />;
      case 'tasks':
        return <Tasks />;
      case 'notes':
        return <Notes />;
      case 'study':
        return <StudyTracker />;
      case 'goals':
        return <Goals />;
      case 'pilot-journey':
        return <PilotJourney />;
      case 'puzzles':
        return <Puzzles />;
      case 'settings':
        return <Settings />;
      case 'dashboard':
      default:
        return <Dashboard onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#101D32] transition-colors duration-200 dark:bg-[#0B1424] dark:text-[#E9F3FC]">
      <Sidebar
        activePage={activePage}
        onNavigate={handleNavigate}
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex min-h-screen flex-col lg:pl-[264px]">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenMenu={() => setMobileMenuOpen(true)}
        />

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {renderPage()}
        </main>
      </div>

      <BirthdayModal />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <SkyboundShell />
      </AppProvider>
    </LanguageProvider>
  );
}
