import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Section from '../components/Section';

const steps = [
  { number: "01", title: "Discovery", desc: "We listen. We ask difficult questions about your brand goals, target audience, and the physical constraints of the space." },
  { number: "02", title: "Concept Development", desc: "We translate insights into spatial narratives. This phase explores flow, form, and functionality through sketches and mood boards." },
  { number: "03", title: "Design & Engineering", desc: "We refine the chosen concept into technical reality. CAD drawings, material specifications, and lighting plans are finalized." },
  { number: "04", title: "Production & Execution", desc: "We oversee fabrication off-site and installation on-site. Our team manages vendors to ensure quality matches the render." },
  { number: "05", title: "Delivery & Support", desc: "We hand over a flawless space. We remain available for support during the event to handle unforeseen needs." }
];

const Process: React.FC = () => {
  return (
    <PageTransition>
      <Section className="pt-40 pb-20 dark:bg-gray-900 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-light mb-8 dark:text-white text-noesis-black">Our <span className="text-noesis-blue">Process</span></h1>
          <p className="text-gray-500 text-lg font-light max-w-2xl mx-auto">
            Creativity needs structure to succeed. We follow a rigorous five-step methodology to ensure consistency and quality.
          </p>
        </div>
      </Section>

      <Section className="dark:bg-noesis-black bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-0">
            {steps.map((step, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col md:flex-row gap-8 md:gap-16 py-12 border-b dark:border-white/10 border-gray-100 last:border-0 group dark:hover:bg-white/5 hover:bg-gray-50 transition-colors px-4 -mx-4 rounded-lg"
              >
                <div className="text-5xl md:text-6xl font-thin dark:text-gray-700 text-gray-200 group-hover:text-noesis-blue transition-colors">
                  {step.number}
                </div>
                <div>
                  <h3 className="text-2xl font-normal dark:text-white text-noesis-black mb-4">{step.title}</h3>
                  <p className="dark:text-gray-400 text-gray-600 font-light leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </Section>
    </PageTransition>
  );
};

export default Process;