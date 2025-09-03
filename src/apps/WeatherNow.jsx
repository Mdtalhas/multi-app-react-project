import React, { useState } from 'react';

export default function WeatherNow() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function fetchCoordinates(cityName) {
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
      cityName
    )}&count=1&language=en&format=json`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch coordinates');
    const data = await res.json();
    if (!data.results || data.results.length === 0) {
      throw new Error('City not found');
    }
    return data.results[0];
  }

  async function fetchWeather(lat, lon) {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('Failed to fetch weather');
    const data = await res.json();
    if (!data.current_weather) throw new Error('No current weather data');
    return data.current_weather;
  }

  const weatherCodeMap = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Light drizzle',
    53: 'Moderate drizzle',
    55: 'Dense drizzle',
    56: 'Light freezing drizzle',
    57: 'Dense freezing drizzle',
    61: 'Slight rain',
    63: 'Moderate rain',
    65: 'Heavy rain',
    66: 'Light freezing rain',
    67: 'Heavy freezing rain',
    71: 'Slight snow fall',
    73: 'Moderate snow fall',
    75: 'Heavy snow fall',
    77: 'Snow grains',
    80: 'Slight rain showers',
    81: 'Moderate rain showers',
    82: 'Violent rain showers',
    85: 'Slight snow showers',
    86: 'Heavy snow showers',
    95: 'Thunderstorm',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail',
  };

  const handleSearch = async () => {
    const trimmed = city.trim();
    if (!trimmed) {
      setError('Please enter a city name.');
      setWeather(null);
      return;
    }
    setLoading(true);
    setError(null);
    setWeather(null);
    try {
      const location = await fetchCoordinates(trimmed);
      const currentWeather = await fetchWeather(location.latitude, location.longitude);
      setWeather({
        city: location.name,
        country: location.country,
        temperature: currentWeather.temperature,
        windspeed: currentWeather.windspeed,
        winddirection: currentWeather.winddirection,
        weathercode: currentWeather.weathercode,
        time: currentWeather.time,
      });
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ maxWidth: 480, margin: 'auto', padding: '0 1rem', textAlign: 'center' }}>
      <h1>Weather Now</h1>
      <p>Check current weather conditions quickly for any city.</p>

      <div
        style={{
          marginBottom: 16,
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: '0.5rem',
        }}
      >
        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          aria-label="City name input"
          style={{
            flexGrow: 1,
            minWidth: 200,
            maxWidth: 300,
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            borderRadius: 4,
            border: '1px solid #ccc',
          }}
        />
        <button
          onClick={handleSearch}
          style={{
            padding: '0.5rem 1rem',
            fontSize: '1rem',
            borderRadius: 4,
            border: 'none',
            backgroundColor: '#4f46e5',
            color: 'white',
            cursor: 'pointer',
            minWidth: 100,
          }}
          aria-label="Search weather"
        >
          Search
        </button>
      </div>

      {loading && <p>Loading weather data...</p>}

      {error && <p style={{ color: 'red' }}>{error}</p>}

      {weather && (
        <div
          style={{
            marginTop: 16,
            padding: 16,
            border: '1px solid #ddd',
            borderRadius: 8,
            backgroundColor: '#f9f9f9',
            maxWidth: 400,
            marginLeft: 'auto',
            marginRight: 'auto',
            textAlign: 'left',
          }}
        >
          <h2>
            {weather.city}, {weather.country}
          </h2>
          <p style={{ fontSize: '2rem', margin: '0.5rem 0' }}>
            {weather.temperature}°C
          </p>
          <p style={{ margin: '0.25rem 0' }}>
            {weatherCodeMap[weather.weathercode] || 'Unknown weather'}
          </p>
          <p style={{ margin: '0.25rem 0' }}>
            Wind: {weather.windspeed} km/h, direction {weather.winddirection}°
          </p>
          <p style={{ fontSize: '0.8rem', color: '#555', marginTop: 8 }}>
            Last updated: {new Date(weather.time).toLocaleString()}
          </p>
        </div>
      )}
    </div>
  );
}
