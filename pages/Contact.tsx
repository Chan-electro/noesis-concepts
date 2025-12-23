import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Section from '../components/Section';
import Button from '../components/Button';

const Contact: React.FC = () => {
  return (
    <PageTransition>
      <Section className="pt-40 pb-20 dark:bg-noesis-black bg-white dark:text-white text-noesis-black">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-light mb-8"
            >
              Start the <span className="text-noesis-blue">Conversation</span>
            </motion.h1>
            <p className="text-xl font-light text-gray-500 mb-12 leading-relaxed">
              Tell us about your project, timeline, or challenge. <br/>
              We’ll respond with clarity and intent.
            </p>
            
            <div className="space-y-8 text-gray-500 font-light">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-noesis-blue mb-2">Studio</h4>
                <p>Noesis Concepts, Mumbai, India</p>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-noesis-blue mb-2">Email</h4>
                <a href="mailto:hello@noesisconcepts.com" className="hover:text-noesis-blue transition-colors">hello@noesisconcepts.com</a>
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-noesis-blue mb-2">Phone</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="dark:bg-white/5 bg-gray-50 p-10 lg:p-14"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Name</label>
                  <input type="text" className="w-full bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 p-4 focus:outline-none focus:border-noesis-blue transition-colors dark:text-white" placeholder="Jane Doe" />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Company</label>
                  <input type="text" className="w-full bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 p-4 focus:outline-none focus:border-noesis-blue transition-colors dark:text-white" placeholder="Company Ltd" />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Email</label>
                <input type="email" className="w-full bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 p-4 focus:outline-none focus:border-noesis-blue transition-colors dark:text-white" placeholder="jane@company.com" />
              </div>
              
              <div className="space-y-2">
                 <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Message</label>
                <textarea rows={5} className="w-full bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 p-4 focus:outline-none focus:border-noesis-blue transition-colors resize-none dark:text-white" placeholder="Tell us about your project..."></textarea>
              </div>

              <Button onClick={() => alert("Thank you. We will be in touch.")} variant="primary" className="w-full justify-center">Send Message</Button>
            </form>
          </motion.div>
        </div>
      </Section>
    </PageTransition>
  );
};

export default Contact;