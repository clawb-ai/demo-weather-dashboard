import { useMemo, useState } from "react";

const cityData = {
  "New York": {
    temp: 42,
    humidity: 58,
    wind: 12,
    uv: 3,
    condition: "Partly Cloudy",
    icon: "⛅",
    forecast: [
      { day: "Mon", temp: 41, icon: "🌤️" },
      { day: "Tue", temp: 45, icon: "☀️" },
      { day: "Wed", temp: 39, icon: "🌧️" },
      { day: "Thu", temp: 44, icon: "🌤️" },
      { day: "Fri", temp: 46, icon: "☀️" },
    ],
  },
  "Miami": {
    temp: 78,
    humidity: 68,
    wind: 9,
    uv: 7,
    condition: "Sunny",
    icon: "☀️",
    forecast: [
      { day: "Mon", temp: 80, icon: "☀️" },
      { day: "Tue", temp: 79, icon: "☀️" },
      { day: "Wed", temp: 77, icon: "🌤️" },
      { day: "Thu", temp: 81, icon: "☀️" },
      { day: "Fri", temp: 82, icon: "🌴" },
    ],
  },
  "Seattle": {
    temp: 52,
    humidity: 72,
    wind: 14,
    uv: 2,
    condition: "Rainy",
    icon: "🌧️",
    forecast: [
      { day: "Mon", temp: 51, icon: "🌧️" },
      { day: "Tue", temp: 50, icon: "🌧️" },
      { day: "Wed", temp: 53, icon: "🌦️" },
      { day: "Thu", temp: 55, icon: "🌧️" },
      { day: "Fri", temp: 54, icon: "🌥️" },
    ],
  },
};

const cityList = Object.keys(cityData);

export default function App() {
  const [query, setQuery] = useState("New York");
  const [selected, setSelected] = useState("New York");

  const weather = useMemo(() => cityData[selected], [selected]);

  const handleSearch = (value) => {
    setQuery(value);
    if (cityData[value]) {
      setSelected(value);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950 text-slate-100">
      <div className="mx-auto w-full max-w-5xl px-6 py-10">
        <header className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-sky-400">Weather Dashboard</p>
            <h1 className="text-3xl font-semibold text-slate-100 md:text-4xl">
              Live Forecast Overview
            </h1>
            <p className="mt-2 text-sm text-slate-400">Built by Clawb Agency</p>
          </div>
          <div className="w-full max-w-sm">
            <label className="text-xs uppercase tracking-widest text-slate-400">Search Location</label>
            <div className="mt-2 flex items-center gap-2 rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
              <span className="text-xl">📍</span>
              <input
                value={query}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
                placeholder="Type a city..."
              />
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {cityList.map((city) => (
                <button
                  key={city}
                  onClick={() => handleSearch(city)}
                  className={`rounded-full border px-4 py-1 text-xs transition ${
                    selected === city
                      ? "border-sky-400 bg-sky-400/10 text-sky-200"
                      : "border-slate-800 text-slate-400 hover:border-sky-500/60 hover:text-slate-200"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </header>

        <section className="mt-10 grid gap-6 lg:grid-cols-[2fr_3fr]">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6 shadow-glow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Current in</p>
                <h2 className="text-2xl font-semibold text-slate-100">{selected}</h2>
              </div>
              <div className="text-5xl">{weather.icon}</div>
            </div>
            <div className="mt-6 flex items-end gap-4">
              <span className="text-5xl font-semibold text-sky-300">{weather.temp}°</span>
              <div>
                <p className="text-sm text-slate-400">{weather.condition}</p>
                <p className="text-xs text-slate-500">Feels like {weather.temp - 2}°</p>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-xs uppercase text-slate-500">Humidity</p>
                <p className="mt-2 text-lg text-slate-100">{weather.humidity}%</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-xs uppercase text-slate-500">Wind</p>
                <p className="mt-2 text-lg text-slate-100">{weather.wind} mph</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
                <p className="text-xs uppercase text-slate-500">UV Index</p>
                <p className="mt-2 text-lg text-slate-100">{weather.uv}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/60 p-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-100">5-Day Forecast</h3>
              <span className="text-xs uppercase tracking-widest text-sky-400">Next 120 hrs</span>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {weather.forecast.map((day) => (
                <div
                  key={day.day}
                  className="flex flex-col items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/40 px-4 py-5 text-center"
                >
                  <span className="text-xs uppercase text-slate-500">{day.day}</span>
                  <span className="text-2xl">{day.icon}</span>
                  <span className="text-lg font-semibold text-sky-200">{day.temp}°</span>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <p className="text-xs uppercase text-slate-500">Advisory</p>
              <p className="mt-2 text-sm text-slate-300">
                Clear conditions expected. Stay hydrated and plan outdoor activities for the brightest hours.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
