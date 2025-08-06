import { useEffect, useState } from "react";
import SearchBar from "./components/SearchBar.jsx";
import WeatherCard from "./components/WeatherCard.jsx";
import { fetchWeatherByCity } from "./lib/weatherApi.js";
import "./index.css";

const LAST_CITY_KEY = "weathernow:lastCity";

export default function App() {
  const [city, setCity] = useState(
    () => localStorage.getItem(LAST_CITY_KEY) || ""
  );
  const [data, setData] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");

  async function getWeather(targetCity) {
    setStatus("loading");
    setError("");
    setData(null);

    try {
      const json = await fetchWeatherByCity(targetCity);
      setData(json);
      setCity(targetCity);
      localStorage.setItem(LAST_CITY_KEY, targetCity);
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err.message || "Failed to fetch weather");
    }
  }

  useEffect(() => {
    if (city) getWeather(city);
  }, []);

  return (
    <main className="container">
      <h1>WeatherNow</h1>
      <SearchBar onSearch={getWeather} defaultValue={city} />

      {status === "loading" && <p className="hint">Loading…</p>}
      {status === "error" && (
        <p className="error">Couldn’t load weather: {error}</p>
      )}
      {status === "success" && <WeatherCard data={data} />}

      <footer className="footer">
        <span className="muted">
          Data by OpenWeather • Stored last search in your browser
        </span>
      </footer>
    </main>
  );
}
