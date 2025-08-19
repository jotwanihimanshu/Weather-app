import { useState } from "react";
import { FaSearch } from "react-icons/fa";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const handleSearch = () => {
    if (city.trim()) {
      onSearch(city);
      setCity("");
    }
  };

  return (
    <div className="flex items-center w-full mb-4">
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 px-4 py-3 rounded-full bg-[#ebfffc] text-gray-700 outline-none"
      />
      <button
        onClick={handleSearch}
        className="ml-2 w-12 h-12 flex items-center justify-center rounded-full bg-[#ebfffc] text-gray-600 hover:bg-gray-200 transition"
      >
        <FaSearch />
      </button>
    </div>
  );
}
