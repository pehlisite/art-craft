import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'product' | 'info';
  hover?: boolean;
  shadow?: boolean;
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  hover = true,
  shadow = true,
  padding = 'lg',
  onClick,
}) => {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10',
  };

  const baseClasses = `
    bg-white 
    rounded-[var(--radius-xl)] 
    transition-all 
    duration-300
    ${paddingClasses[padding]}
    ${shadow ? 'shadow-premium' : ''}
    ${hover ? 'hover-lift hover:shadow-premium-hover cursor-pointer' : ''}
    ${onClick ? 'cursor-pointer' : ''}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={baseClasses} onClick={onClick}>
      {children}
    </div>
  );
};

// Product Card Sub-component
interface ProductCardProps {
  image: string;
  title: string;
  description?: string;
  price: number;
  rating?: number;
  reviews?: number;
  badge?: string;
  onAddToCart?: () => void;
  onClick?: () => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  image,
  title,
  description,
  price,
  rating,
  reviews,
  badge,
  onAddToCart,
  onClick,
  className = '',
}) => {
  return (
    <Card 
      className={`group overflow-hidden ${className}`} 
      padding="sm"
      onClick={onClick}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden rounded-t-[var(--radius-xl)] bg-secondary aspect-square">
        {badge && (
          <div className="absolute top-4 left-4 z-10 bg-accent text-text-primary text-xs font-medium px-4 py-2 rounded-full shadow-soft">
            {badge}
          </div>
        )}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Title */}
        <h3 className="text-xl font-serif font-semibold text-text-primary mb-2 line-clamp-2">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="text-sm text-text-secondary mb-4 line-clamp-2">
            {description}
          </p>
        )}

        {/* Rating */}
        {rating && (
          <div className="flex items-center gap-2 mb-4">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(rating)
                      ? 'text-accent fill-current'
                      : 'text-border fill-current'
                  }`}
                  viewBox="0 0 20 20"
                >
                  <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                </svg>
              ))}
            </div>
            {reviews && (
              <span className="text-xs text-text-light">({reviews})</span>
            )}
          </div>
        )}

        {/* Price and Button */}
        <div className="flex items-center justify-between gap-4">
          <div className="text-2xl font-semibold text-text-primary font-serif">
            ${price.toFixed(2)}
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart?.();
            }}
            className="btn-secondary text-sm px-6 py-2.5"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </Card>
  );
};

// Info Card Sub-component
interface InfoCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  centered?: boolean;
}

export const InfoCard: React.FC<InfoCardProps> = ({
  icon,
  title,
  description,
  className = '',
  centered = true,
}) => {
  return (
    <Card className={`${centered ? 'text-center' : ''} ${className}`}>
      {/* Icon */}
      <div className={`
        w-16 h-16 
        rounded-full 
        bg-secondary 
        flex items-center 
        justify-center 
        mb-6
        text-text-primary
        ${centered ? 'mx-auto' : ''}
      `}>
        {icon}
      </div>

      {/* Title */}
      <h3 className="heading-sm mb-4">
        {title}
      </h3>

      {/* Description */}
      <p className="body-text">
        {description}
      </p>
    </Card>
  );
};

export default Card;