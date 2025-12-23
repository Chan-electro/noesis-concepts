import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="dark:bg-noesis-black bg-gray-100 dark:text-white text-noesis-black pt-20 pb-10 transition-colors duration-300">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <div className="mb-6">
                {/* Logo color handled by component prop, strictly might want context here but relying on parent text color usually works if logo uses currentColor, but logo takes prop. */}
                {/* We can just use 'light' for dark mode and 'dark' for light mode if we want, but Logo component expects specific prop. */}
                {/* For footer, let's stick to a neutral look or match text. */}
               <Logo color="light" className="dark:block hidden" />
               <Logo color="dark" className="dark:hidden block" />
            </div>
            <p className="text-gray-500 max-w-sm text-sm leading-relaxed">
              Designing experiences that think before they exist. 
              Since 2012, delivering spatial design projects across diverse geographies, industries, and scales.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase mb-6 text-noesis-blue">Studio</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><Link to="/about" className="hover:text-noesis-blue transition-colors">About Us</Link></li>
              <li><Link to="/expertise" className="hover:text-noesis-blue transition-colors">Expertise</Link></li>
              <li><Link to="/work" className="hover:text-noesis-blue transition-colors">Selected Work</Link></li>
              <li><Link to="/process" className="hover:text-noesis-blue transition-colors">Process</Link></li>
              <li><Link to="/global" className="hover:text-noesis-blue transition-colors">Global Presence</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold tracking-widest uppercase mb-6 text-noesis-blue">Connect</h4>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="mailto:hello@noesisconcepts.com" className="hover:text-noesis-blue transition-colors">hello@noesisconcepts.com</a></li>
              <li><span className="block">Mumbai, India</span></li>
              <li><Link to="/contact" className="hover:text-noesis-blue transition-colors">Start a Conversation</Link></li>
              <li className="pt-4 flex space-x-4">
                 <span className="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:border-noesis-blue hover:text-noesis-blue transition-all cursor-pointer">In</span>
                 <span className="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center hover:border-noesis-blue hover:text-noesis-blue transition-all cursor-pointer">Ig</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Noesis Concepts. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Use</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;