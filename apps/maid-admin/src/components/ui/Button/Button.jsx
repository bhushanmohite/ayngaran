import React from 'react';
import { Link } from 'react-router-dom';

function Button({
  children,
  href = '#',
  onClick,
  disabled = false,
  isLoading = false,
  className = '', // ✅ allow custom classes
}) {
  const baseClasses = `
    relative border border-brand-red cursor-pointer bg-transparent text-brand-red 
    hover:text-white font-bold px-8 py-3 inline-block overflow-hidden group 
    transition-all duration-300 text-md disabled:opacity-50 disabled:cursor-not-allowed
    active:scale-95  // ✅ adds active click effect
    ${className}
  `;

  const content = isLoading ? (
    <div className="flex items-center justify-center space-x-2 relative z-10">
      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
      <span>Sending...</span>
    </div>
  ) : (
    <span className="relative z-10">{children}</span>
  );

  const backgroundSpan = (
    <span className="absolute inset-0 bg-brand-red transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-out origin-center"></span>
  );

  if (onClick) {
    return (
      <button
        onClick={onClick}
        disabled={disabled || isLoading}
        className={baseClasses}
      >
        {backgroundSpan}
        {content}
      </button>
    );
  }

  // Use React Router <Link> if href starts with "/" else fallback to <a>
  if (href.startsWith('/')) {
    return (
      <Link to={href} className={baseClasses}>
        {backgroundSpan}
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={baseClasses}>
      {backgroundSpan}
      {content}
    </a>
  );
}

export default Button;
