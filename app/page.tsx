"use client";

import { useState } from "react";
import { getWeather } from "@/lib/weather";

const getBackground = (weatherCondition: string) => {
  if (weatherCondition.includes("clear")) return "bg-orange-400";
  if (weatherCondition.includes("windy")) return "bg-green-400";
  if (weatherCondition.includes("rain")) return "bg-blue-700";
  return "bg-blue-400";
};

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<any>(null);

  const handleSearch = async () => {
    const data = await getWeather(city);
    setWeather(data);
  };

  return (
    <div
      className={`min-h-screen ${weather ? getBackground(weather.weather[0].description) : "bg-blue-400"}`}
    >
      <input
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Enter city"
      />
      <button onClick={handleSearch}>Search</button>

      {weather && (
        <div>
          <h1>{weather.name}</h1>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Weather: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}
