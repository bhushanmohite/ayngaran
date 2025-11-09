import React from 'react';

function Title({ children, className = '' }) {
  return (
    <h2
      className={`text-3xl lg:text-4xl font-bold text-brand-blue ${className}`}
    >
      {children}
    </h2>
  );
}

export default Title;
