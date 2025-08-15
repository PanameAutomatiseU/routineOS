import React from 'react';
import { cn } from '../../utils/cn';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = true
}) => {
  return (
    <div
      className={cn(
        'bg-slate-800 bg-opacity-50 rounded-xl p-6 backdrop-blur-sm border border-slate-700/50',
        hover && 'hover:bg-opacity-70 transition-all duration-200',
        className
      )}
    >
      {children}
    </div>
  );
};