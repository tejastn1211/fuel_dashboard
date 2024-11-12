import React, { useState } from 'react';
import FuelPriceCard from '../components/FuelPriceCard';
import CitySelector from '../components/CitySelector';
import { mockFuelPrices } from '../data/mockData';
import { TrendingUp, TrendingDown, BarChart3, Calculator } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';

const Dashboard: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>('Mumbai');

  const selectedCityData = mockFuelPrices.find(price => price.city === selectedCity);
  
  // Calculate some quick stats
  const allPetrolPrices = mockFuelPrices.map(p => p.petrol);
  const avgPetrolPrice = allPetrolPrices.reduce((a, b) => a + b, 0) / allPetrolPrices.length;
  const minPetrolPrice = Math.min(...allPetrolPrices);
  const maxPetrolPrice = Math.max(...allPetrolPrices);
  
  const currentPetrolPrice = selectedCityData?.petrol || 0;
  const priceVsAverage = currentPetrolPrice - avgPetrolPrice;

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Fuel Price Dashboard</h1>
          <p className="text-gray-600 mt-1">Real-time fuel prices and insights across Indian cities</p>
        </div>
        <div className="w-full lg:w-64">
          <CitySelector 
            selectedCity={selectedCity}
            onCityChange={setSelectedCity}
            placeholder="Select your city"
          />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Current Petrol</p>
                <p className="text-2xl font-bold text-gray-900">
                  ₹{currentPetrolPrice.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-red-400 to-pink-500 rounded-full shadow-lg">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className={`text-sm mt-2 ${priceVsAverage >= 0 ? 'text-red-600' : 'text-green-600'}`}>
              {priceVsAverage >= 0 ? '+' : ''}₹{priceVsAverage.toFixed(2)} vs national avg
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Lowest Price</p>
                <p className="text-2xl font-bold text-green-600">
                  ₹{minPetrolPrice.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full shadow-lg">
                <TrendingDown className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {mockFuelPrices.find(p => p.petrol === minPetrolPrice)?.city}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Highest Price</p>
                <p className="text-2xl font-bold text-red-600">
                  ₹{maxPetrolPrice.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-red-400 to-rose-500 rounded-full shadow-lg">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {mockFuelPrices.find(p => p.petrol === maxPetrolPrice)?.city}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Price Variance</p>
                <p className="text-2xl font-bold text-orange-600">
                  ₹{(maxPetrolPrice - minPetrolPrice).toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full shadow-lg">
                <Calculator className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-2">
              Max difference across cities
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Price Card */}
      {selectedCityData && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <FuelPriceCard fuelData={selectedCityData} showBreakdown={false} />
          <FuelPriceCard fuelData={selectedCityData} showBreakdown={true} />
        </div>
      )}

      {/* Recent Updates */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Today's Price Updates</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockFuelPrices.slice(0, 6).map(price => (
              <div key={price.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                <div className="flex justify-between items-center mb-2">
                  <h4 className="font-medium text-gray-900">{price.city}</h4>
                  <span className="text-xs text-gray-500">{price.date}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-600">Petrol:</span>
                    <span className="font-medium ml-1">₹{price.petrol.toFixed(2)}</span>
                  </div>
                  <div>
                    <span className="text-gray-600">Diesel:</span>
                    <span className="font-medium ml-1">₹{price.diesel.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;