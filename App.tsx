
import React from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ReservationPage from './pages/ReservationPage';

const Header: React.FC = () => (
  <header className="bg-lociano-blue text-white shadow-md sticky top-0 z-50">
    <div className="container mx-auto px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold tracking-wider">
        Lociano Cars
      </Link>
      <nav>
        <Link to="/" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Accueil</Link>
        <Link to="/reservation" className="text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium">Réserver</Link>
      </nav>
    </div>
  </header>
);

const Footer: React.FC = () => (
  <footer className="bg-lociano-blue text-white py-6">
    <div className="container mx-auto text-center">
      <p>&copy; {new Date().getFullYear()} Lociano Cars. Tous droits réservés.</p>
      <p className="text-sm text-gray-400 mt-1">Hay Nacer, Ain Aouda</p>
    </div>
  </footer>
);

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen font-sans bg-gray-50">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/reservation" element={<ReservationPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
