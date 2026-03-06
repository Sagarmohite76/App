import axios from 'axios';

const GEO_API_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API_URL = 'https://api.open-meteo.com/v1/forecast';

export const fetchWeather = async (city) => {
    try {
        // 1. Get coordinates for the city
        const geoResponse = await axios.get(GEO_API_URL, {
            params: {
                name: city,
                count: 1,
                language: 'en',
                format: 'json',
            },
        });

        if (!geoResponse.data.results || geoResponse.data.results.length === 0) {
            throw new Error('City not found');
        }

        const { latitude, longitude, name, country } = geoResponse.data.results[0];

        // 2. Get weather data using coordinates
        const weatherResponse = await axios.get(WEATHER_API_URL, {
            params: {
                latitude,
                longitude,
                current: ['temperature_2m', 'relative_humidity_2m', 'apparent_temperature', 'precipitation', 'weather_code', 'wind_speed_10m'],
                daily: ['weather_code', 'temperature_2m_max', 'temperature_2m_min'],
                timezone: 'auto',
            },
        });

        const current = weatherResponse.data.current;
        const daily = weatherResponse.data.daily;

        // 3. Format data
        return {
            current: {
                city: `${name}, ${country}`,
                temperature: current.temperature_2m,
                description: getWeatherDescription(current.weather_code),
                humidity: current.relative_humidity_2m,
                windSpeed: current.wind_speed_10m,
                precipitation: current.precipitation,
                weatherCode: current.weather_code,
            },
            forecast: daily.time.map((date, index) => ({
                date,
                tempMax: daily.temperature_2m_max[index],
                tempMin: daily.temperature_2m_min[index],
                weatherCode: daily.weather_code[index],
            })),
        };
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw error;
    }
};

const getWeatherDescription = (code) => {
    const codes = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Fog',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        71: 'Slight snow fall',
        73: 'Moderate snow fall',
        75: 'Heavy snow fall',
        95: 'Thunderstorm',
    };
    return codes[code] || 'Unknown';
};
