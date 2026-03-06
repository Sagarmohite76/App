import React from 'react';

const Forecast = ({ forecast }) => {
    if (!forecast || forecast.length === 0) return null;

    return (
        <div className="w-full max-w-4xl mx-auto mt-12 overflow-x-auto pb-4">
            <div className="flex gap-4 min-w-max px-4">
                {forecast.slice(1, 8).map((day, index) => (
                    <div
                        key={index}
                        className="flex flex-col items-center p-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white hover:bg-white/20 transition-all min-w-[140px]"
                    >
                        <p className="text-sm text-white/70 font-medium mb-4">
                            {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' })}
                        </p>
                        <div className="text-3xl mb-4">
                            {getWeatherIcon(day.weatherCode)}
                        </div>
                        <div className="flex flex-col items-center">
                            <span className="text-xl font-bold">{Math.round(day.tempMax)}°</span>
                            <span className="text-sm text-white/50">{Math.round(day.tempMin)}°</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const getWeatherIcon = (code) => {
    if (code === 0) return '☀️'; // Clear
    if (code <= 3) return '🌤️'; // Partly cloudy
    if (code <= 48) return '🌫️'; // Fog
    if (code <= 57) return '🌦️'; // Drizzle
    if (code <= 67) return '🌧️'; // Rain
    if (code <= 77) return '❄️'; // Snow
    if (code <= 82) return '🌧️'; // Rain showers
    if (code <= 86) return '❄️'; // Snow showers
    if (code <= 99) return '⚡'; // Thunderstorm
    return '🌡️';
};

export default Forecast;
