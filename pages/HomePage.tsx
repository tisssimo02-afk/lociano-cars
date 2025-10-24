
import React from 'react';
import { Link } from 'react-router-dom';
import { CARS, INTRO_IMAGE_URL } from '../constants';
import { Car } from '../types';

const CarCard: React.FC<{ car: Car }> = ({ car }) => (
  <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
    <img className="w-full h-56 object-cover" src={car.image} alt={car.name} />
    <div className="p-6">
      <h3 className="text-2xl font-bold text-lociano-blue mb-2">{car.name}</h3>
      <p className="text-xl text-gray-700 font-semibold mb-4">
        {car.price} <span className="text-sm font-normal">DHS / jour</span>
      </p>
      <Link
        to={`/reservation?car=${encodeURIComponent(car.name)}`}
        className="block w-full text-center bg-lociano-green text-white font-bold py-3 px-4 rounded-md hover:bg-opacity-90 transition-colors duration-300"
      >
        Réserver
      </Link>
    </div>
  </div>
);

const HomePage: React.FC = () => {
  return (
    <div>
      <section 
        className="relative bg-cover bg-center text-white py-32 px-6" 
        style={{ backgroundImage: `url(${INTRO_IMAGE_URL})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative container mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-4 drop-shadow-lg">Bienvenue chez Lociano Cars</h1>
          <p className="text-xl mb-8 drop-shadow-md">Votre partenaire de confiance pour la location de voitures à Ain Aouda.</p>
          <Link 
            to="/reservation" 
            className="bg-lociano-green text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-opacity-90 transition-transform duration-300 transform hover:scale-105"
          >
            Voir les voitures
          </Link>
        </div>
      </section>

      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold text-center text-lociano-blue mb-12">Nos Véhicules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {CARS.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
