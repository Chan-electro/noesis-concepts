import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Section from '../components/Section';

const About: React.FC = () => {
  return (
    <PageTransition>
      <Section className="pt-32 md:pt-48 pb-16 md:pb-24 dark:bg-noesis-black bg-white dark:text-white text-noesis-black">
        <div className="max-w-6xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black mb-12 md:mb-20 tracking-tighter leading-none"
          >
            A STUDIO BUILT <br/> ON <span className="text-noesis-blue">THOUGHT.</span>
          </motion.h1>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16">
            <div className="md:col-span-4">
              <div className="border-t-4 border-noesis-blue pt-4 md:pt-6">
                <span className="text-5xl md:text-7xl font-black block tracking-tighter">2012</span>
                <span className="text-xs md:text-base font-bold text-gray-500 uppercase tracking-widest mt-2 block">Established</span>
              </div>
            </div>
            
            <div className="md:col-span-8 space-y-6 md:space-y-10 text-lg md:text-2xl font-medium dark:text-gray-300 text-gray-800 leading-relaxed">
              <p>
                Noesis Concepts was founded with a singular vision: <strong className="dark:text-white text-noesis-black">to bring intellectual rigour to the chaotic world of spatial design.</strong> We are not just an event agency; we are a multidisciplinary design studio that balances unbridled creativity with strict engineering discipline.
              </p>
              <p>
                Headquartered in Mumbai but operating globally, our work is characterized by a "thinking-first" approach. We believe that true impact doesn't come from noise or scale alone, but from the precision of the idea behind it.
              </p>
              <p className="text-gray-500">
                With senior-level involvement on every single project, we ensure that the gap between concept and execution is non-existent.
              </p>
            </div>
          </div>
        </div>
      </Section>

      <Section className="dark:bg-white bg-gray-100 text-noesis-black">
        <div className="max-w-6xl mx-auto">
           <h2 className="text-xs md:text-base font-black tracking-widest uppercase mb-10 md:mb-16 text-gray-400">Our Beliefs</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
             {[
               { title: "Thinking Precedes Form", text: "We never draw a line until we understand the why. Strategy dictates the structure." },
               { title: "Simplicity Enhances Impact", text: "We strip away the non-essential to let the core message resonate louder." },
               { title: "Execution Defines Credibility", text: "A great idea poorly built is a failure. We obsess over finish and detail." }
             ].map((belief, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, y: 30 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: i * 0.1 }}
               >
                 <h3 className="text-2xl md:text-3xl font-black text-noesis-black mb-4 md:mb-6 leading-tight">{belief.title}</h3>
                 <p className="text-base md:text-lg text-gray-600 font-medium leading-relaxed">{belief.text}</p>
               </motion.div>
             ))}
           </div>
        </div>
      </Section>
    </PageTransition>
  );
};

export default About;