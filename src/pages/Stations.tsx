import React from 'react';
import NearestStationsMap from '../components/NearestStationsMap';

const Stations: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Fuel Stations</h1>
        <p className="text-gray-600 mt-1">Find nearest fuel stations with directions and real-time information</p>
      </div>

      <NearestStationsMap />

      {/* Additional Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="font-semibold text-blue-800 mb-3">🗺️ Station Features</h3>
          <ul className="text-sm text-blue-700 space-y-2">
            <li>• Real-time distance and travel time estimates</li>
            <li>• Fuel type availability (Petrol, Diesel, LPG)</li>
            <li>• Operating hours and contact information</li>
            <li>• Direct navigation to selected stations</li>
          </ul>
        </div>
        
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <h3 className="font-semibold text-green-800 mb-3">⛽ Station Tips</h3>
          <ul className="text-sm text-green-700 space-y-2">
            <li>• Call ahead to confirm fuel availability</li>
            <li>• Check for digital payment options</li>
            <li>• Consider traffic conditions for accurate timing</li>
            <li>• Look for stations with additional services</li>
          </ul>
        </div>
      </div>

      {/* Popular Fuel Station Chains */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h3 className="font-semibold text-gray-900 mb-4">🏪 Popular Fuel Station Chains in India</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <h4 className="font-medium text-red-800">Indian Oil</h4>
            <p className="text-sm text-red-600 mt-1">Largest network in India</p>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <h4 className="font-medium text-orange-800">Hindustan Petroleum</h4>
            <p className="text-sm text-orange-600 mt-1">HP branded stations</p>
          </div>
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-800">Bharat Petroleum</h4>
            <p className="text-sm text-blue-600 mt-1">BPCL retail outlets</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <h4 className="font-medium text-green-800">Reliance</h4>
            <p className="text-sm text-green-600 mt-1">Private retail network</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stations;