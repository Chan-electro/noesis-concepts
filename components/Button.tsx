import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface ButtonProps {
  to?: string;
  href?: string;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'text';
  onClick?: () => void;
  className?: string;
  icon?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  to, 
  href, 
  children, 
  variant = 'primary', 
  onClick, 
  className = '',
  icon = true
}) => {
  
  const baseClasses = "inline-flex items-center gap-3 transition-all duration-300 text-sm tracking-widest uppercase font-medium group";
  
  const variants = {
    primary: "bg-noesis-blue text-white px-8 py-4 hover:bg-blue-600",
    secondary: "bg-white text-noesis-black px-8 py-4 hover:bg-gray-100",
    outline: "border border-current px-8 py-4 hover:bg-noesis-blue hover:border-noesis-blue hover:text-white",
    text: "text-noesis-black hover:text-noesis-blue p-0"
  };

  const combinedClasses = `${baseClasses} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {icon && <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />}
    </>
  );

  if (to) {
    return <Link to={to} className={combinedClasses}>{content}</Link>;
  }
  
  if (href) {
    return <a href={href} className={combinedClasses}>{content}</a>;
  }

  return <button onClick={onClick} className={combinedClasses}>{content}</button>;
};

export default Button;