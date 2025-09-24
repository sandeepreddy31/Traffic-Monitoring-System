import { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = "fcc8de7015bbb202209bbf0261babf4c"; // Replace with your OpenWeather API key

export default function WeatherTraffic() {
  interface WeatherData {
    name: string;
    main: { temp: number };
    weather: { main: string }[];
  }

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [trafficAdvice, setTrafficAdvice] = useState("");
  const [geoError, setGeoError] = useState("");

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            const response = await axios.get(
              `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`
            );
            setWeather(response.data);
            analyzeTraffic(response.data.weather[0].main);
          } catch (error) {
            console.error("Error fetching weather:", error);
          }
        },
        (error) => {
          setGeoError("⚠️ Unable to get location. Check GPS settings.");
          console.error("Geolocation error:", error);
        }
      );
    } else {
      setGeoError("⚠️ Geolocation not supported on this browser.");
    }
  }, []);

  // Function to analyze traffic based on weather conditions
  const analyzeTraffic = (condition: string) => {
    if (condition.includes("Rain") || condition.includes("Thunderstorm")) {
      setTrafficAdvice("🚗💨 Expect heavy traffic due to rain. Drive safely!");
    } else if (condition.includes("Snow")) {
      setTrafficAdvice("❄️ Snowy conditions detected. Roads may be slippery!");
    } else if (condition.includes("Clear")) {
      setTrafficAdvice("🌞 Clear weather! Expect normal traffic.");
    } else {
      setTrafficAdvice("🌥️ Moderate traffic expected due to cloudy conditions.");
    }
  };

  return (
    <div className="p-4 bg-gray-100 rounded shadow-md">
      <h2 className="text-lg font-bold">🌦️ Weather-Based Traffic Analysis</h2>
      {geoError ? (
        <p className="text-red-500">{geoError}</p>
      ) : weather ? (
        <>
          <p>📍 Location: {weather.name}</p>
          <p>🌡️ Temperature: {weather.main.temp}°C</p>
          <p>☁️ Condition: {weather.weather[0].main}</p>
          <p className="text-red-600 font-semibold mt-2">{trafficAdvice}</p>
        </>
      ) : (
        <p>Loading weather data...</p>
      )}

      {/* Static WebRTC Network Analysis */}
      <div className="mt-4">
        <h2 className="font-bold">📡 WebRTC Traffic Estimate</h2>
        <p className="text-blue-500">⏳ Estimated network latency: 24.52 ms</p>
      </div>
    </div>
  );
}
