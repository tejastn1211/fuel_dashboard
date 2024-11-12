import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Select, SelectOption } from './ui/Select';
import { Button } from './ui/Button';
import { Calculator, MapPin, Fuel } from 'lucide-react';
import { TripCalculation } from '../types/fuel';
import { mockFuelPrices } from '../data/mockData';

const FuelCalculator: React.FC = () => {
  const [distance, setDistance] = useState<string>('');
  const [mileage, setMileage] = useState<string>('');
  const [fuelType, setFuelType] = useState<string>('petrol');
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [calculation, setCalculation] = useState<TripCalculation | null>(null);

  const calculateTripCost = () => {
    if (!distance || !mileage || !selectedCity) return;

    const cityData = mockFuelPrices.find(price => price.city === selectedCity);
    if (!cityData) return;

    const distanceNum = parseFloat(distance);
    const mileageNum = parseFloat(mileage);
    const fuelPrice = cityData[fuelType as keyof typeof cityData] as number;

    const fuelNeeded = distanceNum / mileageNum;
    const totalCost = fuelNeeded * fuelPrice;

    setCalculation({
      distance: distanceNum,
      mileage: mileageNum,
      fuel_type: fuelType as 'petrol' | 'diesel' | 'lpg',
      fuel_price: fuelPrice,
      total_cost: totalCost,
      fuel_needed: fuelNeeded
    });
  };

  const resetCalculation = () => {
    setDistance('');
    setMileage('');
    setFuelType('petrol');
    setSelectedCity('');
    setCalculation(null);
  };

  const fuelTypes = [
    { value: 'petrol', label: 'Petrol' },
    { value: 'diesel', label: 'Diesel' }
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          Fuel Cost Calculator
        </CardTitle>
        <p className="text-sm text-gray-600 mt-1">Calculate estimated fuel cost for your trip</p>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <MapPin className="inline w-4 h-4 mr-1" />
                City
              </label>
              <Select
                value={selectedCity}
                onChange={setSelectedCity}
                placeholder="Select city"
              >
                {mockFuelPrices.map(price => (
                  <SelectOption key={price.city} value={price.city}>
                    {price.city}
                  </SelectOption>
                ))}
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Distance (km)
              </label>
              <Input
                type="number"
                placeholder="Enter distance"
                value={distance}
                onChange={(e) => setDistance(e.target.value)}
                min="1"
                step="0.1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Vehicle Mileage (km/L)
              </label>
              <Input
                type="number"
                placeholder="Enter mileage"
                value={mileage}
                onChange={(e) => setMileage(e.target.value)}
                min="1"
                step="0.1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Fuel className="inline w-4 h-4 mr-1" />
                Fuel Type
              </label>
              <Select
                value={fuelType}
                onChange={setFuelType}
                placeholder="Select fuel type"
              >
                {fuelTypes.map(fuel => (
                  <SelectOption key={fuel.value} value={fuel.value}>
                    {fuel.label}
                  </SelectOption>
                ))}
              </Select>
            </div>

            <div className="flex gap-3 pt-2">
              <Button 
                onClick={calculateTripCost}
                disabled={!distance || !mileage || !selectedCity}
                className="flex-1"
              >
                Calculate Cost
              </Button>
              <Button 
                variant="outline" 
                onClick={resetCalculation}
              >
                Reset
              </Button>
            </div>
          </div>

          <div className="lg:pl-6 lg:border-l border-gray-200">
            {calculation ? (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Trip Cost Breakdown</h3>
                
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-center">
                    <p className="text-sm text-blue-600 font-medium">Total Trip Cost</p>
                    <p className="text-3xl font-bold text-blue-900 mt-1">
                      ₹{calculation.total_cost.toFixed(2)}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Distance:</span>
                    <span className="font-medium">{calculation.distance} km</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Vehicle Mileage:</span>
                    <span className="font-medium">{calculation.mileage} km/L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Fuel Price:</span>
                    <span className="font-medium">₹{calculation.fuel_price.toFixed(2)}/L</span>
                  </div>
                  <div className="flex justify-between border-t border-gray-300 pt-2">
                    <span className="text-gray-600">Fuel Required:</span>
                    <span className="font-medium">{calculation.fuel_needed.toFixed(2)} L</span>
                  </div>
                </div>

                <div className="bg-green-50 p-4 rounded-lg text-center">
                  <p className="text-sm text-green-600">
                    💡 Tip: Consider carpooling or using public transport for longer trips to save costs!
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-500">
                <div className="text-center">
                  <Calculator className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p>Fill in the details to calculate your trip cost</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default FuelCalculator;