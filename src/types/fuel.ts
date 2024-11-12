export interface FuelPrice {
  id: string;
  city: string;
  state: string;
  petrol: number;
  diesel: number;
  lpg: number;
  ev_rate: number;
  date: string;
  base_price?: number;
  central_excise?: number;
  state_tax?: number;
  dealer_commission?: number;
}

export interface FuelStation {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  fuel_types: string[];
  distance?: number;
}

export interface Alert {
  id: string;
  user_id: string;
  city: string;
  fuel_type: 'petrol' | 'diesel' | 'lpg' | 'ev';
  threshold: number;
  is_active: boolean;
  notified: boolean;
  created_at: string;
}

export interface TripCalculation {
  distance: number;
  mileage: number;
  fuel_type: 'petrol' | 'diesel' | 'lpg';
  fuel_price: number;
  total_cost: number;
  fuel_needed: number;
}