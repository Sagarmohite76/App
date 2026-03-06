import React from 'react';
import { Thermometer, Wind, Droplets, CloudRain } from 'lucide-react';

const CurrentWeather = ({ data }) => {
    if (!data) return null;

    const { city, temperature, description, humidity, windSpeed, precipitation } = data;

    return (
        <div className="w-full max-w-2xl mx-auto p-8 rounded-3xl bg-white/10 backdrop-blur-lg border border-white/20 shadow-2xl text-white">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="text-center md:text-left">
                    <h2 className="text-4xl font-bold mb-2">{city}</h2>
                    <p className="text-xl text-white/70 capitalize">{description}</p>
                    <div className="text-7xl font-bold mt-4">{Math.round(temperature)}°C</div>
                </div>

                <div className="grid grid-cols-2 gap-6 w-full md:w-auto">
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                        <Droplets className="text-blue-400" size={24} />
                        <div>
                            <p className="text-xs text-white/50 uppercase font-bold tracking-wider">Humidity</p>
                            <p className="text-lg font-semibold">{humidity}%</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                        <Wind className="text-blue-400" size={24} />
                        <div>
                            <p className="text-xs text-white/50 uppercase font-bold tracking-wider">Wind</p>
                            <p className="text-lg font-semibold">{windSpeed} km/h</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                        <CloudRain className="text-blue-400" size={24} />
                        <div>
                            <p className="text-xs text-white/50 uppercase font-bold tracking-wider">Rain</p>
                            <p className="text-lg font-semibold">{precipitation} mm</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                        <Thermometer className="text-blue-400" size={24} />
                        <div>
                            <p className="text-xs text-white/50 uppercase font-bold tracking-wider">Real Feel</p>
                            <p className="text-lg font-semibold">{Math.round(temperature - 2)}°C</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CurrentWeather;
