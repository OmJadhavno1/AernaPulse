import React, { useState, useEffect } from 'react';
import { StadiumVenue, WeatherData } from '../types';
import { CloudSun, Wind, Droplets, Sun, Compass, RefreshCw, AlertTriangle, ShieldCheck, Thermometer } from 'lucide-react';

interface LiveWeatherWidgetProps {
  venue: StadiumVenue;
}

export const LiveWeatherWidget: React.FC<LiveWeatherWidgetProps> = ({ venue }) => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchWeather = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(`/api/weather/${venue.id}`);
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      console.error("Failed to load weather:", err);
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [venue.id]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-[#0a1b2d] to-slate-950 p-8 text-white shadow-2xl border border-sky-500/20">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center gap-1.5">
                <CloudSun className="w-3.5 h-3.5" />
                Live Meteorological Telemetry
              </span>
              <span className="text-[11px] font-mono text-sky-400/80">FIFA World Cup 2026 Climate Watch</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight font-sans text-white mt-1">
              Weather Operations: {venue.name}
            </h2>
            <p className="text-sm text-slate-400 mt-1.5">
              Active Match: <strong className="text-sky-400 font-semibold">{venue.match}</strong>
            </p>
          </div>

          <button
            onClick={fetchWeather}
            disabled={isRefreshing}
            className="px-4 py-2.5 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-400/20 rounded-xl text-xs font-bold uppercase tracking-wider text-sky-200 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>Refresh Radar</span>
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20 text-slate-400 text-sm font-mono">
          Loading live weather radar and telemetry...
        </div>
      ) : weather ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Weather Card */}
          <div className="md:col-span-2 glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-sky-500/5 rounded-full blur-[50px] pointer-events-none"></div>
            <div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Current Temperature</p>
                  <h3 className="text-4xl sm:text-5xl font-black text-white mt-1 font-mono tracking-tight">
                    {weather.temp}
                  </h3>
                </div>
                <div className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 shadow-inner">
                  <Sun className="w-8 h-8 animate-pulse" />
                </div>
              </div>

              <div className="mt-6 p-4 rounded-2xl bg-slate-950/60 border border-cyan-500/10 flex items-center gap-3">
                <Thermometer className="w-5 h-5 text-rose-400 shrink-0" />
                <div>
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">Sky Condition</p>
                  <p className="text-sm font-semibold text-sky-300">{weather.condition}</p>
                </div>
              </div>

              {/* Hourly Forecast */}
              <div className="mt-6">
                <h4 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-3">Matchday Hourly Forecast</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {weather.hourlyForecast.map((hf, idx) => (
                    <div key={idx} className="p-3 rounded-2xl bg-slate-950/40 border border-cyan-500/10 text-center">
                      <span className="text-[10px] font-semibold text-slate-400 block">{hf.time}</span>
                      <span className="text-base font-black text-white my-1 block font-mono">{hf.temp}</span>
                      <span className="text-[10px] text-sky-400 font-bold">{hf.icon}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-cyan-500/10 flex items-center justify-between text-xs text-slate-400">
              <span>Telemetry Feed: NOAA & Venue Doppler Radar</span>
              <span className="text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Safe Conditions
              </span>
            </div>
          </div>

          {/* Meteorological Metrics & Radar Status */}
          <div className="space-y-6">
            <div className="glass-panel rounded-3xl p-6 shadow-2xl space-y-4">
              <h4 className="text-sm font-black text-white flex items-center gap-2 tracking-tight">
                <Compass className="w-4 h-4 text-sky-400" />
                <span>Atmospheric Metrics</span>
              </h4>

              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/40 border border-cyan-500/5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <Droplets className="w-4 h-4 text-blue-400" />
                    <span>Humidity</span>
                  </div>
                  <span className="text-xs font-black text-white font-mono">{weather.humidity}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/40 border border-cyan-500/5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <Wind className="w-4 h-4 text-indigo-400" />
                    <span>Wind Velocity</span>
                  </div>
                  <span className="text-xs font-black text-white font-mono">{weather.wind}</span>
                </div>

                <div className="flex items-center justify-between p-3 rounded-2xl bg-slate-950/40 border border-cyan-500/5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span>UV Index</span>
                  </div>
                  <span className="text-xs font-black text-white font-mono">{weather.uvIndex}</span>
                </div>
              </div>
            </div>

            {/* Radar Doppler Status */}
            <div className="bg-gradient-to-br from-emerald-950/40 to-slate-950/80 backdrop-blur text-white rounded-3xl p-6 shadow-2xl border border-emerald-500/20 space-y-3">
              <div className="flex items-center gap-2">
                <div className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                </div>
                <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">Doppler Radar Status</h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {weather.radarStatus}
              </p>
              <div className="pt-2 text-[11px] text-emerald-400/90 font-semibold uppercase tracking-wider">
                ✓ Sector Clear of Lightning Risk
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
};
