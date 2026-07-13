import React from "react";
import { StadiumVenue } from "../types";
import { Compass, Clock, Utensils, Bus, Sparkles, Leaf, ShieldAlert } from "lucide-react";
import { motion } from "motion/react";

interface FanConciergeProps {
  venue: StadiumVenue;
}

export const FanConcierge: React.FC<FanConciergeProps> = ({ venue }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-fadeIn">
      {/* Hero Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#0a0f29] to-slate-950 rounded-3xl p-6 sm:p-8 border border-cyan-500/15 shadow-[0_4px_30px_rgba(0,0,0,0.4)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-48 h-48 bg-blue-500/5 rounded-full blur-[60px] pointer-events-none"></div>
        
        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            FIFA World Cup 2026 Fan Hub
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans tracking-tight">
            {venue.match}
          </h2>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xl">
            {venue.name} • Capacity: {venue.capacity.toLocaleString()} • Weather: {venue.weather}
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-3 bg-emerald-500/10 backdrop-blur px-4 py-3 rounded-2xl border border-emerald-500/20 shadow-sm">
          <Leaf className="w-5 h-5 text-emerald-400 animate-pulse" />
          <div>
            <div className="text-xs text-slate-400 font-medium">Sustainability Status</div>
            <div className="text-sm font-black text-emerald-300">{venue.sustainabilityScore}</div>
          </div>
        </div>
      </div>

      {/* Live Gate & Queue Telemetry Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h3 className="text-lg font-black text-white flex items-center gap-2">
            <Compass className="w-5 h-5 text-cyan-400" />
            Live Gate & Concession Wait Times
          </h3>
          <span className="text-[11px] bg-emerald-500/10 text-emerald-300 px-3 py-1 rounded-full font-bold uppercase tracking-wider border border-emerald-500/20">
            Real-time Telemetry Active
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {venue.zones.map((zone, idx) => (
            <motion.div 
              key={zone.id} 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start mb-3">
                  <h4 className="font-bold text-slate-100 text-base tracking-tight group-hover:text-cyan-300 transition-colors">{zone.name}</h4>
                  <span
                    className={`text-[10px] px-2.5 py-1 rounded-full font-bold uppercase tracking-wider border ${
                      zone.status === "Congested" || zone.status === "Peak Queue"
                        ? "bg-rose-500/15 border-rose-500/25 text-rose-300"
                        : zone.status === "Busy"
                        ? "bg-amber-500/15 border-amber-500/25 text-amber-300"
                        : "bg-emerald-500/15 border-emerald-500/25 text-emerald-300"
                    }`}
                  >
                    {zone.status}
                  </span>
                </div>
                <p className="text-xs text-slate-400 mb-4">Estimated queue wait time & density tracking</p>
              </div>

              <div className="space-y-3 pt-4 border-t border-cyan-500/10">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                    <Clock className="w-4 h-4 text-cyan-400" /> Wait Time
                  </span>
                  <span className="font-bold text-white font-mono bg-slate-950/50 px-2 py-0.5 rounded-md border border-cyan-500/10">{zone.waitTimeMinutes} mins</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-300 flex items-center gap-1.5 font-medium">
                    <Utensils className="w-4 h-4 text-amber-400" /> Density Level
                  </span>
                  <span className="font-bold text-slate-200">{zone.density}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Transit & Green Commute Section */}
      <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none"></div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600/20 to-cyan-500/20 border border-cyan-500/20 flex items-center justify-center">
            <Bus className="w-6 h-6 text-cyan-400" />
          </div>
          <div>
            <h3 className="text-lg font-black text-white tracking-tight">Matchday Green Transit Guide</h3>
            <p className="text-xs text-slate-400">Plan your low-emission journey to {venue.name}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="bg-slate-950/40 p-5 rounded-2xl border border-cyan-500/5 hover:border-cyan-500/15 transition-all">
            <h4 className="font-bold text-white text-sm mb-1">Express Rail Shuttle</h4>
            <p className="text-xs text-slate-400 mb-4">Direct express trains running every 4 minutes from Central Terminal.</p>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 uppercase tracking-wider">
              Wait Time: 4 mins
            </span>
          </div>
          <div className="bg-slate-950/40 p-5 rounded-2xl border border-cyan-500/5 hover:border-cyan-500/15 transition-all">
            <h4 className="font-bold text-white text-sm mb-1">Electric Bus Network</h4>
            <p className="text-xs text-slate-400 mb-4">Zero-emission electric buses operating dedicated stadium lanes.</p>
            <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 uppercase tracking-wider">
              Wait Time: 6 mins
            </span>
          </div>
          <div className="bg-slate-950/40 p-5 rounded-2xl border border-cyan-500/5 hover:border-cyan-500/15 transition-all">
            <h4 className="font-bold text-white text-sm mb-1">Bicycle & Scooter Valet</h4>
            <p className="text-xs text-slate-400 mb-4">Secure, attended parking stands available at North Plaza.</p>
            <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20 uppercase tracking-wider">
              Available (Free)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
