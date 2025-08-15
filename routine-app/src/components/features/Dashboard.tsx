import React from 'react';
import { useRoutineStore } from '../../stores/routineStore';
import { RoutineItem } from './RoutineItem';
import { Card } from '../ui';

export const Dashboard: React.FC = () => {
  const {
    routineItems,
    getLogForItem,
    logRoutineItem
  } = useRoutineStore();

  const categories = {
    morning: 'Routine du matin',
    work: 'Travail',
    sport: 'Sport & Santé',
    evening: 'Routine du soir'
  };

  const renderCategory = (category: keyof typeof categories) => {
    const items = routineItems.filter(item => 
      item.category === category && item.isActive
    ).sort((a, b) => a.order - b.order);

    if (items.length === 0) return null;

    return (
      <Card key={category} className="mb-6">
        <h2 className="text-xl font-semibold text-slate-200 mb-4">
          {categories[category]}
        </h2>
        
        <div className="space-y-3">
          {items.map((item) => {
            const log = getLogForItem(item.id);
            const value = log?.value;

            return (
              <RoutineItem
                key={item.id}
                item={item}
                value={value}
                onChange={(newValue) => logRoutineItem(item.id, newValue)}
              />
            );
          })}
        </div>
      </Card>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-100 mb-2">
          Dashboard
        </h1>
        <p className="text-slate-400">
          Gérez vos routines quotidiennes
        </p>
      </div>

      {Object.keys(categories).map(category => 
        renderCategory(category as keyof typeof categories)
      )}
    </div>
  );
};