
import { Car } from './types';

// Import all images
import clio5Img from './src/assets/clio 5.jpeg';
import clio4Img from './src/assets/clio 4.jpeg';
import corsaImg from './src/assets/corsa.jpg';
import tucsonImg from './src/assets/tucson.jpg';
import loganImg from './src/assets/logan.jpg';
import locationImg from './src/assets/location.jpeg';

export const CARS: Car[] = [
  {
    id: 1,
    name: 'Clio 5',
    price: 400,
    image: clio5Img,
  },
  {
    id: 2,
    name: 'Clio 4',
    price: 250,
    image: clio4Img,
  },
  {
    id: 3,
    name: 'Opel Corsa',
    price: 300,
    image: corsaImg,
  },
  {
    id: 4,
    name: 'Tucson',
    price: 800,
    image: tucsonImg,
  },
  {
    id: 5,
    name: 'Dacia Logan',
    price: 250,
    image: loganImg,
  },
];

export const INTRO_IMAGE_URL = locationImg;
