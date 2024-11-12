import React, { useState } from 'react';
import PriceComparisonTable from '../components/PriceComparisonTable';
import CitySelector from '../components/CitySelector';
import { Button } from '../components/ui/Button';
import { mockFuelPrices } from '../data/mockData';
import { Plus, X } from 'lucide-react';

const Comparison: React.FC = () => {
  const [selectedCities, setSelectedCities] = useState<string[]>(['Mumbai', 'Delhi']);
  const [newCity, setNewCity] = useState<string>('');

  const addCity = () => {
    if (newCity && !selectedCities.includes(newCity)) {
      setSelectedCities([...selectedCities, newCity]);
      setNewCity('');
    }
  };

  const removeCity = (city: string) => {
    setSelectedCities(selectedCities.filter(c => c !== city));
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Price Comparison</h1>
        <p className="text-gray-600 mt-1">Compare fuel prices across multiple cities</p>
      </div>

      {/* City Selection */}
      <div className="bg-white p-6 rounded-lg border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Selected Cities</h2>
        
        {/* Current Cities */}
        <div className="flex flex-wrap gap-2 mb-4">
          {selectedCities.map(city => (
            <div key={city} className="flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
              <span className="font-medium">{city}</span>
              <button
                onClick={() => removeCity(city)}
                className="hover:bg-blue-200 rounded-full p-1 transition-colors"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Add New City */}
        <div className="flex gap-3 items-end">
          <div className="flex-1 max-w-xs">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add City to Compare
            </label>
            <CitySelector
              selectedCity={newCity}
              onCityChange={setNewCity}
              placeholder="Select city to add"
            />
          </div>
          <Button 
            onClick={addCity}
            disabled={!newCity || selectedCities.includes(newCity)}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add City
          </Button>
        </div>

        <p className="text-sm text-gray-600 mt-3">
          💡 Compare up to 8 cities to find the best fuel prices in your region
        </p>
      </div>

      {/* Comparison Table */}
      <PriceComparisonTable 
        cities={selectedCities}
        fuelPrices={mockFuelPrices}
      />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <h3 className="font-semibold text-green-800 mb-2">💰 Money Saving Tip</h3>
          <p className="text-sm text-green-700">
            Plan your fuel stops in cities with lower prices during long trips to save money.
          </p>
        </div>
        
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2">📊 Price Analysis</h3>
          <p className="text-sm text-blue-700">
            Track price differences to understand regional fuel taxation and market trends.
          </p>
        </div>
        
        <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
          <h3 className="font-semibold text-orange-800 mb-2">🚗 Trip Planning</h3>
          <p className="text-sm text-orange-700">
            Use the Fuel Calculator to estimate total trip costs based on these price comparisons.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Comparison;