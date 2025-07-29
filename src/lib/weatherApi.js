const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

export async function fetchWeatherByCity(city) {
  const key = import.meta.env.VITE_OPENWEATHER_API_KEY;
  if (!key) throw new Error("Missin OpenWeather API KEY");

  const url = `${BASE_URL}?q=${encodeURIComponent(
    city
  )}&units=metric&appid=${key}`;
  const res = await fetch(url);

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const message = err?.message || `HTTP ${res.status}`;
    throw new Error(message);
  }

  return res.json();
}
