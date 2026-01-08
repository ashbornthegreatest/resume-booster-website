import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  description?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title, description }) => {
  return (
    <div className={`bg-slate-800 overflow-hidden shadow-sm rounded-xl border border-slate-700 ${className}`}>
      {(title || description) && (
        <div className="px-6 py-4 border-b border-slate-700">
          {title && <h3 className="text-lg leading-6 font-semibold text-white">{title}</h3>}
          {description && <p className="mt-1 text-sm text-slate-400">{description}</p>}
        </div>
      )}
      <div className="px-6 py-6 text-slate-300">
        {children}
      </div>
    </div>
  );
};