// @ts-nocheck
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import Section from '../components/Section';
import { Box, Layers, Globe, PenTool, Layout, ArrowRight } from 'lucide-react';

// New UI Components
import NeuralNetworkHero from '../components/ui/neural-network-hero';
import { ContainerScroll } from '../components/ui/container-scroll-animation';
import { GlowingEffect } from '../components/ui/glowing-effect';
import { ShimmerButton } from '../components/ui/shimmer-button';
import TextReveal from '../components/ui/text-reveal';
import { cn } from '../lib/utils';

const Home: React.FC = () => {
  return (
    <PageTransition>
      {/* 1. HERO SECTION: Theme Aware */}
      <NeuralNetworkHero
        title="INTELLIGENCE PRECEDES FORM"
        description="We architect silence in a noisy world. Noesis Concepts combines spatial psychology with rigorous engineering to create exhibitions that think before they exist."
        badgeText="Global Design Studio"
        badgeLabel="Est. 2012"
        microDetails={["Spatial Logic", "Global Execution", "Immersive Tech"]}
        ctaButtons={[
          { text: "Start a Conversation", href: "/contact", primary: true },
          { text: "View Our Work", href: "/work", primary: false }
        ]}
      />

      {/* 2. FEATURED WORK */}
      <section className="dark:bg-white bg-gray-100 relative z-10 -mt-10 md:-mt-20 rounded-t-[2rem] md:rounded-t-[3rem] overflow-hidden text-noesis-black transition-colors duration-300">
        <ContainerScroll
          titleComponent={
            <>
              <TextReveal
                text="Design is not"
                tag="h1"
                className="text-2xl md:text-4xl font-bold text-noesis-black mb-1 justify-center"
              />
              <TextReveal
                text="DECORATION."
                tag="h1"
                className="text-5xl sm:text-6xl md:text-[6rem] font-black leading-none text-noesis-blue mb-8 md:mb-12 justify-center"
                delay={0.3}
              />
              <p className="max-w-2xl mx-auto text-gray-500 text-sm md:text-lg font-light mb-8 md:mb-12 px-4">
                We strip away the non-essential to reveal environments that communicate clearly and perform powerfully on a global stage.
              </p>
            </>
          }
        >
          <img
            src="https://picsum.photos/3840/2160?random=1"
            alt="hero"
            height={720}
            width={1400}
            className="mx-auto rounded-none object-cover h-full object-left-top"
            draggable={false}
          />
        </ContainerScroll>
      </section>

      {/* 3. EXPERTISE GRID */}
      <Section className="dark:bg-noesis-black bg-white dark:text-white text-noesis-black transition-colors duration-300">
        <div className="mb-12 md:mb-20 text-center">
          <h2 className="text-3xl md:text-5xl font-light tracking-tighter mb-4">OUR EXPERTISE</h2>
          <p className="dark:text-gray-400 text-gray-600 font-light text-sm md:text-base">Precision in every dimension.</p>
        </div>

        <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:max-h-[34rem] xl:grid-rows-2">
          <GridItem
            area="md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]"
            icon={<Layout className="h-6 w-6 text-noesis-blue" />}
            title="Exhibition Design"
            description="Modular and custom structures optimized for brand impact and spatial flow."
          />
          <GridItem
            area="md:[grid-area:1/7/2/13] xl:[grid-area:2/1/3/5]"
            icon={<Box className="h-6 w-6 text-noesis-blue" />}
            title="Experiential Marketing"
            description="Immersive brand activations that engage the senses and create memory."
          />
          <GridItem
            area="md:[grid-area:2/1/3/7] xl:[grid-area:1/5/3/8]"
            icon={<Layers className="h-6 w-6 text-noesis-blue" />}
            title="Retail Interiors"
            description="Permanent environments designed for customer journey and conversion."
          />
          <GridItem
            area="md:[grid-area:2/7/3/13] xl:[grid-area:1/8/2/13]"
            icon={<PenTool className="h-6 w-6 text-noesis-blue" />}
            title="Production & Fabrication"
            description="End-to-end execution with rigorous quality control globally."
          />
          <GridItem
            area="md:[grid-area:3/1/4/13] xl:[grid-area:2/8/3/13]"
            icon={<Globe className="h-6 w-6 text-noesis-blue" />}
            title="Global Execution"
            description="One centralized design team in Mumbai. Executed perfectly in Berlin, Dubai, and New York."
          />
        </ul>
      </Section>

      {/* 4. CLOSING CTA */}
      <Section className="dark:bg-white bg-gray-100 text-center py-20 md:py-32 text-noesis-black transition-colors duration-300">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-noesis-black tracking-tighter mb-8 md:mb-12">
            READY TO BUILD <br /> THE <span className="text-noesis-blue">EXTRAORDINARY?</span>
          </h2>
          <Link to="/contact">
            <ShimmerButton
              className="shadow-2xl py-3 px-8 md:py-4 md:px-10 text-sm md:text-lg font-bold uppercase tracking-[0.2em]"
              background="#050505"
              borderRadius="0px"
            >
              Start a Conversation
            </ShimmerButton>
          </Link>
        </motion.div>
      </Section>
    </PageTransition >
  );
};

interface GridItemProps {
  area: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
  return (
    <li className={cn("min-h-[12rem] md:min-h-[14rem] list-none", area)}>
      <div className="relative h-full rounded-none dark:border-white/10 border-gray-200 border p-2 md:p-3">
        <div className="dark:block hidden">
          <GlowingEffect
            spread={40}
            glow={true}
            disabled={false}
            proximity={64}
            inactiveZone={0.01}
            borderWidth={1}
            variant="default"
          />
        </div>

        <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden dark:bg-noesis-black/80 bg-white p-6 shadow-sm dark:border-white/5 border-gray-100 border md:p-6 transition-colors duration-300">
          <div className="relative flex flex-1 flex-col justify-between gap-3">
            <div className="w-fit rounded-none dark:border-white/10 border-gray-200 border dark:bg-white/5 bg-gray-50 p-2">
              {icon}
            </div>
            <div className="space-y-2 md:space-y-3">
              <h3 className="pt-0.5 text-lg md:text-xl leading-[1.375rem] font-bold font-sans tracking-tight dark:text-white text-noesis-black transition-colors">
                {title}
              </h3>
              <h2 className="font-sans text-xs md:text-sm leading-[1.6] dark:text-gray-400 text-gray-600 font-light transition-colors">
                {description}
              </h2>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
};

export default Home;