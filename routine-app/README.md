# Routine App - Gestion de Routines Personnelles

Une application web moderne de gestion d'objectifs et de routines personnelles avec un design sombre et élégant.

## 🚀 Fonctionnalités

### ✅ Implémentées
- **Routine du matin** : Sélection de 3 domaines de vie et définition d'objectifs
- **Dashboard unifié** : Gestion de toutes les routines par catégorie
- **Composant RoutineItem universel** : Gère tous les types d'interactions (checkbox, number, text)
- **Stockage local** : Persistance des données via localStorage
- **Design responsive** : Interface adaptée desktop et mobile
- **Navigation intuitive** : Basculement simple entre les sections

### 🔄 En cours de développement
- Gamification (points, streaks, niveaux)
- Statistiques et graphiques
- Export/import des données
- Synchronisation cloud (Supabase)

## 🛠 Stack Technique

- **Framework** : React 18 avec TypeScript
- **Build tool** : Vite
- **Styling** : Tailwind CSS
- **State management** : Zustand
- **Stockage** : LocalStorage
- **Icons** : Lucide React
- **Animations** : Framer Motion (prévu)

## 📦 Installation

```bash
# Cloner le repository
git clone [url-du-repo]
cd routine-app

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

## 🎨 Design System

### Couleurs
- **Background principal** : `bg-slate-900` (#0f172a)
- **Cards** : `bg-slate-800` (#1e293b) avec `bg-opacity-50`
- **Text principal** : `text-slate-100`
- **Text secondaire** : `text-slate-400`
- **Accent violet** : `bg-purple-500` pour les actions principales

### Composants UI
- **Button** : Variants primary, secondary, ghost
- **Card** : Style glassmorphism avec backdrop-blur
- **Input** : Focus states avec ring purple
- **RoutineItem** : Composant universel pour tous types d'items

## 📁 Structure du Projet

```
src/
├── components/
│   ├── ui/              # Composants UI de base
│   ├── features/        # Composants métier
│   └── layout/          # Composants de mise en page
├── stores/              # Stores Zustand
├── types/               # Types TypeScript
├── utils/               # Utilitaires
└── hooks/               # Hooks personnalisés (à venir)
```

## 🔧 Architecture

### Store Zustand Unifié
- **Logique CRUD centralisée** pour tous les RoutineItems
- **Gestion des logs quotidiens** avec calcul automatique des stats
- **Persistance localStorage** avec système de versioning

### Types Principaux
```typescript
interface RoutineItem {
  id: string;
  label: string;
  category: 'morning' | 'work' | 'sport' | 'evening' | 'objectif';
  type: 'checkbox' | 'number' | 'text';
  // ... autres propriétés
}
```

## 🎯 Utilisation

### Routine du Matin
1. Sélectionner jusqu'à 3 domaines de vie
2. Définir un objectif pour chaque domaine sélectionné
3. Valider pour sauvegarder

### Dashboard
- Vue d'ensemble de toutes les routines
- Interaction directe avec chaque item
- Regroupement par catégorie

## 🚦 Scripts Disponibles

```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run preview      # Aperçu du build
npm run lint         # Linting ESLint
```

## 🎨 Personnalisation

Le design system est entièrement basé sur Tailwind CSS avec des classes personnalisées. Modifier `tailwind.config.js` pour ajuster les couleurs et thèmes.

## 📱 Responsive Design

L'application est conçue mobile-first avec des breakpoints Tailwind :
- **sm** : 640px+
- **md** : 768px+
- **lg** : 1024px+
- **xl** : 1280px+

## 🔮 Roadmap

- [ ] Système de gamification complet
- [ ] Graphiques et statistiques avancées
- [ ] Notifications push
- [ ] Mode hors ligne (PWA)
- [ ] Synchronisation multi-appareils
- [ ] Thèmes personnalisables
- [ ] Import/export CSV

## 🤝 Contribution

Les contributions sont les bienvenues ! Merci de :
1. Fork le projet
2. Créer une branche feature
3. Commiter vos changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## 📄 License

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.
