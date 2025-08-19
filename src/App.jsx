import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";

const API_KEY = "3fc9c2676327db12e3fd9283010f60e1";
const API_URL = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

export default function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const checkWeather = async (city) => {
    try {
      const response = await fetch(`${API_URL}${city}&appid=${API_KEY}`);
      if (response.status === 404) {
        setError("Invalid city name");
        setWeather(null);
        return;
      }

      const data = await response.json();
      setWeather(data);
      setError("");
    } catch (err) {
      setError("Something went wrong!");
      setWeather(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#222] flex items-center justify-center">
      <div className="max-w-md w-11/12 bg-gradient-to-br from-teal-300 to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
        <SearchBar onSearch={checkWeather} />
        {error && <p className="text-red-400 mt-2">{error}</p>}
        {weather && <WeatherCard data={weather} />}
      </div>
    </div>
  );
}
