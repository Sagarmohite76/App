import React, { useState, useEffect } from 'react';
import Search from './components/Search';
import CurrentWeather from './components/CurrentWeather';
import Forecast from './components/Forecast';
import { fetchWeather } from './services/weatherService';
import { Loader2, CloudSun } from 'lucide-react';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (city) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(city);
      setWeatherData(data);
    } catch (err) {
      setError(err.message === 'City not found' ? 'City not found. Please try again.' : 'Failed to fetch weather data.');
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  // Initial load for London or User location
  useEffect(() => {
    handleSearch('London');
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-700 to-indigo-900 flex flex-col items-center py-12 px-4">
      {/* Header */}
      <div className="flex items-center gap-3 mb-12">
        <CloudSun size={40} className="text-blue-400" />
        <h1 className="text-4xl font-black text-white tracking-tighter uppercase">SkyCast</h1>
      </div>

      <Search onSearch={handleSearch} />

      {loading && (
        <div className="mt-20 flex flex-col items-center animate-pulse">
          <Loader2 className="text-white animate-spin mb-4" size={48} />
          <p className="text-white text-lg font-medium">Fetching weather...</p>
        </div>
      )}

      {error && (
        <div className="mt-8 p-4 bg-red-500/20 border border-red-500/50 rounded-2xl text-red-200 backdrop-blur-md">
          {error}
        </div>
      )}

      {!loading && weatherData && (
        <div className="w-full flex flex-col animate-fade-in">
          <CurrentWeather data={weatherData.current} />
          <Forecast forecast={weatherData.forecast} />
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto pt-16 text-white/40 text-sm font-medium">
        Powered by Open-Meteo API
      </footer>
    </div>
  );
}

export default App;
