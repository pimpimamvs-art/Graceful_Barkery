import React, { useState } from 'react';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Gallery from './pages/Gallery';
import Order from './pages/Order';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'gallery':
        return <Gallery onNavigate={handlePageChange} />;
      case 'order':
        return <Order onNavigate={handlePageChange} />;
      case 'home':
      default:
        return <Home onNavigate={handlePageChange} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <Navigation currentPage={currentPage} onPageChange={handlePageChange} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
