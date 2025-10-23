
import React, { useState } from 'react';
import type { CensorResult } from './types';
import HomeView from './views/HomeView';
import ResultsView from './views/ResultsView';

const App: React.FC = () => {
  const [censorResult, setCensorResult] = useState<CensorResult | null>(null);

  const handleProcessingComplete = (result: CensorResult) => {
    setCensorResult(result);
  };

  const handleGoHome = () => {
    setCensorResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans">
      {censorResult ? (
        <ResultsView result={censorResult} onGoHome={handleGoHome} />
      ) : (
        <HomeView onProcessingComplete={handleProcessingComplete} />
      )}
    </div>
  );
};

export default App;
