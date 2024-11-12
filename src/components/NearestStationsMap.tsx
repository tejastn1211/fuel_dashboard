import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { MapPin, Navigation, Phone, Clock } from 'lucide-react';
import { mockStations } from '../data/mockData';

const NearestStationsMap: React.FC = () => {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = () => {
    setLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLoading(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Fallback to Bangalore coordinates for demo
          setUserLocation({ lat: 12.9716, lng: 77.5946 });
          setLoading(false);
        }
      );
    } else {
      setUserLocation({ lat: 12.9716, lng: 77.5946 });
      setLoading(false);
    }
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the Earth in kilometers
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distance in km
  };

  const stationsWithDistance = userLocation 
    ? mockStations.map(station => ({
        ...station,
        distance: calculateDistance(
          userLocation.lat, userLocation.lng,
          station.lat, station.lng
        )
      })).sort((a, b) => a.distance - b.distance)
    : mockStations;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          Nearest Fuel Stations
        </CardTitle>
        <p className="text-sm text-gray-600 mt-1">Find fuel stations near your location</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {!userLocation && (
            <div className="text-center py-8">
              <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-600 mb-4">Enable location access to find nearby fuel stations</p>
              <Button onClick={getCurrentLocation} disabled={loading}>
                {loading ? 'Getting Location...' : 'Get My Location'}
              </Button>
            </div>
          )}

          {userLocation && (
            <>
              <div className="bg-blue-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 text-blue-700">
                  <Navigation className="w-4 h-4" />
                  <span className="font-medium">Your location detected</span>
                </div>
                <p className="text-sm text-blue-600 mt-1">
                  Showing {stationsWithDistance.length} stations nearby
                </p>
              </div>

              <div className="grid gap-4">
                {stationsWithDistance.map((station, index) => (
                  <div 
                    key={station.id}
                    className={`border rounded-lg p-4 hover:shadow-md transition-shadow ${
                      index === 0 ? 'border-green-300 bg-gradient-to-r from-green-50 to-emerald-50 shadow-lg' : 'border-gray-200 hover:border-purple-200 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                          {station.name}
                          {index === 0 && (
                            <span className="bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg animate-bounce">
                              Nearest
                            </span>
                          )}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">{station.address}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                          {station.distance.toFixed(1)} km
                        </p>
                        <p className="text-xs text-gray-500">
                          ~{Math.round(station.distance * 3)} mins
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-3">
                      {station.fuel_types.map(fuel => (
                        <span 
                          key={fuel}
                          className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 text-xs font-medium px-3 py-1 rounded-full capitalize shadow-sm"
                        >
                          {fuel}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center text-sm">
                      <div className="flex items-center gap-4 text-gray-600">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>24/7</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Phone className="w-3 h-3" />
                          <span>Call</span>
                        </div>
                      </div>
                      <Button size="sm" variant="outline">
                        Get Directions
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-medium text-yellow-800 mb-2">💡 Quick Tips</h4>
                <ul className="text-sm text-yellow-700 space-y-1">
                  <li>• Call ahead to confirm fuel availability</li>
                  <li>• Check for digital payment options</li>
                  <li>• Consider traffic conditions for accurate travel time</li>
                </ul>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default NearestStationsMap;