import React from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { FuelPrice } from '../types/fuel';
import { Fuel, Zap, Truck, Home } from 'lucide-react';

interface FuelPriceCardProps {
  fuelData: FuelPrice;
  showBreakdown?: boolean;
}

const FuelPriceCard: React.FC<FuelPriceCardProps> = ({ fuelData, showBreakdown = false }) => {
  const fuelIcons = {
    petrol: <Fuel className="w-5 h-5 text-red-500" />,
    diesel: <Truck className="w-5 h-5 text-blue-500" />,
    lpg: <Home className="w-5 h-5 text-orange-500" />,
    ev: <Zap className="w-5 h-5 text-green-500" />
  };

  const fuelTypes = [
    { key: 'petrol', label: 'Petrol', price: fuelData.petrol, unit: '₹/L' },
    { key: 'diesel', label: 'Diesel', price: fuelData.diesel, unit: '₹/L' },
    { key: 'lpg', label: 'LPG', price: fuelData.lpg, unit: '₹/Cylinder' },
    { key: 'ev', label: 'EV Charging', price: fuelData.ev_rate, unit: '₹/kWh' }
  ];

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>{fuelData.city}, {fuelData.state}</span>
          <span className="text-sm text-gray-500 font-normal">{fuelData.date}</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {fuelTypes.map(fuel => (
            <div key={fuel.key} className="flex items-center p-4 border-2 border-gray-100 rounded-xl hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:border-purple-200 transition-all duration-300 transform hover:scale-105 cursor-pointer shadow-sm hover:shadow-md">
              {fuelIcons[fuel.key as keyof typeof fuelIcons]}
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-700">{fuel.label}</p>
                <p className="text-lg font-bold text-gray-900">
                  {fuel.price.toFixed(2)} <span className="text-sm font-normal text-gray-600">{fuel.unit}</span>
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {showBreakdown && fuelData.base_price && (
          <div className="mt-6 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-medium text-gray-700 mb-3">Price Breakdown (Petrol)</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Price:</span>
                <span className="font-medium">₹{fuelData.base_price?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Central Excise:</span>
                <span className="font-medium">₹{fuelData.central_excise?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">State Tax:</span>
                <span className="font-medium">₹{fuelData.state_tax?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Dealer Commission:</span>
                <span className="font-medium">₹{fuelData.dealer_commission?.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-200 font-semibold">
                <span>Total Price:</span>
                <span>₹{fuelData.petrol.toFixed(2)}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FuelPriceCard;