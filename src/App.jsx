import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  // Dummy data for demonstration
  const sampleWeather = {
    city: "Chennai",
    temperature: 31,
    condition: "Sunny",
    humidity: 45,
    wind: 12,
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setWeather({ ...sampleWeather, city: city || "Chennai" });
    }, 500);
  };

  return (
    <div className="weather-dashboard">
      <h1>🌦️ Weather Application</h1>

      <form onSubmit={handleSearch} className="search-bar">
        <input
          type="text"
          placeholder="Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {weather && (
        <div className="weather-card">
          <h2>{weather.city}</h2>
          <div className="temperature">
            <span>{weather.temperature}°C</span>
          </div>
          <p className="condition">{weather.condition}</p>

          <div className="extra-info">
            <div className="info-box">
              <h3>💧 Humidity</h3>
              <p>{weather.humidity}%</p>
            </div>
            <div className="info-box">
              <h3>🌬️ Wind Speed</h3>
              <p>{weather.wind} km/h</p>
            </div>
          </div>
        </div>
      )}

      {!weather && <p className="placeholder">Enter a city to view weather details.</p>}
    </div>
  );
};

export default App;
