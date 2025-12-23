import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SmoothScroll from './components/SmoothScroll';
import Home from './pages/Home';
import About from './pages/About';
import Expertise from './pages/Expertise';
import Work from './pages/Work';
import Process from './pages/Process';
import Global from './pages/Global';
import Insights from './pages/Insights';
import Contact from './pages/Contact';
import { ThemeProvider } from './components/ThemeContext';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <SmoothScroll>
        <HashRouter>
          <ScrollToTop />
          <div className="flex flex-col min-h-screen font-sans antialiased bg-gray-50 text-noesis-black dark:bg-noesis-black dark:text-white transition-colors duration-300 selection:bg-noesis-blue selection:text-white overflow-x-hidden">
            <Navbar />
            <main className="flex-grow w-full">
              <AnimatePresence mode="wait">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/expertise" element={<Expertise />} />
                  <Route path="/work" element={<Work />} />
                  <Route path="/process" element={<Process />} />
                  <Route path="/global" element={<Global />} />
                  <Route path="/insights" element={<Insights />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </AnimatePresence>
            </main>
            <Footer />
          </div>
        </HashRouter>
      </SmoothScroll>
    </ThemeProvider>
  );
};

export default App;