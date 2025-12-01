import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  background?: 'white' | 'pink' | 'transparent';
  centered?: boolean;
  section?: boolean;
  shadow?: boolean;
  as?: 'div' | 'section' | 'article' | 'main';
}

const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  size = 'lg',
  padding = 'lg',
  background = 'transparent',
  centered = false,
  section = false,
  shadow = false,
  as: Component = 'div',
}) => {
  // Max-width based on size
  const sizeClasses = {
    sm: 'max-w-3xl',
    md: 'max-w-5xl',
    lg: 'max-w-7xl',
    xl: 'max-w-[1400px]',
    full: 'max-w-full',
  };

  // Padding based on spacing
  const paddingClasses = {
    none: '',
    sm: 'px-4 sm:px-6',
    md: 'px-6 sm:px-8 md:px-12',
    lg: 'px-6 sm:px-8 md:px-12 lg:px-16',
    xl: 'px-6 sm:px-10 md:px-16 lg:px-24',
  };

  // Vertical padding for sections
  const sectionPadding = section
    ? 'py-10 sm:py-10 md:py-10 lg:py-12'
    : '';

  // Background color classes
  const backgroundClasses = {
    white: 'bg-white',
    pink: 'bg-[var(--color-secondary)]',
    transparent: '',
  };

  // Centering
  const centerClasses = centered ? 'text-center' : '';

  // Shadow
  const shadowClass = shadow ? 'shadow-premium' : '';

  const combinedClasses = `
    ${sizeClasses[size]}
    ${paddingClasses[padding]}
    ${sectionPadding}
    ${backgroundClasses[background]}
    ${centerClasses}
    ${shadowClass}
    mx-auto
    w-full
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return <Component className={combinedClasses}>{children}</Component>;
};

export default Container;