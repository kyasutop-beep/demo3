import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TopPage } from './pages/TopPage';
import { InterviewsPage } from './pages/InterviewsPage';
import { TrainingPage } from './pages/TrainingPage';
import { ApplyForm } from './pages/ApplyForm';
import { PageView } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageView>(PageView.TOP);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case PageView.TOP:
        return <TopPage onNavigate={setCurrentPage} />;
      case PageView.INTERVIEWS:
        return <InterviewsPage />;
      case PageView.TRAINING:
        return <TrainingPage />;
      case PageView.ENTRY:
        return <ApplyForm />;
      default:
        return <TopPage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen font-sans">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      
      <main className="flex-grow">
        {renderPage()}
      </main>

      <Footer />
    </div>
  );
};

export default App;