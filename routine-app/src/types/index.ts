export interface RoutineItem {
  id: string;
  label: string;
  category: 'morning' | 'work' | 'sport' | 'evening' | 'objectif';
  type: 'checkbox' | 'number' | 'text';
  isActive: boolean;
  order: number;
  createdAt: Date;
  // Pour les objectifs du matin uniquement
  domainOfLife?: 'Physical' | 'Social' | 'Intellectual' | 'Career' | 'Financial' | 'Environment' | 'Spiritual' | 'Emotional';
}

export interface RoutineLog {
  id: string;
  itemId: string;
  date: string; // YYYY-MM-DD
  value: boolean | number | string;
  completedAt: Date;
}

export interface DailyProgress {
  date: string;
  selectedDomains: string[]; // Domaines sélectionnés pour la routine matinale
  completionRate: number;
  totalItems: number;
  completedItems: number;
}

export type DomainOfLife = 'Physical' | 'Social' | 'Intellectual' | 'Career' | 'Financial' | 'Environment' | 'Spiritual' | 'Emotional';

export interface MorningRoutineState {
  selectedDomains: DomainOfLife[];
  objectives: Record<DomainOfLife, string>;
  isCompleted: boolean;
}