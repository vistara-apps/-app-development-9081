import React from 'react';

export function WeatherCard({ children, variant = 'default', className = '' }) {
  const baseClasses = 'glass-effect rounded-2xl transition-all duration-200';
  
  const variantClasses = {
    default: 'p-4 lg:p-6',
    current: 'p-4 lg:p-6 shadow-card',
    forecast: 'p-3 lg:p-4',
    alert: 'p-4 lg:p-6 border-l-4 border-accent',
  };

  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <div className={classes}>
      {children}
    </div>
  );
}