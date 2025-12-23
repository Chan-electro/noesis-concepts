import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Section from '../components/Section';

const services = [
  {
    title: "Exhibition Booth Design",
    description: "We create distinct brand architectures for trade shows. Whether modular or custom-fabricated, our booths are designed to maximize footfall, facilitate conversation, and reinforce brand authority.",
    includes: ["Concept Layouts", "3D Visualization", "Technical Drawings", "On-site Supervision"]
  },
  {
    title: "Experiential Marketing",
    description: "Spaces that do more than display—they engage. We design pop-up activations, brand zones, and immersive installations that create tangible memories for audiences.",
    includes: ["Interactive Zones", "Pop-up Stores", "Brand Activations", "Sensory Design"]
  },
  {
    title: "Trade Fair Design",
    description: "For organizers and large collectives, we design master plans for pavilions and trade fairs that manage flow, zoning, and visual consistency across large footprints.",
    includes: ["Master Planning", "Wayfinding", "Common Area Design", "Pavilion Structures"]
  },
  {
    title: "Retail & Commercial Interiors",
    description: "Translating brand identity into permanent environments. We design showrooms, offices, and retail outlets that function seamlessly while telling a brand story.",
    includes: ["Space Planning", "Interior Design", "Furniture Specification", "Lighting Design"]
  },
  {
    title: "Production & Fabrication",
    description: "The bridge between digital render and physical reality. We manage a network of high-quality fabrication partners globally to ensure what is approved is exactly what is built.",
    includes: ["Material Selection", "Vendor Management", "Quality Control", "Logistics"]
  }
];

const Expertise: React.FC = () => {
  return (
    <PageTransition>
      <Section className="pt-40 pb-20 dark:bg-noesis-black bg-white dark:text-white text-noesis-black transition-colors duration-300">
        <div className="max-w-4xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-light"
          >
            Our Areas of <span className="text-noesis-blue">Expertise</span>
          </motion.h1>
          <p className="mt-8 text-xl font-light text-gray-500 max-w-2xl">
            We apply a consistent design philosophy across varying scales and functions.
          </p>
        </div>
      </Section>

      <Section className="dark:bg-noesis-black bg-white dark:text-white text-noesis-black transition-colors duration-300">
        <div className="max-w-5xl mx-auto space-y-24">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="grid grid-cols-1 md:grid-cols-12 gap-8 dark:border-gray-800 border-gray-100 border-b pb-16 last:border-0"
            >
              <div className="md:col-span-4">
                <h2 className="text-2xl md:text-3xl font-light dark:text-white text-noesis-black mb-4">{service.title}</h2>
                <div className="h-1 w-12 bg-noesis-blue"></div>
              </div>
              <div className="md:col-span-8">
                <p className="text-lg dark:text-gray-400 text-gray-600 font-light leading-relaxed mb-8">{service.description}</p>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">Includes</h4>
                  <div className="grid grid-cols-2 gap-4">
                    {service.includes.map((item, i) => (
                      <div key={i} className="flex items-center text-gray-500 text-sm">
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-3"></span>
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </PageTransition>
  );
};

export default Expertise;