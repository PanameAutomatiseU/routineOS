import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { RoutineItem, RoutineLog, DailyProgress, DomainOfLife, MorningRoutineState } from '../types';
import { getTodayString } from '../utils/date';

interface RoutineStore {
  // State
  routineItems: RoutineItem[];
  routineLogs: RoutineLog[];
  dailyProgress: Record<string, DailyProgress>;
  morningRoutine: MorningRoutineState;

  // Actions pour les items
  addRoutineItem: (item: Omit<RoutineItem, 'id' | 'createdAt'>) => void;
  updateRoutineItem: (id: string, updates: Partial<RoutineItem>) => void;
  deleteRoutineItem: (id: string) => void;
  getItemsByCategory: (category: RoutineItem['category']) => RoutineItem[];

  // Actions pour les logs
  logRoutineItem: (itemId: string, value: boolean | number | string, date?: string) => void;
  getLogForItem: (itemId: string, date?: string) => RoutineLog | undefined;
  getLogsForDate: (date?: string) => RoutineLog[];

  // Actions pour la routine du matin
  setSelectedDomains: (domains: DomainOfLife[]) => void;
  setObjectiveForDomain: (domain: DomainOfLife, objective: string) => void;
  validateMorningRoutine: () => void;

  // Calculs et stats
  calculateDailyProgress: (date?: string) => DailyProgress;
  getCompletionRate: (category?: RoutineItem['category'], date?: string) => number;
}

const defaultRoutineItems: RoutineItem[] = [
  {
    id: '1',
    label: 'Méditation',
    category: 'morning',
    type: 'checkbox',
    isActive: true,
    order: 1,
    createdAt: new Date(),
    domainOfLife: 'Spiritual'
  },
  {
    id: '2',
    label: 'Workout',
    category: 'morning',
    type: 'checkbox',
    isActive: true,
    order: 2,
    createdAt: new Date(),
    domainOfLife: 'Physical'
  },
  {
    id: '3',
    label: 'Gratitude du jour',
    category: 'evening',
    type: 'text',
    isActive: true,
    order: 1,
    createdAt: new Date()
  },
  {
    id: '4',
    label: 'Victoire du jour',
    category: 'evening',
    type: 'text',
    isActive: true,
    order: 2,
    createdAt: new Date()
  },
  {
    id: '5',
    label: 'Verres d\'eau',
    category: 'sport',
    type: 'number',
    isActive: true,
    order: 1,
    createdAt: new Date()
  }
];

export const useRoutineStore = create<RoutineStore>()(
  persist(
    (set, get) => ({
      // Initial state
      routineItems: defaultRoutineItems,
      routineLogs: [],
      dailyProgress: {},
      morningRoutine: {
        selectedDomains: [],
        objectives: {} as Record<DomainOfLife, string>,
        isCompleted: false
      },

      // Actions pour les items
      addRoutineItem: (item) => {
        const newItem: RoutineItem = {
          ...item,
          id: crypto.randomUUID(),
          createdAt: new Date()
        };
        set((state) => ({
          routineItems: [...state.routineItems, newItem]
        }));
      },

      updateRoutineItem: (id, updates) => {
        set((state) => ({
          routineItems: state.routineItems.map(item =>
            item.id === id ? { ...item, ...updates } : item
          )
        }));
      },

      deleteRoutineItem: (id) => {
        set((state) => ({
          routineItems: state.routineItems.filter(item => item.id !== id)
        }));
      },

      getItemsByCategory: (category) => {
        return get().routineItems
          .filter(item => item.category === category && item.isActive)
          .sort((a, b) => a.order - b.order);
      },

      // Actions pour les logs
      logRoutineItem: (itemId, value, date = getTodayString()) => {
        const newLog: RoutineLog = {
          id: crypto.randomUUID(),
          itemId,
          date,
          value,
          completedAt: new Date()
        };

        set((state) => {
          // Remove existing log for the same item and date
          const filteredLogs = state.routineLogs.filter(
            log => !(log.itemId === itemId && log.date === date)
          );
          
          return {
            routineLogs: [...filteredLogs, newLog]
          };
        });

        // Recalculate daily progress
        const progress = get().calculateDailyProgress(date);
        set((state) => ({
          dailyProgress: {
            ...state.dailyProgress,
            [date]: progress
          }
        }));
      },

      getLogForItem: (itemId, date = getTodayString()) => {
        return get().routineLogs.find(log => 
          log.itemId === itemId && log.date === date
        );
      },

      getLogsForDate: (date = getTodayString()) => {
        return get().routineLogs.filter(log => log.date === date);
      },

      // Actions pour la routine du matin
      setSelectedDomains: (domains) => {
        set((state) => ({
          morningRoutine: {
            ...state.morningRoutine,
            selectedDomains: domains.slice(0, 3), // Max 3 domains
            isCompleted: false
          }
        }));
      },

      setObjectiveForDomain: (domain, objective) => {
        set((state) => ({
          morningRoutine: {
            ...state.morningRoutine,
            objectives: {
              ...state.morningRoutine.objectives,
              [domain]: objective
            }
          }
        }));
      },

      validateMorningRoutine: () => {
        const { morningRoutine } = get();
        const today = getTodayString();
        
        // Create routine items for each objective
        morningRoutine.selectedDomains.forEach((domain) => {
          const objective = morningRoutine.objectives[domain];
          if (objective) {
            get().logRoutineItem(
              `morning-${domain}-${today}`,
              objective,
              today
            );
          }
        });

        set((state) => ({
          morningRoutine: {
            ...state.morningRoutine,
            isCompleted: true
          }
        }));
      },

      // Calculs et stats
      calculateDailyProgress: (date = getTodayString()) => {
        const { routineItems, routineLogs } = get();
        const activeItems = routineItems.filter(item => item.isActive);
        const logsForDate = routineLogs.filter(log => log.date === date);
        
        const totalItems = activeItems.length;
        const completedItems = logsForDate.filter(log => {
          const item = activeItems.find(item => item.id === log.itemId);
          if (!item) return false;
          
          if (item.type === 'checkbox') return log.value === true;
          if (item.type === 'number') return (log.value as number) > 0;
          if (item.type === 'text') return (log.value as string).trim() !== '';
          return false;
        }).length;

        const completionRate = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

        return {
          date,
          selectedDomains: get().morningRoutine.selectedDomains,
          completionRate,
          totalItems,
          completedItems
        };
      },

      getCompletionRate: (category, date = getTodayString()) => {
        const { routineItems, routineLogs } = get();
        
        let items = routineItems.filter(item => item.isActive);
        if (category) {
          items = items.filter(item => item.category === category);
        }
        
        const logsForDate = routineLogs.filter(log => log.date === date);
        
        const totalItems = items.length;
        const completedItems = items.filter(item => {
          const log = logsForDate.find(log => log.itemId === item.id);
          if (!log) return false;
          
          if (item.type === 'checkbox') return log.value === true;
          if (item.type === 'number') return (log.value as number) > 0;
          if (item.type === 'text') return (log.value as string).trim() !== '';
          return false;
        }).length;

        return totalItems > 0 ? (completedItems / totalItems) * 100 : 0;
      }
    }),
    {
      name: 'routine-storage',
      version: 1
    }
  )
);