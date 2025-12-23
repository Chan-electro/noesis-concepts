import React from 'react';

interface LogoProps {
  color?: 'dark' | 'light';
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ color = 'dark', className = '' }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src="/logo.png"
        alt="Noesis Concepts"
        className={`h-10 w-auto object-contain transition-all duration-300 ${color === 'light' ? 'brightness-0 invert' : ''}`}
      />
    </div>
  );
};

export default Logo;