import WeatherDetails from "./WeatherDetails";

export default function WeatherCard({ data }) {
  const weatherIcons = {
    Clouds: "/images/cloud.png",
    Clear: "/images/clear.webp",
    Rain: "/images/rain.png",
    Mist: "/images/mist.png",
    Drizzle: "/images/drizzle.png",
  };

  return (
    <div className="text-center">
      <img
        src={weatherIcons[data.weather[0].main] || "/images/clear.webp"}
        alt="Weather Icon"
        className="w-40 mx-auto mt-4"
      />
      <h1 className="text-6xl font-semibold">{Math.round(data.main.temp)}°C</h1>
      <h2 className="text-3xl font-medium mt-2">{data.name}</h2>
      <p className="mt-2">
        {Math.round(data.main.temp_min)}°C / {Math.round(data.main.feels_like)}°C
      </p>
      <WeatherDetails humidity={data.main.humidity} wind={data.wind.speed} />
    </div>
  );
}
