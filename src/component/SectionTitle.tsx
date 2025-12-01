import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  accent?: 'underline' | 'dot' | 'none';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  centered = true,
  accent = 'dot',
  size = 'md',
  className = '',
}) => {
  const sizeClasses = {
    sm: 'heading-sm',
    md: 'heading-md',
    lg: 'heading-lg',
  };

  const alignmentClass = centered ? 'text-center' : 'text-left';

  return (
    <div className={`${alignmentClass} ${className}`}>
      {/* Title with Accent */}
      <div className={`relative inline-block ${centered ? 'mx-auto' : ''}`}>
        <h2 className={`${sizeClasses[size]} mb-2`}>
          {title}
        </h2>

        {/* Accent Decorations */}
        {accent === 'underline' && (
          <div className={`
            h-1 
            w-20 
            bg-accent 
            rounded-full 
            ${centered ? 'mx-auto' : ''}
            mt-1
          `} />
        )}

        {accent === 'dot' && (
          <div className={`
            flex 
            gap-2 
            ${centered ? 'justify-center' : 'justify-start'}
            mt-1
          `}>
            <span className="w-2 h-2 rounded-full bg-accent"></span>
            <span className="w-2 h-2 rounded-full bg-accent opacity-60"></span>
            <span className="w-2 h-2 rounded-full bg-accent opacity-30"></span>
          </div>
        )}
      </div>

      {/* Subtitle */}
      {subtitle && (
        <p className={`
          body-text 
          mt-1
          max-w-2xl 
          ${centered ? 'mx-auto' : ''}
        `}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;