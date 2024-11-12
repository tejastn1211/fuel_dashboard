import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { Select, SelectOption } from './ui/Select';
import { Bell, Plus, Trash2, CheckCircle } from 'lucide-react';
import { Alert } from '../types/fuel';
import { mockFuelPrices } from '../data/mockData';

const PriceAlerts: React.FC = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAlert, setNewAlert] = useState({
    city: '',
    fuel_type: 'petrol' as 'petrol' | 'diesel' | 'lpg' | 'ev',
    threshold: '',
    condition: 'below' as 'below' | 'above'
  });

  const createAlert = () => {
    if (!newAlert.city || !newAlert.threshold) return;

    const alert: Alert = {
      id: Date.now().toString(),
      user_id: 'user-1',
      city: newAlert.city,
      fuel_type: newAlert.fuel_type,
      threshold: parseFloat(newAlert.threshold),
      is_active: true,
      notified: false,
      created_at: new Date().toISOString()
    };

    setAlerts([...alerts, alert]);
    setNewAlert({ city: '', fuel_type: 'petrol', threshold: '', condition: 'below' });
    setShowCreateForm(false);
  };

  const deleteAlert = (id: string) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const toggleAlert = (id: string) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, is_active: !alert.is_active } : alert
    ));
  };

  const getCurrentPrice = (city: string, fuelType: string) => {
    const cityData = mockFuelPrices.find(price => price.city === city);
    return cityData?.[fuelType as keyof typeof cityData] as number || 0;
  };

  const checkAlertStatus = (alert: Alert) => {
    const currentPrice = getCurrentPrice(alert.city, alert.fuel_type);
    const isTriggered = currentPrice <= alert.threshold;
    return { currentPrice, isTriggered };
  };

  const fuelTypes = [
    { value: 'petrol', label: 'Petrol' },
    { value: 'diesel', label: 'Diesel' },
    { value: 'lpg', label: 'LPG' },
    { value: 'ev', label: 'EV Charging' }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Price Alerts
            </CardTitle>
            <p className="text-sm text-gray-600 mt-1">
              Get notified when fuel prices drop below your target
            </p>
          </div>
          <Button onClick={() => setShowCreateForm(true)} className="flex items-center gap-2">
            <Plus className="w-4 h-4" />
            New Alert
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {showCreateForm && (
          <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
            <h3 className="font-medium text-gray-900 mb-4">Create New Alert</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                <Select
                  value={newAlert.city}
                  onChange={(city) => setNewAlert({...newAlert, city})}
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
                <label className="block text-sm font-medium text-gray-700 mb-2">Fuel Type</label>
                <Select
                  value={newAlert.fuel_type}
                  onChange={(fuel_type) => setNewAlert({...newAlert, fuel_type: fuel_type as any})}
                >
                  {fuelTypes.map(fuel => (
                    <SelectOption key={fuel.value} value={fuel.value}>
                      {fuel.label}
                    </SelectOption>
                  ))}
                </Select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Alert when price is below
                </label>
                <Input
                  type="number"
                  placeholder="₹ 95.00"
                  value={newAlert.threshold}
                  onChange={(e) => setNewAlert({...newAlert, threshold: e.target.value})}
                  step="0.01"
                />
              </div>
              
              <div className="flex items-end gap-2">
                <Button onClick={createAlert} disabled={!newAlert.city || !newAlert.threshold}>
                  Create Alert
                </Button>
                <Button variant="outline" onClick={() => setShowCreateForm(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        )}

        {alerts.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No price alerts yet</h3>
            <p className="text-gray-600 mb-4">Create your first alert to get notified when prices drop</p>
            <Button onClick={() => setShowCreateForm(true)}>
              Create Your First Alert
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {alerts.map(alert => {
              const { currentPrice, isTriggered } = checkAlertStatus(alert);
              
              return (
                <div 
                  key={alert.id}
                  className={`border rounded-lg p-4 ${
                    isTriggered 
                      ? 'border-green-200 bg-green-50' 
                      : 'border-gray-200 hover:bg-gray-50'
                  } transition-colors`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-gray-900">
                          {alert.city} - {fuelTypes.find(f => f.value === alert.fuel_type)?.label}
                        </h4>
                        {isTriggered && (
                          <span className="flex items-center gap-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white text-xs font-medium px-3 py-1 rounded-full shadow-lg animate-pulse">
                            <CheckCircle className="w-3 h-3" />
                            Alert Triggered!
                          </span>
                        )}
                        {!alert.is_active && (
                          <span className="bg-gradient-to-r from-gray-300 to-gray-400 text-white text-xs font-medium px-3 py-1 rounded-full">
                            Paused
                          </span>
                        )}
                      </div>
                      
                      <div className="text-sm text-gray-600 space-y-1">
                        <p>
                          Alert when price drops below <span className="font-medium text-gray-900">₹{alert.threshold}</span>
                        </p>
                        <p>
                          Current price: <span className="font-medium text-gray-900">₹{currentPrice.toFixed(2)}</span>
                          {isTriggered && (
                            <span className="text-green-600 font-medium ml-2">
                              (₹{(alert.threshold - currentPrice).toFixed(2)} below target!)
                            </span>
                          )}
                        </p>
                        <p className="text-xs">
                          Created: {new Date(alert.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2 ml-4">
                      <Button
                        size="sm"
                        variant={alert.is_active ? 'outline' : 'secondary'}
                        onClick={() => toggleAlert(alert.id)}
                      >
                        {alert.is_active ? 'Pause' : 'Resume'}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => deleteAlert(alert.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {alerts.length > 0 && (
          <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-900 mb-2">📱 How Alerts Work</h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• We check prices daily and send notifications when your conditions are met</li>
              <li>• You can pause/resume alerts anytime without losing your settings</li>
              <li>• Alerts remain active until you delete them or prices rise above threshold</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PriceAlerts;