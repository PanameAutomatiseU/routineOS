import React from 'react';
import { Sun, Home, Settings } from 'lucide-react';

import { cn } from '../../utils/cn';

type Page = 'morning' | 'dashboard' | 'settings';

interface NavigationProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentPage,
  onPageChange
}) => {
  const navItems = [
    { id: 'morning' as Page, label: 'Routine du matin', icon: Sun },
    { id: 'dashboard' as Page, label: 'Dashboard', icon: Home },
    { id: 'settings' as Page, label: 'Paramètres', icon: Settings }
  ];

  return (
    <nav className="bg-slate-800/50 border-b border-slate-700/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">R</span>
            </div>
            <span className="text-xl font-bold text-slate-100">Routine App</span>
          </div>

          <div className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id)}
                  className={cn(
                    'flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    isActive
                      ? 'bg-purple-500 text-white'
                      : 'text-slate-300 hover:text-white hover:bg-slate-700'
                  )}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
};