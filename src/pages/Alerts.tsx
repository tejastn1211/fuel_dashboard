import React from 'react';
import PriceAlerts from '../components/PriceAlerts';

const Alerts: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Price Alerts</h1>
        <p className="text-gray-600 mt-1">Get notified when fuel prices reach your target levels</p>
      </div>

      <PriceAlerts />
    </div>
  );
};

export default Alerts;