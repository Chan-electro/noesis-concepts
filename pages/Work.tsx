import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import Section from '../components/Section';
import { ContainerScroll } from '../components/ui/container-scroll-animation';

const projects = [
  { id: 1, title: "AeroSpace Tech Expo", cat: "Exhibition", location: "Paris", img: "https://picsum.photos/1200/900?random=10" },
  { id: 2, title: "FinCore Summit", cat: "Event", location: "London", img: "https://picsum.photos/1200/900?random=11" },
  { id: 3, title: "Velvet Lounge", cat: "Retail", location: "Mumbai", img: "https://picsum.photos/1200/900?random=12" },
  { id: 4, title: "Solaris Pavilion", cat: "Exhibition", location: "Dubai", img: "https://picsum.photos/1200/900?random=13" },
  { id: 5, title: "NeoGen Lab", cat: "Commercial", location: "Singapore", img: "https://picsum.photos/1200/900?random=14" },
  { id: 6, title: "Artisan Collective", cat: "Experiential", location: "New York", img: "https://picsum.photos/1200/900?random=15" },
];

const Work: React.FC = () => {
  return (
    <PageTransition>
      {/* Featured Project Scroll Animation */}
      <section className="pt-20 md:pt-24 dark:bg-noesis-black bg-white transition-colors duration-300 overflow-hidden">
        <ContainerScroll
            titleComponent={
               <div className="flex flex-col items-center px-4">
                  <h1 className="text-4xl md:text-8xl lg:text-9xl font-black mb-6 tracking-tighter dark:text-white text-noesis-black text-center">
                    SELECTED <span className="text-noesis-blue">WORK.</span>
                  </h1>
                   <p className="text-base md:text-2xl font-medium text-gray-500 max-w-3xl leading-relaxed text-center mb-10">
                    A collection of spaces designed with intent and executed with precision.
                   </p>
               </div>
            }
         >
            <div className="relative w-full h-full group cursor-pointer">
                <img 
                    src="https://picsum.photos/1920/1080?random=99" 
                    alt="Featured Project: Zenith Pavilion" 
                    className="w-full h-full object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 md:p-12">
                     <span className="text-noesis-blue text-xs md:text-sm font-bold uppercase tracking-widest mb-2">Featured Project</span>
                     <h2 className="text-white text-2xl md:text-5xl font-black">Zenith Future Pavilion, Tokyo</h2>
                </div>
            </div>
         </ContainerScroll>
      </section>

      {/* Grid of other projects */}
      <Section className="pt-0 px-0 md:px-0 dark:bg-noesis-black bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-[4/3] overflow-hidden bg-gray-100 cursor-pointer border-t border-b md:border dark:border-white/20 border-white/50"
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center p-8 text-center">
                <span className="text-noesis-blue text-xs md:text-sm font-bold uppercase tracking-widest mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{project.cat} • {project.location}</span>
                <h3 className="text-white text-3xl md:text-5xl font-black translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>
    </PageTransition>
  );
};

export default Work;