import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  BarChart3, 
  TrendingUp, 
  Calculator, 
  MapPin, 
  Bell,
  Fuel
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const menuItems = [
    { to: '/', label: 'Dashboard', icon: Home, color: 'from-blue-500 to-purple-600' },
    { to: '/comparison', label: 'Price Comparison', icon: BarChart3, color: 'from-green-500 to-teal-600' },
    { to: '/trends', label: 'Price Trends', icon: TrendingUp, color: 'from-orange-500 to-red-600' },
    { to: '/calculator', label: 'Fuel Calculator', icon: Calculator, color: 'from-pink-500 to-rose-600' },
    { to: '/stations', label: 'Fuel Stations', icon: MapPin, color: 'from-indigo-500 to-blue-600' },
    { to: '/alerts', label: 'Price Alerts', icon: Bell, color: 'from-yellow-500 to-orange-600' }
  ];

  return (
    <aside className="w-64 bg-gradient-to-b from-slate-50 to-white border-r border-gray-200 min-h-screen shadow-xl">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
            <Fuel className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Fuel Insights</h1>
            <p className="text-sm text-gray-500">Smart Dashboard</p>
          </div>
        </div>
      </div>

      <nav className="p-6">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                      isActive
                        ? `bg-gradient-to-r ${item.color} text-white shadow-lg`
                        : 'text-gray-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 hover:text-purple-700 hover:shadow-md'
                    }`
                  }
                >
                  <IconComponent className="w-5 h-5 group-hover:animate-pulse" />
                  <span className="font-medium">{item.label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

   
    </aside>
  );
};

export default Sidebar;