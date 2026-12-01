/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { RouterProvider, useRouter } from './components/RouterContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { DivisionsPage } from './pages/DivisionsPage';
import { ServicesPage } from './pages/ServicesPage';
import { FormsPage } from './pages/FormsPage';
import { CountriesPage } from './pages/CountriesPage';
import { ContactPage } from './pages/ContactPage';
import { PricingPage } from './pages/PricingPage';
import { FaqsPage } from './pages/FaqsPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { DeadlinesPage } from './pages/DeadlinesPage';
import { PortalPage } from './pages/PortalPage';
import { LegalPage } from './pages/LegalPage';

function RouteView() {
  const { path } = useRouter();
  const cleanPath = path.replace(/\/+$/, '') || '/';
  const segments = cleanPath.split('/').filter(Boolean);

  const renderPage = () => {
    if (cleanPath === '/') return <HomePage />;
    if (cleanPath === '/about') return <AboutPage />;
    if (segments[0] === 'divisions') return <DivisionsPage slug={segments[1]} />;
    if (segments[0] === 'services') return <ServicesPage slug={segments[1]} />;
    if (segments[0] === 'forms') return <FormsPage slug={segments[1]} />;
    if (segments[0] === 'countries') return <CountriesPage slug={segments[1]} />;
    if (cleanPath === '/contact') return <ContactPage />;
    if (cleanPath === '/pricing') return <PricingPage />;
    if (cleanPath === '/faqs') return <FaqsPage />;
    if (cleanPath === '/resources') return <ResourcesPage />;
    if (cleanPath === '/deadlines') return <DeadlinesPage />;
    if (cleanPath === '/portal') return <PortalPage />;
    if (cleanPath === '/privacy') return <LegalPage type="privacy" />;
    if (cleanPath === '/terms') return <LegalPage type="terms" />;
    if (cleanPath === '/cookies') return <LegalPage type="cookies" />;
    return <HomePage />;
  };

  return (
    <AnimatePresence mode="wait">
      <motion.main
        id="main-content"
        tabIndex={-1}
        key={cleanPath}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.22, ease: 'easeOut' }}
        className="focus:outline-none"
      >
        {renderPage()}
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#F2F6FB] text-[#102A45] overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-[#D99E32] focus:text-[#0F2C4C] focus:text-xs focus:font-semibold focus:rounded-[3px] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <Header />
        <div className="flex-1">
          <RouteView />
        </div>
        <Footer />
      </div>
    </RouterProvider>
  );
}
