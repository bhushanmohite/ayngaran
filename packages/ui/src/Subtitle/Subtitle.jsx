import React from 'react';

function Subtitle({ children, className = '' }) {
  return (
    <p
      className={`text-sm font-medium uppercase tracking-[2px] text-brand-red ${className}`}
    >
      {children}
    </p>
  );
}

export default Subtitle;
