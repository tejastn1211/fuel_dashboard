import React from 'react';
import { Select, SelectOption } from './ui/Select';
import { indianCities } from '../data/mockData';

interface CitySelectorProps {
  selectedCity: string;
  onCityChange: (city: string) => void;
  placeholder?: string;
  className?: string;
}

const CitySelector: React.FC<CitySelectorProps> = ({ 
  selectedCity, 
  onCityChange, 
  placeholder = "Select a city",
  className = ''
}) => {
  return (
    <Select
      value={selectedCity}
      onChange={onCityChange}
      placeholder={placeholder}
      className={className}
    >
      {indianCities.map(city => (
        <SelectOption key={city} value={city}>
          {city}
        </SelectOption>
      ))}
    </Select>
  );
};

export default CitySelector;