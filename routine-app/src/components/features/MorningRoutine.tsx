import React from 'react';
import { Check, Cloud } from 'lucide-react';
import { useRoutineStore } from '../../stores/routineStore';
import type { DomainOfLife } from '../../types';
import { Button, Card, Input } from '../ui';
import { cn } from '../../utils/cn';

const domains: DomainOfLife[] = [
  'Physical', 'Social', 'Intellectual', 'Career', 
  'Financial', 'Environment', 'Spiritual', 'Emotional'
];

export const MorningRoutine: React.FC = () => {
  const {
    morningRoutine,
    setSelectedDomains,
    setObjectiveForDomain,
    validateMorningRoutine
  } = useRoutineStore();

  const { selectedDomains, objectives, isCompleted } = morningRoutine;

  const handleDomainToggle = (domain: DomainOfLife) => {
    if (selectedDomains.includes(domain)) {
      // Remove domain
      const newDomains = selectedDomains.filter(d => d !== domain);
      setSelectedDomains(newDomains);
    } else if (selectedDomains.length < 3) {
      // Add domain (max 3)
      setSelectedDomains([...selectedDomains, domain]);
    }
  };

  const handleObjectiveChange = (domain: DomainOfLife, value: string) => {
    setObjectiveForDomain(domain, value);
  };

  const canValidate = selectedDomains.length > 0 && 
    selectedDomains.every(domain => objectives[domain]?.trim());

  if (isCompleted) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-400" />
          </div>
          <h2 className="text-2xl font-bold text-slate-100 mb-2">
            Routine du matin complétée !
          </h2>
          <p className="text-slate-400">
            Vos objectifs du jour ont été sauvegardés avec succès.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-purple-400 mb-2">
          Routine du matin
        </h1>
        <p className="text-lg text-slate-300">
          Choisissez 3 domaines et définissez un objectif pour chacun.
        </p>
      </div>

      {/* Sélecteur de domaines */}
      <Card className="mb-6">
        <h2 className="text-xl font-semibold text-slate-200 mb-4">
          Domaines de vie (max 3)
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-4">
          {domains.map((domain) => {
            const isSelected = selectedDomains.includes(domain);
            const isDisabled = !isSelected && selectedDomains.length >= 3;
            
            return (
              <button
                key={domain}
                onClick={() => handleDomainToggle(domain)}
                disabled={isDisabled}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
                  'border focus:outline-none focus:ring-2 focus:ring-purple-500',
                  isSelected
                    ? 'bg-purple-500 text-white border-purple-500'
                    : 'bg-transparent border-slate-600 text-slate-300 hover:border-slate-500',
                  isDisabled && 'opacity-50 cursor-not-allowed'
                )}
              >
                {domain}
              </button>
            );
          })}
        </div>

        <div className="text-right">
          <span className="text-sm text-slate-500">
            {selectedDomains.length}/3 sélectionnés
          </span>
        </div>
      </Card>

      {/* Section objectifs */}
      {selectedDomains.length > 0 && (
        <Card>
          <h2 className="text-xl font-semibold text-slate-200 mb-6">
            Objectifs du jour
          </h2>
          
          <div className="space-y-6">
            {selectedDomains.map((domain) => (
              <div key={domain}>
                <label className="block text-slate-400 text-sm mb-2">
                  {domain}
                </label>
                <Input
                  placeholder={`Définir un objectif pour ${domain}`}
                  value={objectives[domain] || ''}
                  onChange={(e) => handleObjectiveChange(domain, e.target.value)}
                  className="w-full"
                />
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Footer avec boutons */}
      {selectedDomains.length > 0 && (
        <>
          {/* Bouton Valider */}
          <Button
            onClick={validateMorningRoutine}
            disabled={!canValidate}
            className="fixed bottom-6 right-6 rounded-full shadow-lg z-10"
            size="lg"
          >
            <Check className="w-5 h-5 mr-2" />
            Valider
          </Button>

          {/* Note sauvegarde */}
          <div className="fixed bottom-6 left-6 flex items-center gap-2 text-slate-500 text-sm z-10">
            <Cloud className="w-4 h-4" />
            <span>Sauvegarde cloud active (Supabase)</span>
          </div>
        </>
      )}
    </div>
  );
};