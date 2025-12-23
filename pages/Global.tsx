import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Section from '../components/Section';
import { MapPin } from 'lucide-react';

const Global: React.FC = () => {
  return (
    <PageTransition>
      <Section className="pt-40 pb-20 dark:bg-noesis-black bg-gray-50 dark:text-white text-noesis-black min-h-screen flex flex-col justify-center">
        <div className="max-w-5xl mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-16"
          >
            <h1 className="text-4xl md:text-6xl font-light mb-6">Designed in India. <br/><span className="text-noesis-blue">Executed Worldwide.</span></h1>
            <p className="text-gray-500 text-xl font-light max-w-2xl leading-relaxed">
              We eliminate the complexity of cross-border execution. With a centralized design team in Mumbai and a vetted network of global production partners, we ensure your brand looks the same in Frankfurt as it does in Dubai.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 mt-16">
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.2 }}
              className="border-t dark:border-gray-800 border-gray-200 pt-6"
            >
              <MapPin className="text-noesis-blue mb-4 w-6 h-6" />
              <h3 className="text-xl font-medium mb-2">Europe</h3>
              <p className="text-gray-500 font-light">Germany, France, UK, Italy, Spain</p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.3 }}
              className="border-t dark:border-gray-800 border-gray-200 pt-6"
            >
              <MapPin className="text-noesis-blue mb-4 w-6 h-6" />
              <h3 className="text-xl font-medium mb-2">Middle East</h3>
              <p className="text-gray-500 font-light">UAE, Saudi Arabia, Qatar, Bahrain</p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="border-t dark:border-gray-800 border-gray-200 pt-6"
            >
              <MapPin className="text-noesis-blue mb-4 w-6 h-6" />
              <h3 className="text-xl font-medium mb-2">Asia Pacific</h3>
              <p className="text-gray-500 font-light">Singapore, Hong Kong, Thailand, India</p>
            </motion.div>
          </div>
        </div>
      </Section>
    </PageTransition>
  );
};

export default Global;