import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from './Logo';
import { ShimmerButton } from './ui/shimmer-button';
import { useTheme } from './ThemeContext';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Expertise', path: '/expertise' },
  { name: 'Work', path: '/work' },
  { name: 'Global', path: '/global' },
  { name: 'Contact', path: '/contact' },
];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Dynamic background based on theme and scroll state
  // Dark Mode: Transparent -> Black/80
  // Light Mode: Transparent -> White/80 (with dark text)
  const bgClass = scrolled || isOpen 
    ? 'dark:bg-noesis-black/80 bg-white/80 backdrop-blur-md border-b dark:border-white/10 border-gray-200' 
    : 'bg-transparent border-b border-transparent';

  const textColorClass = scrolled && theme === 'light' && !isOpen
    ? 'text-noesis-black'
    : 'text-gray-300';
    
  const activeColorClass = 'text-noesis-blue';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgClass} h-20 md:h-24 flex items-center`}>
      <div className="container mx-auto px-4 md:px-6 lg:px-12 flex justify-between items-center">
        <Link to="/" className="z-50 relative block scale-90 md:scale-100 origin-left">
          {/* Logo color adapts to theme if scrolled, otherwise keeps light for hero contrast usually, 
              but for generic pages in light mode we might need dark logo. 
              Simplification: Auto switch based on theme for now. */}
          <Logo color={theme === 'light' && scrolled ? 'dark' : 'light'} />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 lg:space-x-10">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`text-[10px] lg:text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 hover:text-noesis-blue ${
                location.pathname === item.path ? activeColorClass : (theme === 'light' && scrolled ? 'text-gray-600' : 'text-gray-300')
              }`}
            >
              {item.name}
            </Link>
          ))}
          
          <button 
            onClick={toggleTheme} 
            className={`p-2 rounded-full transition-colors ${theme === 'light' && scrolled ? 'text-noesis-black hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <Link to="/contact">
            <ShimmerButton 
              className="shadow-2xl py-3 px-6 h-10 text-[10px] uppercase tracking-[0.2em] font-bold" 
              background="#0033FF" 
              shimmerColor="#88CCFF"
              borderRadius="0px"
            >
               Start Project
            </ShimmerButton>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden z-50 flex items-center gap-4">
           <button 
            onClick={toggleTheme} 
            className={`p-2 rounded-full transition-colors ${theme === 'light' && scrolled && !isOpen ? 'text-noesis-black' : 'text-white'}`}
          >
            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          
          <button onClick={() => setIsOpen(!isOpen)} className={`${theme === 'light' && scrolled && !isOpen ? 'text-noesis-black' : 'text-white'} focus:outline-none p-2 hover:text-noesis-blue transition-colors`}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Full Screen Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 top-0 dark:bg-noesis-black bg-white z-40 flex flex-col justify-center px-6"
            >
              <div className="flex flex-col space-y-6">
                {navItems.map((item, idx) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`text-3xl sm:text-4xl font-light uppercase tracking-tighter dark:text-white text-noesis-black border-b dark:border-white/10 border-gray-100 pb-4 sm:pb-6 flex justify-between items-center group ${
                      location.pathname === item.path ? 'text-noesis-blue' : ''
                    }`}
                  >
                    <span className="group-hover:translate-x-4 transition-transform duration-300">{item.name}</span>
                    <span className="text-xs text-gray-500 font-mono">0{idx + 1}</span>
                  </Link>
                ))}
                 <Link to="/contact" className="w-full mt-6">
                    <ShimmerButton className="w-full shadow-xl py-4 text-sm uppercase tracking-widest font-bold" background="#0033FF" borderRadius="0px">
                        Start a Project
                    </ShimmerButton>
                 </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

export default Navbar;