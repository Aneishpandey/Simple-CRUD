// WeatherDashboard.tsx
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useWeather } from '@/hooks/useWeather';
import {
  fetchWeatherStart,
  fetchWeatherSuccess,
  fetchWeatherFailure,
} from '@/store/slice/weatherSlice';
import type { AppDispatch, RootState } from '@/store/slice/index';
import CurrentWeatherCard from './CurrentWeatherCard';

const WeatherDashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data, isLoading, isError, error } = useWeather();

  const weather = useSelector((state: RootState) => state.weather);

  useEffect(() => {
    dispatch(fetchWeatherStart());

    if (data) {
      dispatch(fetchWeatherSuccess({
        current: data, // ✅ data is CurrentWeather[]
        forecast: {
          city: data[0]?.city ?? '',
          country: data[0]?.country ?? '',
          entries: [],
        },
      }));
    }

    if (isError && error instanceof Error) {
      dispatch(fetchWeatherFailure({
        code: 'FETCH_ERROR',
        message: error.message,
      }));
    }
  }, [data, isError, error, dispatch]);

  if (isLoading || weather.loading) {
    return <div className="text-center mt-10 text-blue-700">Loading current weather...</div>;
  }

  if (weather.error) {
    return (
      <div className="text-center mt-10 text-red-600">
        Error: {weather.error.message}
      </div>
    );
  }

  if (!weather.current || weather.current.length === 0) {
    return (
      <div className="text-center mt-10 text-gray-600">
        No weather data available.
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-3xl font-bold text-center mt-10 mb-6">Current Weather</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {weather.current.map((item) => (
          <CurrentWeatherCard key={item.city} weather={item} />
        ))}
      </div>
    </div>
  );
};

export default WeatherDashboard;
