
import React, { useState, useEffect, FormEvent, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { CARS } from '../constants';
import { Reservation } from '../types';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 transition-opacity duration-300">
      <div className="bg-white rounded-lg shadow-2xl p-8 m-4 max-w-md w-full text-center transform scale-95 hover:scale-100 transition-transform duration-300">
        <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-lociano-green mb-4">
          <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-2">Succès!</h3>
        <p className="text-gray-600 mb-6">Votre demande de réservation a été envoyée avec succès!</p>
        <button
          onClick={onClose}
          className="bg-lociano-green text-white font-bold py-2 px-6 rounded-md hover:bg-opacity-90 transition-colors"
        >
          Fermer
        </button>
      </div>
    </div>
  );
};

const ReservationPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedCar, setSelectedCar] = useState(searchParams.get('car') || CARS[0].name);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const form = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const carFromUrl = searchParams.get('car');
    if (carFromUrl) {
      setSelectedCar(carFromUrl);
    }
  }, [searchParams]);

  const resetForm = () => {
    setFullName('');
    setPhone('');
    setEmail('');
    setSelectedCar(CARS[0].name);
    setStartDate('');
    setEndDate('');
  };

  const sendEmail = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!fullName || !phone || !email || !startDate || !endDate) {
      setStatusMessage('Veuillez remplir tous les champs obligatoires.');
      return;
    }

    // Prepare reservation object for local storage
    const newReservation: Reservation = {
      id: new Date().toISOString(),
      fullName,
      phone,
      email,
      selectedCar,
      startDate,
      endDate,
    };

    const existingReservations = JSON.parse(localStorage.getItem('reservations') || '[]') as Reservation[];
    localStorage.setItem('reservations', JSON.stringify([...existingReservations, newReservation]));

    if (!form.current) {
      console.error('Form reference is null');
      setIsModalOpen(true);
      resetForm();
      return;
    }

  setSending(true);
  setStatusMessage('Envoi en cours...');

    const SERVICE_ID = 'service_1d07shk'; // <-- TEST DE DEBOGAGE
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_juoooc9';
    const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'NW-6V8_--6IcVD0cF';

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then((result) => {
        console.log('EmailJS success:', result.text || result.status, result);
        setStatusMessage('Demande envoyée avec succès ! Nous vous recontacterons bientôt.');
        setIsModalOpen(true);
        resetForm();
      })
      .catch((error) => {
        // Try to extract useful message from EmailJS error
        console.error('EmailJS error (full):', error);
        let errMsg = 'Une erreur est survenue lors de l\'envoi.';
        try {
          if (error && typeof error === 'object') {
            // EmailJS errors sometimes include a 'text' or 'status' property
            // Build a more informative message for the UI
            const text = (error as any).text || (error as any).status || (error as any).message;
            if (text) errMsg += ` Détails: ${text}`;
            else errMsg += ` Détails: ${JSON.stringify(error)}`;
          } else {
            errMsg += ` Détails: ${String(error)}`;
          }
        } catch (e) {
          errMsg += ' (impossible d\'extraire le message d\'erreur)';
        }
        errMsg += ' — Vérifiez vos variables d\'environnement EmailJS et la console (F12).';
        setStatusMessage(errMsg);
      })
      .finally(() => setSending(false));
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    navigate('/');
  };

  return (
    <>
      <div className="container mx-auto px-6 py-12">
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold text-center text-lociano-blue mb-8">Réserver un Véhicule</h2>
          <form ref={form} onSubmit={sendEmail} className="space-y-6">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Nom complet</label>
              <input name="nom_complet" type="text" id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lociano-green focus:border-lociano-green" required />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Numéro de téléphone</label>
              <input name="telephone" type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lociano-green focus:border-lociano-green" required />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input name="email" type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lociano-green focus:border-lociano-green" required />
            </div>
            <div>
              <label htmlFor="car" className="block text-sm font-medium text-gray-700">Voiture choisie</label>
              <select name="voiture_choisie" id="car" value={selectedCar} onChange={(e) => setSelectedCar(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-lociano-green focus:border-lociano-green sm:text-sm rounded-md" required>
                {CARS.map(car => (
                  <option key={car.id} value={car.name}>{car.name}</option>
                ))}
              </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="startDate" className="block text-sm font-medium text-gray-700">Date de début</label>
                <input name="date_debut" type="date" id="startDate" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lociano-green focus:border-lociano-green" required />
              </div>
              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700">Date de fin</label>
                <input name="date_fin" type="date" id="endDate" value={endDate} onChange={(e) => setEndDate(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-lociano-green focus:border-lociano-green" required />
              </div>
            </div>
            <div>
              <button
                type="submit"
                disabled={sending}
                className={`w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white ${sending ? 'bg-gray-400 cursor-not-allowed' : 'bg-lociano-green hover:bg-opacity-90'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-lociano-green transition-colors`}
              >
                {sending ? 'Envoi en cours...' : 'Envoyer la Demande'}
              </button>
            </div>
            {statusMessage && (
              <div className="text-center mt-3">
                <p className="text-sm text-gray-700">{statusMessage}</p>
              </div>
            )}
          </form>
        </div>
      </div>
      <ConfirmationModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
};

export default ReservationPage;
