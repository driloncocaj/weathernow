export default function WeatherCard({ data }) {
  if (!data) return null;

  const {
    name,
    sys: { country } = {},
    main: { temp, humidity } = {},
    weather = [],
    wind: { speed } = {},
  } = data;

  const desc = weather[0]?.description || "";
  const icon = weather[0]?.icon
    ? `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`
    : null;

  return (
    <div className="card">
      <div className="card__header">
        <h2>
          {name}
          {country ? `, ${country}` : ""}
        </h2>
        {icon && <img src={icon} alt={desc} />}
      </div>
      <div className="card__body">
        <div className="metric">
          <span className="metric__label">Temperature</span>
          <span className="metric__value">{Math.round(temp)}°C</span>
        </div>
        <div className="metric">
          <span className="metric__label">Condition</span>
          <span className="metric__value">{desc}</span>
        </div>
        <div className="metric">
          <span className="metric__label">Humidity</span>
          <span className="metric__value">{humidity}%</span>
        </div>
        <div className="metric">
          <span className="metric__label">Wind</span>
          <span className="metric__value">{Math.round(speed)} m/s</span>
        </div>
      </div>
    </div>
  );
}
