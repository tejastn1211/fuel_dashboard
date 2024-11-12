import React from 'react';
import FuelCalculator from '../components/FuelCalculator';

const Calculator: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Fuel Cost Calculator</h1>
        <p className="text-gray-600 mt-1">Calculate estimated fuel costs for your trips with current prices</p>
      </div>

      <FuelCalculator />

      {/* Additional Information */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-800 mb-3">🧮 How the Calculator Works</h3>
          <ul className="text-sm text-blue-700 space-y-2">
            <li>• Uses real-time fuel prices from your selected city</li>
            <li>• Calculates fuel needed based on distance and vehicle mileage</li>
            <li>• Provides accurate cost estimates for trip planning</li>
            <li>• Accounts for current market rates and taxes</li>
          </ul>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="font-semibold text-green-800 mb-3">💰 Money-Saving Tips</h3>
          <ul className="text-sm text-green-700 space-y-2">
            <li>• Plan routes through cities with lower fuel prices</li>
            <li>• Consider carpooling for long-distance travel</li>
            <li>• Maintain proper tire pressure to improve mileage</li>
            <li>• Drive at steady speeds to maximize fuel efficiency</li>
          </ul>
        </div>
      </div>

      {/* Mileage Reference */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4">📋 Average Vehicle Mileage Reference</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-medium text-gray-800 mb-2">Hatchback Cars</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Maruti Swift: 22-24 km/L</li>
              <li>• Hyundai i20: 20-22 km/L</li>
              <li>• Tata Tiago: 20-23 km/L</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 mb-2">Sedan Cars</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Honda City: 17-19 km/L</li>
              <li>• Maruti Ciaz: 20-22 km/L</li>
              <li>• Hyundai Verna: 17-20 km/L</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-gray-800 mb-2">SUVs</h4>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• Maruti Vitara Brezza: 17-19 km/L</li>
              <li>• Hyundai Creta: 16-18 km/L</li>
              <li>• Tata Nexon: 17-19 km/L</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;