import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Section from '../components/Section';

const articles = [
  { date: "Oct 2023", category: "Design Philosophy", title: "Why White Space is the Most Important Material", readTime: "4 min read" },
  { date: "Sep 2023", category: "Trends", title: "The Shift from Product Display to Brand Immersion", readTime: "5 min read" },
  { date: "Aug 2023", category: "Psychology", title: "Navigating the Subconscious: Wayfinding in Chaos", readTime: "6 min read" },
  { date: "Jul 2023", category: "Sustainability", title: "Modular Design as a Tool for Waste Reduction", readTime: "3 min read" },
];

const Insights: React.FC = () => {
  return (
    <PageTransition>
      <Section className="pt-40 pb-20 dark:bg-noesis-black bg-white dark:text-white text-noesis-black">
        <h1 className="text-4xl md:text-6xl font-light mb-12">Studio <span className="text-noesis-blue">Insights</span></h1>
        
        <div className="grid grid-cols-1 gap-12 max-w-4xl">
          {articles.map((article, index) => (
            <motion.article 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group cursor-pointer border-b dark:border-gray-800 border-gray-100 pb-12 last:border-0"
            >
              <div className="flex flex-col md:flex-row md:items-baseline gap-4 md:gap-8 mb-3">
                <span className="text-xs font-bold tracking-widest uppercase text-noesis-blue">{article.category}</span>
                <span className="text-sm text-gray-500">{article.date}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-normal dark:text-white text-noesis-black group-hover:text-noesis-blue transition-colors mb-3">
                {article.title}
              </h2>
              <div className="flex items-center text-sm text-gray-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0 duration-300">
                Read Article <span className="ml-2">&rarr;</span>
              </div>
            </motion.article>
          ))}
        </div>
      </Section>
    </PageTransition>
  );
};

export default Insights;