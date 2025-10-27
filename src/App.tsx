import { useState, useEffect } from "react";
import { getCurrentByCity } from "./services/weather";

const popularCities = [
  "Ankara", "İstanbul", "İzmir", "Antalya", "Bursa",
  "Adana", "Gaziantep", "Konya", "Kayseri", "Eskişehir",
  "London", "Paris", "New York", "Tokyo", "Berlin"
];

export default function App() {
  const [city, setCity] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [weather, setWeather] = useState<any>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });
  const [recentSearches, setRecentSearches] = useState<string[]>(() => {
    const saved = localStorage.getItem('recentSearches');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('recentSearches', JSON.stringify(recentSearches));
  }, [recentSearches]);

  async function handleSearch(searchCity?: string) {
    const cityToSearch = searchCity || city;
    if (!cityToSearch.trim()) return;
    try {
      setLoading(true);
      setError("");
      const data = await getCurrentByCity(cityToSearch);
      setWeather(data);
      setSuggestions([]);
      
      // Son aramaları güncelle
      const cityName = data.name || cityToSearch;
      setRecentSearches(prev => {
        const filtered = prev.filter(item => item !== cityName);
        return [cityName, ...filtered].slice(0, 5);
      });
    } catch (e: any) {
      setWeather(null);
      setError(e?.message || "Bir hata oluştu");
    } finally {
      setLoading(false);
    }
  }

  function handleRecentSearch(cityName: string) {
    setCity(cityName);
    handleSearch(cityName);
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setCity(value);
    if (value.trim().length > 1) {
      const filtered = popularCities.filter(c => 
        c.toLowerCase().includes(value.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }

  function selectCity(cityName: string) {
    setCity(cityName);
    setSuggestions([]);
  }

  function formatDate(dt: number | undefined) {
    if (!dt) return "";
    try {
      const date = new Date(dt * 1000);
      return date.toLocaleDateString('tr-TR', { 
        weekday: 'long', 
        day: 'numeric', 
        month: 'long',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return "";
    }
  }

  function getWeatherGradient(weatherIcon?: string) {
    const icon = weatherIcon?.substring(0, 2);
    if (icon === '01') return 'from-yellow-300 via-orange-300 to-pink-300';
    if (icon === '02') return 'from-blue-300 via-sky-300 to-cyan-300';
    if (icon === '03' || icon === '04') return 'from-gray-300 via-blue-200 to-gray-300';
    if (icon === '09' || icon === '10') return 'from-blue-400 via-cyan-500 to-indigo-500';
    if (icon === '11') return 'from-purple-400 via-indigo-500 to-purple-600';
    if (icon === '13') return 'from-sky-200 via-blue-100 to-cyan-100';
    if (icon === '50') return 'from-gray-200 via-gray-300 to-gray-400';
    return 'from-blue-400 via-purple-400 to-pink-400';
  }

  function formatTime(dt: number | undefined) {
    if (!dt) return "";
    try {
      const date = new Date(dt * 1000);
      return date.toLocaleTimeString('tr-TR', { 
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return "";
    }
  }

  return (
    <div className={`min-h-screen flex flex-col items-center justify-start p-3 sm:p-6 transition-colors duration-300 relative ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900' 
        : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
    }`}>
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`fixed top-4 right-4 p-3 rounded-full transition-all shadow-lg hover:shadow-xl z-50 ${
          darkMode 
            ? 'bg-yellow-400 hover:bg-yellow-500 text-gray-900' 
            : 'bg-gray-800 hover:bg-gray-700 text-yellow-400'
        }`}
        aria-label="Toggle dark mode"
        title={darkMode ? 'Light mode\'a geç' : 'Dark mode\'a geç'}
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      <h1 className={`text-2xl sm:text-3xl md:text-4xl font-light mb-4 sm:mb-8 px-2 mt-8 transition-colors ${
        darkMode ? 'text-white' : 'text-gray-800'
      }`}>
        Hava Durumu Uygulaması 🌤️
      </h1>

      {recentSearches.length > 0 && (
        <div className="w-full max-w-md mb-4 px-2">
          <p className={`text-sm font-medium mb-2 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            📍 Son Aramalar
          </p>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((recentCity, index) => (
              <button
                key={index}
                onClick={() => handleRecentSearch(recentCity)}
                className={`px-3 py-1 rounded-full text-sm transition-all ${
                  darkMode
                    ? 'bg-gray-800 text-white hover:bg-gray-700'
                    : 'bg-white text-gray-700 hover:bg-blue-50'
                } shadow-md hover:shadow-lg`}
              >
                {recentCity}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-2 mb-6 relative w-full max-w-md px-2">
        <div className="flex-1 relative">
          <input
            value={city}
            onChange={handleInputChange}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Şehir adı girin"
            className={`w-full border-2 rounded-lg px-3 sm:px-4 py-2 sm:py-3 outline-none transition-all shadow-sm ${
              darkMode
                ? 'bg-gray-800 text-white border-gray-700 focus:border-yellow-400'
                : 'bg-white text-gray-900 border-gray-200 focus:border-blue-400'
            }`}
          />
          {suggestions.length > 0 && (
            <div className={`absolute top-full left-0 right-0 mt-1 rounded-lg shadow-lg border z-10 ${
              darkMode
                ? 'bg-gray-800 border-gray-700'
                : 'bg-white border-gray-200'
            }`}>
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => selectCity(suggestion)}
                  className={`w-full text-left px-3 sm:px-4 py-2 transition-colors text-sm sm:text-base ${
                    darkMode
                      ? 'text-white hover:bg-gray-700'
                      : 'text-gray-900 hover:bg-blue-50'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={() => handleSearch()}
          className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-medium transition-all shadow-lg hover:shadow-xl w-full sm:w-auto"
        >
          Ara
        </button>
      </div>

      {error && <p className={`mb-4 font-medium px-4 animate-fade-in ${
        darkMode ? 'text-red-400' : 'text-red-500'
      }`}>{error}</p>}
      
      {loading && (
        <div className="flex items-center justify-center mb-6">
          <div className={`w-10 h-10 border-4 border-t-transparent rounded-full animate-spin ${
            darkMode ? 'border-yellow-400' : 'border-blue-500'
          }`}></div>
        </div>
      )}

      {weather && !loading && (
        <div className={`bg-gradient-to-br ${getWeatherGradient(weather?.weather?.[0]?.icon)} p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl shadow-2xl text-center max-w-md w-full backdrop-blur-sm mx-2 animate-fade-in-up`}>
          <h2 className="text-lg sm:text-xl md:text-2xl font-light text-white mb-2 sm:mb-4">
            {weather?.name ?? "—"}            {weather?.sys?.country ? `, ${weather.sys.country}` : ""}
          </h2>

          {weather?.dt && (
            <p className="text-white/90 text-xs sm:text-sm mb-2 sm:mb-3 font-light">
              {formatDate(weather.dt)}
            </p>
          )}

          <div className="flex items-center justify-center mb-3 sm:mb-4 h-16 sm:h-20 md:h-24">
            {weather?.weather?.[0]?.icon ? (
              <img
                alt="icon"
                src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 drop-shadow-lg"
              />
            ) : <span>—</span>}
          </div>

          {weather?.weather?.[0]?.description && (
            <p className="text-white capitalize mb-3 sm:mb-4 font-light text-base sm:text-lg">
              {weather.weather[0].description}
            </p>
          )}

          <p className="text-5xl sm:text-6xl font-thin text-white mb-3 sm:mb-4">
            {typeof weather?.main?.temp === "number"
              ? `${Math.round(weather.main.temp)}°C`
              : "—"}
          </p>

          <div className="bg-white/20 backdrop-blur-sm rounded-lg sm:rounded-xl p-3 sm:p-4 mt-3 sm:mt-4">
            <p className="text-white/90 text-xs sm:text-sm mb-1 sm:mb-2 font-light">
              🌡️ Hissedilen: {typeof weather?.main?.feels_like === "number" ? `${Math.round(weather.main.feels_like)}°C` : "—"}
            </p>
            <p className="text-white/90 text-xs sm:text-sm font-light mb-1 sm:mb-2">
              💧 Nem: {typeof weather?.main?.humidity === "number" ? `${weather.main.humidity}%` : "—"}
              <span className="hidden sm:inline"> | </span>
              <span className="sm:hidden"><br />💨 Rüzgar: </span>
              <span className="hidden sm:inline">💨 Rüzgar: </span>
              {typeof weather?.wind?.speed === "number" ? `${weather.wind.speed} m/s` : "—"}
            </p>
            
            {(weather.sys?.sunrise || weather.sys?.sunset || weather.main?.pressure) && (
              <div className="pt-2 border-t border-white/20 mt-2">
                {weather.sys?.sunrise && weather.sys?.sunset && (
                  <p className="text-white/80 text-xs sm:text-sm font-light mb-1">
                    🌅 Doğuş: {formatTime(weather.sys.sunrise)} | 🌇 Batış: {formatTime(weather.sys.sunset)}
                  </p>
                )}
                {weather.main?.pressure && (
                  <p className="text-white/80 text-xs sm:text-sm font-light">
                    📊 Basınç: {Math.round(weather.main.pressure)} hPa
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
