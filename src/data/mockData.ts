import { FuelPrice, FuelStation } from '../types/fuel';

export const mockFuelPrices: FuelPrice[] = [
  {
    id: '1',
    city: 'Mumbai',
    state: 'Maharashtra',
    petrol: 106.31,
    diesel: 94.27,
    lpg: 899.50,
    ev_rate: 12.50,
    date: '2025-01-27',
    base_price: 85.20,
    central_excise: 10.20,
    state_tax: 8.50,
    dealer_commission: 2.41
  },
  {
    id: '2',
    city: 'Delhi',
    state: 'Delhi',
    petrol: 96.72,
    diesel: 89.62,
    lpg: 819.00,
    ev_rate: 8.50,
    date: '2025-01-27',
    base_price: 85.20,
    central_excise: 10.20,
    state_tax: 0.50,
    dealer_commission: 2.32
  },
  {
    id: '3',
    city: 'Bangalore',
    state: 'Karnataka',
    petrol: 102.86,
    diesel: 88.94,
    lpg: 859.00,
    ev_rate: 10.20,
    date: '2025-01-27',
    base_price: 85.20,
    central_excise: 10.20,
    state_tax: 5.20,
    dealer_commission: 2.26
  },
  {
    id: '4',
    city: 'Chennai',
    state: 'Tamil Nadu',
    petrol: 102.63,
    diesel: 93.67,
    lpg: 884.50,
    ev_rate: 11.80,
    date: '2025-01-27',
    base_price: 85.20,
    central_excise: 10.20,
    state_tax: 5.10,
    dealer_commission: 2.13
  },
  {
    id: '5',
    city: 'Kolkata',
    state: 'West Bengal',
    petrol: 106.03,
    diesel: 92.76,
    lpg: 865.20,
    ev_rate: 9.80,
    date: '2025-01-27',
    base_price: 85.20,
    central_excise: 10.20,
    state_tax: 8.30,
    dealer_commission: 2.33
  }
];

export const mockStations: FuelStation[] = [
  {
    id: '1',
    name: 'Indian Oil Petrol Pump',
    address: 'MG Road, Bangalore',
    lat: 12.9716,
    lng: 77.5946,
    fuel_types: ['petrol', 'diesel', 'lpg'],
    distance: 0.8
  },
  {
    id: '2',
    name: 'HP Petrol Station',
    address: 'Brigade Road, Bangalore',
    lat: 12.9698,
    lng: 77.6205,
    fuel_types: ['petrol', 'diesel'],
    distance: 1.2
  },
  {
    id: '3',
    name: 'Bharat Petroleum',
    address: 'Koramangala, Bangalore',
    lat: 12.9279,
    lng: 77.6271,
    fuel_types: ['petrol', 'diesel', 'lpg'],
    distance: 2.1
  }
];

// Mock historical data for 7-day trends
export const generateMockHistoricalData = (city: string, fuelType: string) => {
  const basePrice = mockFuelPrices.find(p => p.city === city)?.[fuelType as keyof FuelPrice] as number || 100;
  const data = [];
  
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const variation = (Math.random() - 0.5) * 3; // ±1.5 price variation
    data.push({
      date: date.toISOString().split('T')[0],
      price: Number((basePrice + variation).toFixed(2))
    });
  }
  
  return data;
};

export const indianCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 
  'Hyderabad', 'Pune', 'Ahmedabad', 'Jaipur', 'Lucknow',
  'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal'
];