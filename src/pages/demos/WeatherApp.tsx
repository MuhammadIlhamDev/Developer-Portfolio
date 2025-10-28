import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

interface WeatherData {
  name: string;
  sys: { country: string };
  weather: { description: string; icon: string }[];
  main: { temp: number; feels_like: number; humidity: number; pressure: number };
  wind: { speed: number };
}

interface WeatherAppProps {
  onBack: () => void;
}

const mockWeatherData: WeatherData = {
  name: 'Tokyo',
  sys: { country: 'JP' },
  weather: [{ description: 'clear sky', icon: '01d' }],
  main: { temp: 28, feels_like: 30, humidity: 65, pressure: 1012 },
  wind: { speed: 3.6 },
};

const WeatherApp: React.FC<WeatherAppProps> = ({ onBack }) => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const t = useTranslation();

  const fetchWeather = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError('');
    setWeatherData(null);

    // Simulate API call with mock data
    setTimeout(() => {
      // In a real app, you'd handle errors here. For the demo, we always succeed.
      setWeatherData(mockWeatherData);
      setLoading(false);
    }, 1000);
  };

  const renderContent = () => {
    if (loading) {
      return <p className="text-slate-400">{t('weatherLoading')}</p>;
    }
    if (error) {
      return <p className="text-red-400 font-semibold">{error}</p>;
    }
    if (weatherData) {
      const { name, sys, weather, main, wind } = weatherData;
      const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
      return (
        <>
          <h2 className="text-4xl font-semibold">{name}, {sys.country}</h2>
          <img src={iconUrl} alt={weather[0].description} loading="lazy" className="mx-auto w-24 h-24" />
          <p className="text-5xl font-bold">{Math.round(main.temp)}&deg;C</p>
          <p className="capitalize text-lg text-slate-400">{weather[0].description}</p>
          <div className="grid grid-cols-2 gap-4 mt-6 text-left">
            <div className="bg-slate-700/50 p-3 rounded-lg">
              <p className="text-sm text-slate-400">{t('weatherFeelsLike')}</p>
              <p className="font-semibold">{Math.round(main.feels_like)}&deg;C</p>
            </div>
            <div className="bg-slate-700/50 p-3 rounded-lg">
              <p className="text-sm text-slate-400">{t('weatherHumidity')}</p>
              <p className="font-semibold">{main.humidity}%</p>
            </div>
            <div className="bg-slate-700/50 p-3 rounded-lg">
              <p className="text-sm text-slate-400">{t('weatherWind')}</p>
              <p className="font-semibold">{wind.speed} m/s</p>
            </div>
            <div className="bg-slate-700/50 p-3 rounded-lg">
              <p className="text-sm text-slate-400">{t('weatherPressure')}</p>
              <p className="font-semibold">{main.pressure} hPa</p>
            </div>
          </div>
        </>
      );
    }
    return <p className="text-slate-400">{t('weatherInitial')}</p>;
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="container mx-auto p-4 max-w-md">
          <div className="bg-slate-800 p-8 rounded-2xl shadow-lg w-full">
              <header className="text-center mb-6">
                  <h1 className="text-3xl font-bold text-cyan-400">{t('weatherTitle')}</h1>
              </header>
              
              <form onSubmit={fetchWeather} className="flex gap-2 mb-6">
                  <input 
                    type="text" 
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="flex-grow bg-slate-700 text-slate-200 p-3 rounded-lg border-2 border-slate-600 focus:outline-none focus:border-cyan-500 transition-colors" 
                    placeholder={t('weatherPlaceholder')}
                    required 
                  />
                  <button type="submit" className="bg-cyan-400 text-slate-900 font-bold px-5 py-3 rounded-lg hover:bg-cyan-300 transition-colors">{t('weatherSearch')}</button>
              </form>

              <div className="text-center min-h-[290px] flex flex-col justify-center">
                {renderContent()}
              </div>
          </div>
          <footer className="text-center mt-8 text-slate-500">
              <button onClick={onBack} className="hover:text-cyan-400">&larr; {t('backToPortfolio')}</button>
          </footer>
      </div>
    </div>
  );
};

export default WeatherApp;
