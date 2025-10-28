import React, { useState, useEffect, lazy, Suspense } from 'react';
import Header from '../components/layout/Header';
import Hero from '../components/sections/Hero';
import Footer from '../components/layout/Footer';
import ScrollToTopButton from '../components/common/ScrollToTopButton';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../data/translations';

export type Page = 'portfolio' | 'todo-app' | 'weather-app' | 'ecommerce-app' | 'works' | 'contact-form';

// Lazy load sections and pages
const About = lazy(() => import('../components/sections/About'));
const Skills = lazy(() => import('../components/sections/Skills'));
const Projects = lazy(() => import('../components/sections/Projects'));
const Contact = lazy(() => import('../components/sections/Contact'));
const TodoApp = lazy(() => import('./demos/TodoApp'));
const WeatherApp = lazy(() => import('./demos/WeatherApp'));
const EcommerceApp = lazy(() => import('./demos/EcommerceApp'));
const WorksPage = lazy(() => import('./demos/WorksPage'));
const ContactFormPage = lazy(() => import('./demos/ContactFormPage'));

const LoadingSpinner: React.FC = () => (
  <div className="flex justify-center items-center min-h-screen">
    <div className="w-16 h-16 border-4 border-cyan-400 border-dashed rounded-full animate-spin"></div>
  </div>
);

const SectionLoader: React.FC = () => (
  <div className="h-96 flex justify-center items-center">
    <div className="w-12 h-12 border-4 border-cyan-400/50 border-t-cyan-400 rounded-full animate-spin"></div>
  </div>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('portfolio');
  const [isFading, setIsFading] = useState(false);
  const { language } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = translations[language].pageTitle;
  }, [language]);

  const navigateTo = (page: Page) => {
    if (page === currentPage) return;
    setIsFading(true);
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo(0, 0);
      setIsFading(false);
    }, 300); // Match transition duration
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'todo-app':
        return <Suspense fallback={<LoadingSpinner />}><TodoApp onBack={() => navigateTo('portfolio')} /></Suspense>;
      case 'weather-app':
        return <Suspense fallback={<LoadingSpinner />}><WeatherApp onBack={() => navigateTo('portfolio')} /></Suspense>;
      case 'ecommerce-app':
        return <Suspense fallback={<LoadingSpinner />}><EcommerceApp onBack={() => navigateTo('portfolio')} /></Suspense>;
      case 'works':
        return <Suspense fallback={<LoadingSpinner />}><WorksPage onBack={() => navigateTo('portfolio')} onNavigate={navigateTo} /></Suspense>;
      case 'contact-form':
        return <Suspense fallback={<LoadingSpinner />}><ContactFormPage onBack={() => navigateTo('portfolio')} /></Suspense>;
      default:
        return (
          <>
            <Header />
            <main className="container mx-auto px-6 md:px-12 lg:px-20">
              <Hero onNavigate={navigateTo} />
              <Suspense fallback={<SectionLoader />}>
                <About />
                <Skills />
                <Projects onNavigate={navigateTo} />
                <Contact onNavigate={navigateTo} />
              </Suspense>
            </main>
            <Footer />
            <ScrollToTopButton />
          </>
        );
    }
  };

  return (
    <div className={`min-h-screen font-sans transition-opacity duration-300 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}>
      {renderPage()}
    </div>
  );
};

export default App;
