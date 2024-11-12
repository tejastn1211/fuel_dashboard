import React, { useState } from 'react';
import PriceTrendChart from '../components/PriceTrendChart';
import CitySelector from '../components/CitySelector';

const Trends: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('Mumbai');
  const [selectedFuelType, setSelectedFuelType] = useState<string>('petrol');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Price Trends</h1>
        <p className="text-gray-600 mt-1">Analyze 7-day fuel price trends with interactive charts</p>
      </div>

      {/* City Selection */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Select City for Analysis</h2>
        <div className="w-full max-w-xs">
          <CitySelector
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            placeholder="Choose a city"
          />
        </div>
      </div>

      {/* Trend Chart */}
      <PriceTrendChart
        selectedCity={selectedCity}
        selectedFuelType={selectedFuelType}
        onFuelTypeChange={setSelectedFuelType}
      />

      {/* Analysis Tips */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-800 mb-3">📈 Understanding Trends</h3>
          <ul className="text-sm text-blue-700 space-y-2">
            <li>• Daily price changes reflect global crude oil prices</li>
            <li>• Weekend prices may vary due to lower demand</li>
            <li>• State tax changes can cause sudden price jumps</li>
            <li>• Hover over chart points for detailed price information</li>
          </ul>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="font-semibold text-green-800 mb-3">💡 Smart Buying Tips</h3>
          <ul className="text-sm text-green-700 space-y-2">
            <li>• Fill up when you see a downward trend</li>
            <li>• Monday-Tuesday often have lower prices</li>
            <li>• Avoid filling up before weekends when possible</li>
            <li>• Set price alerts to catch the best deals</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Trends;