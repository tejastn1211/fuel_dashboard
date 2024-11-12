import React from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { FuelPrice } from '../types/fuel';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface PriceComparisonTableProps {
  cities: string[];
  fuelPrices: FuelPrice[];
}

const PriceComparisonTable: React.FC<PriceComparisonTableProps> = ({ cities, fuelPrices }) => {
  const filteredPrices = fuelPrices.filter(price => cities.includes(price.city));
  
  const getLowestPrice = (fuelType: keyof FuelPrice) => {
    return Math.min(...filteredPrices.map(price => price[fuelType] as number));
  };
  
  const getHighestPrice = (fuelType: keyof FuelPrice) => {
    return Math.max(...filteredPrices.map(price => price[fuelType] as number));
  };

  const getPriceIndicator = (price: number, fuelType: keyof FuelPrice) => {
    const lowest = getLowestPrice(fuelType);
    const highest = getHighestPrice(fuelType);
    
    if (price === lowest && price !== highest) {
      return <TrendingDown className="w-4 h-4 text-green-500" />;
    } else if (price === highest && price !== lowest) {
      return <TrendingUp className="w-4 h-4 text-red-500" />;
    }
    return <Minus className="w-4 h-4 text-gray-400" />;
  };

  const getPriceCellClass = (price: number, fuelType: keyof FuelPrice) => {
    const lowest = getLowestPrice(fuelType);
    const highest = getHighestPrice(fuelType);
    
    if (price === lowest && price !== highest) {
      return 'bg-green-50 text-green-800 font-semibold';
    } else if (price === highest && price !== lowest) {
      return 'bg-red-50 text-red-800 font-semibold';
    }
    return '';
  };

  if (filteredPrices.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Price Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-8">Select cities to compare fuel prices</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Price Comparison Across Cities</CardTitle>
        <p className="text-sm text-gray-600 mt-1">Lowest prices highlighted in green, highest in red</p>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-2 font-semibold text-gray-700">City</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">Petrol (₹/L)</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">Diesel (₹/L)</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">LPG (₹/Cyl)</th>
                <th className="text-right py-3 px-2 font-semibold text-gray-700">EV (₹/kWh)</th>
              </tr>
            </thead>
            <tbody>
              {filteredPrices.map(price => (
                <tr key={price.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-2 font-medium text-gray-900">
                    {price.city}, {price.state}
                  </td>
                  <td className={`py-3 px-2 text-right rounded-md ${getPriceCellClass(price.petrol, 'petrol')}`}>
                    <div className="flex items-center justify-end gap-2">
                      {getPriceIndicator(price.petrol, 'petrol')}
                      ₹{price.petrol.toFixed(2)}
                    </div>
                  </td>
                  <td className={`py-3 px-2 text-right rounded-md ${getPriceCellClass(price.diesel, 'diesel')}`}>
                    <div className="flex items-center justify-end gap-2">
                      {getPriceIndicator(price.diesel, 'diesel')}
                      ₹{price.diesel.toFixed(2)}
                    </div>
                  </td>
                  <td className={`py-3 px-2 text-right rounded-md ${getPriceCellClass(price.lpg, 'lpg')}`}>
                    <div className="flex items-center justify-end gap-2">
                      {getPriceIndicator(price.lpg, 'lpg')}
                      ₹{price.lpg.toFixed(2)}
                    </div>
                  </td>
                  <td className={`py-3 px-2 text-right rounded-md ${getPriceCellClass(price.ev_rate, 'ev_rate')}`}>
                    <div className="flex items-center justify-end gap-2">
                      {getPriceIndicator(price.ev_rate, 'ev_rate')}
                      ₹{price.ev_rate.toFixed(2)}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {filteredPrices.length > 1 && (
          <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
            {['petrol', 'diesel', 'lpg', 'ev_rate'].map(fuelType => {
              const lowest = getLowestPrice(fuelType as keyof FuelPrice);
              const highest = getHighestPrice(fuelType as keyof FuelPrice);
              const difference = highest - lowest;
              const fuelLabels = {
                petrol: 'Petrol',
                diesel: 'Diesel', 
                lpg: 'LPG',
                ev_rate: 'EV'
              };
              
              return (
                <div key={fuelType} className="text-center p-3 bg-gray-50 rounded-lg">
                  <h4 className="font-medium text-gray-700 text-sm">{fuelLabels[fuelType as keyof typeof fuelLabels]} Difference</h4>
                  <p className="text-lg font-bold text-orange-600 mt-1">₹{difference.toFixed(2)}</p>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PriceComparisonTable;