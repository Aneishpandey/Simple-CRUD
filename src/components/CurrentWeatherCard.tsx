// components/CurrentWeatherCard.tsx
import React from 'react';
import { type CurrentWeather } from '@/types';

interface Props {
  weather: CurrentWeather;
}

const CurrentWeatherCard: React.FC<Props> = ({ weather }) => {
  return (
    <div className="rounded-lg shadow-lg p-6 bg-blue-50 max-w-sm mx-auto mt-6">
      <h2 className="text-xl font-semibold mb-2">{weather.city}, {weather.country}</h2>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-4xl font-bold">{weather.temperature}°C</p>
          <p className="text-sm text-gray-500">Feels like {weather.feelsLike}°C</p>
        </div>
        <img src={weather.weatherIcon} alt={weather.weatherCondition} className="w-16 h-16" />
      </div>
      <p className="mt-4 text-gray-700 capitalize">{weather.weatherCondition}</p>
      <div className="grid grid-cols-2 gap-2 mt-4 text-sm text-gray-600">
        <p><strong>Humidity:</strong> {weather.humidity}%</p>
        <p><strong>Pressure:</strong> {weather.pressure} hPa</p>
        <p><strong>Wind Speed:</strong> {weather.windSpeed} km/h</p>
        <p><strong>Wind Dir:</strong> {weather.windDirection}°</p>
      </div>
      <p className="mt-2 text-xs text-gray-400">
        Last updated: {new Date(weather.timestamp).toLocaleTimeString()}
      </p>
    </div>
  );
};

export default CurrentWeatherCard;
