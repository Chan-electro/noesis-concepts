import React, { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  // dark prop now signifies "Inverted/Contrast" section. 
  // In Dark Mode: dark=true -> black bg, dark=false -> white bg.
  // In Light Mode: dark=true -> white bg (standard), dark=false -> gray/black bg (contrast).
  // Actually, to keep it simple: We use Tailwind. 
  // dark=true means "Use the primary background color for the theme" (Dark for dark mode, White for light mode)
  // dark=false means "Use the secondary background color" (White for dark mode, Gray/Black for light mode)
  // Let's rely on className for specifics, but keep a default behavior.
  dark?: boolean; 
}

const Section: React.FC<SectionProps> = ({ children, className = '', id, dark = false }) => {
  // If dark prop is true, we assume it's the "Main" theme color (Black in Dark, White in Light)
  // If dark prop is false, we assume it's the "Contrast" color (White in Dark, Gray/Black in Light)
  
  // However, looking at previous usage: dark={true} was used for Black sections.
  
  // Strategy: 
  // Default (dark=false): Dark Mode -> White BG | Light Mode -> Gray BG (Contrast)
  // Dark (dark=true): Dark Mode -> Black BG | Light Mode -> White BG (Standard)
  
  // Wait, let's look at Home.tsx. 
  // Expertise used `bg-noesis-black`. 
  // Featured used `bg-white`.
  
  // New Logic:
  // We strip defaults and rely on the parent or passed className, 
  // but provide a sensible base.
  
  return (
    <section 
      id={id} 
      className={`py-16 md:py-24 lg:py-32 px-4 md:px-6 lg:px-12 transition-colors duration-300 ${className}`}
    >
      <div className="container mx-auto">
        {children}
      </div>
    </section>
  );
};

export default Section;