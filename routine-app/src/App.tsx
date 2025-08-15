import { useState } from 'react';
import { Navigation } from './components/layout/Navigation';
import { MorningRoutine } from './components/features/MorningRoutine';
import { Dashboard } from './components/features/Dashboard';
import './index.css';

type Page = 'morning' | 'dashboard' | 'settings';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('morning');

  const renderPage = () => {
    switch (currentPage) {
      case 'morning':
        return <MorningRoutine />;
      case 'dashboard':
        return <Dashboard />;
      case 'settings':
        return (
          <div className="max-w-4xl mx-auto p-6">
            <h1 className="text-3xl font-bold text-slate-100 mb-4">
              Paramètres
            </h1>
            <p className="text-slate-400">
              Cette section sera développée prochainement.
            </p>
          </div>
        );
      default:
        return <MorningRoutine />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Navigation 
        currentPage={currentPage} 
        onPageChange={setCurrentPage}
      />
      <main className="pb-20">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
