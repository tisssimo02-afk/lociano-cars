
export interface Car {
  id: number;
  name: string;
  price: number;
  image: string;
}

export interface Reservation {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  selectedCar: string;
  startDate: string;
  endDate: string;
}
