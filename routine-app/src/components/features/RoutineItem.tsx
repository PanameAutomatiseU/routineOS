import React from 'react';
import { Check, Plus, Minus } from 'lucide-react';
import type { RoutineItem as RoutineItemType } from '../../types';
import { Input } from '../ui';
import { cn } from '../../utils/cn';

interface RoutineItemProps {
  item: RoutineItemType;
  value?: boolean | number | string;
  onChange: (value: boolean | number | string) => void;
  className?: string;
}

export const RoutineItem: React.FC<RoutineItemProps> = ({
  item,
  value,
  onChange,
  className
}) => {
  const renderInput = () => {
    switch (item.type) {
      case 'checkbox':
        const isChecked = Boolean(value);
        return (
          <button
            onClick={() => onChange(!isChecked)}
            className={cn(
              'w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-200',
              isChecked
                ? 'bg-purple-500 border-purple-500'
                : 'border-slate-600 hover:border-slate-500'
            )}
          >
            {isChecked && <Check className="w-4 h-4 text-white" />}
          </button>
        );

      case 'number':
        const numValue = typeof value === 'number' ? value : 0;
        return (
          <div className="flex items-center gap-3">
            <button
              onClick={() => onChange(Math.max(0, numValue - 1))}
              className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
            >
              <Minus className="w-4 h-4 text-slate-300" />
            </button>
            
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={numValue}
                onChange={(e) => onChange(Math.max(0, parseInt(e.target.value) || 0))}
                className="w-16 bg-slate-700/50 border border-slate-600 rounded px-2 py-1 text-center text-slate-200"
                min="0"
              />
              <span className="text-slate-400 text-sm">
                {getUnitForItem(item)}
              </span>
            </div>

            <button
              onClick={() => onChange(numValue + 1)}
              className="w-8 h-8 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center transition-colors"
            >
              <Plus className="w-4 h-4 text-slate-300" />
            </button>
          </div>
        );

      case 'text':
        return (
          <Input
            value={typeof value === 'string' ? value : ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder={`Saisir ${item.label.toLowerCase()}...`}
            className="max-w-md"
          />
        );

      default:
        return null;
    }
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between p-4 bg-slate-800/30 rounded-lg border border-slate-700/50',
        'hover:bg-slate-800/50 transition-all duration-200',
        className
      )}
    >
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <h3 className="text-slate-200 font-medium">{item.label}</h3>
          {item.domainOfLife && (
            <span className="text-xs text-purple-400 bg-purple-500/20 px-2 py-1 rounded-full mt-1 inline-block">
              {item.domainOfLife}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        {renderInput()}
      </div>
    </div>
  );
};

// Helper function to get unit for different items
function getUnitForItem(item: RoutineItemType): string {
  if (item.label.toLowerCase().includes('eau') || item.label.toLowerCase().includes('water')) {
    return 'verres';
  }
  if (item.label.toLowerCase().includes('page') || item.label.toLowerCase().includes('lecture')) {
    return 'pages';
  }
  if (item.label.toLowerCase().includes('minute') || item.label.toLowerCase().includes('temps')) {
    return 'min';
  }
  return 'fois';
}