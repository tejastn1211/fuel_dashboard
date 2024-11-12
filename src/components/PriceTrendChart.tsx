import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { Card, CardHeader, CardContent, CardTitle } from './ui/Card';
import { Select, SelectOption } from './ui/Select';
import { generateMockHistoricalData } from '../data/mockData';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

interface PriceTrendChartProps {
  selectedCity: string;
  selectedFuelType: string;
  onFuelTypeChange: (fuelType: string) => void;
}

const PriceTrendChart: React.FC<PriceTrendChartProps> = ({ 
  selectedCity, 
  selectedFuelType, 
  onFuelTypeChange 
}) => {
  const fuelTypes = [
    { value: 'petrol', label: 'Petrol' },
    { value: 'diesel', label: 'Diesel' },
    { value: 'lpg', label: 'LPG' },
    { value: 'ev_rate', label: 'EV Charging' }
  ];

  const historicalData = generateMockHistoricalData(selectedCity, selectedFuelType);
  
  const data = {
    labels: historicalData.map(d => {
      const date = new Date(d.date);
      return date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
    }),
    datasets: [
      {
        label: `${selectedFuelType.charAt(0).toUpperCase() + selectedFuelType.slice(1)} Price`,
        data: historicalData.map(d => d.price),
        fill: true,
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        borderColor: '#3B82F6',
        borderWidth: 3,
        pointBackgroundColor: '#3B82F6',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 6,
        pointHoverRadius: 8,
        tension: 0.4
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: false
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#ffffff',
        borderColor: '#3B82F6',
        borderWidth: 1,
        displayColors: false,
        callbacks: {
          label: function(context: any) {
            const unit = selectedFuelType === 'lpg' ? '₹/Cylinder' : 
                        selectedFuelType === 'ev_rate' ? '₹/kWh' : '₹/L';
            return `Price: ₹${context.parsed.y.toFixed(2)} ${unit}`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        },
        border: {
          color: '#E5E7EB'
        }
      },
      y: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        border: {
          color: '#E5E7EB'
        },
        ticks: {
          callback: function(value: any) {
            return '₹' + value.toFixed(0);
          }
        }
      }
    },
    interaction: {
      intersect: false,
      mode: 'index' as const
    }
  };

  const currentPrice = historicalData[historicalData.length - 1]?.price;
  const previousPrice = historicalData[historicalData.length - 2]?.price;
  const priceChange = currentPrice - previousPrice;
  const priceChangePercent = ((priceChange / previousPrice) * 100);

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <CardTitle>7-Day Price Trend - {selectedCity}</CardTitle>
            <div className="flex items-center gap-4 mt-2">
              <span className="text-2xl font-bold text-gray-900">
                ₹{currentPrice?.toFixed(2)}
              </span>
              <span className={`flex items-center text-sm font-medium ${priceChange >= 0 ? 'text-red-600' : 'text-green-600'}`}>
                {priceChange >= 0 ? '+' : ''}₹{priceChange.toFixed(2)} ({priceChangePercent.toFixed(1)}%)
              </span>
            </div>
          </div>
          <div className="w-full sm:w-48">
            <Select
              value={selectedFuelType}
              onChange={onFuelTypeChange}
              placeholder="Select fuel type"
            >
              {fuelTypes.map(fuel => (
                <SelectOption key={fuel.value} value={fuel.value}>
                  {fuel.label}
                </SelectOption>
              ))}
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-80">
          <Line data={data} options={options} />
        </div>
        <div className="mt-4 text-sm text-gray-600 text-center">
          Data shows price trends for the last 7 days. Hover over points for detailed information.
        </div>
      </CardContent>
    </Card>
  );
};

export default PriceTrendChart;