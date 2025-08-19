export default function WeatherDetails({ humidity, wind }) {
  return (
    <div className="flex justify-between items-center mt-8 px-6">
      <div className="flex items-center gap-2">
        <img src="/images/humidity.webp" alt="Humidity" className="w-10" />
        <div>
          <p className="text-2xl">{humidity}%</p>
          <p>Humidity</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <img src="/images/wind.webp" alt="Wind" className="w-10" />
        <div>
          <p className="text-2xl">{wind} Km/h</p>
          <p>Wind Speed</p>
        </div>
      </div>
    </div>
  );
}
