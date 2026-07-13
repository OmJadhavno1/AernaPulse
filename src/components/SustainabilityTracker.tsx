import React from "react";
import { StadiumVenue } from "../types";
import { Leaf, Sun, Zap, Droplet, Recycle, Wind, Award, ArrowUpRight, PieChart as PieChartIcon } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { motion } from "motion/react";

interface SustainabilityTrackerProps {
  venue: StadiumVenue;
}

const energyData = [
  { name: "Solar Rooftop Array", value: 45, color: "#10b981" },
  { name: "Battery Storage", value: 25, color: "#06b6d4" },
  { name: "Renewable Grid Hydro", value: 20, color: "#3b82f6" },
  { name: "Wind Turbine Offset", value: 10, color: "#8b5cf6" },
];

export const SustainabilityTracker: React.FC<SustainabilityTrackerProps> = ({ venue }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-fadeIn">
      {/* Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#041d13] to-slate-950 rounded-3xl p-6 sm:p-8 border border-emerald-500/20 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-48 h-48 bg-cyan-500/5 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
            FIFA 2026 Green Goal Initiative
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans tracking-tight">
            Sustainability & Net-Zero Tracker
          </h2>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xl">
            Tracking renewable energy generation, carbon footprint reduction, zero-waste diversion, and water conservation in real time.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-3 bg-emerald-500/10 backdrop-blur px-5 py-3 rounded-2xl border border-emerald-500/20 shadow-sm">
          <Leaf className="w-6 h-6 text-emerald-400 animate-pulse" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Sustainability Rating</div>
            <div className="text-sm font-black text-emerald-300">{venue.sustainabilityScore}</div>
          </div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0 }}
          className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between group"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/10 to-yellow-500/5 border border-amber-500/20 flex items-center justify-center">
            <Sun className="w-6 h-6 text-amber-400" />
          </div>
          <div className="mt-4">
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Solar Power Gen</div>
            <div className="text-2xl font-black text-white font-mono mt-1 group-hover:text-amber-300 transition-colors">{venue.solarOutputMW}</div>
            <p className="text-xs text-slate-400 mt-2">Roof photovoltaic array operating at 94% peak efficiency</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.05 }}
          className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between group"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 flex items-center justify-center">
            <Recycle className="w-6 h-6 text-emerald-400" />
          </div>
          <div className="mt-4">
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Zero-Waste Diversion</div>
            <div className="text-2xl font-black text-white font-mono mt-1 group-hover:text-emerald-300 transition-colors">98.4%</div>
            <p className="text-xs text-slate-400 mt-2">Compostable packaging & automated sorting bins</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between group"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500/10 to-blue-500/5 border border-sky-500/20 flex items-center justify-center">
            <Droplet className="w-6 h-6 text-sky-400" />
          </div>
          <div className="mt-4">
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Rainwater Harvested</div>
            <div className="text-2xl font-black text-white font-mono mt-1 group-hover:text-sky-300 transition-colors">14,250 Gal</div>
            <p className="text-xs text-slate-400 mt-2">Used for pitch irrigation & facility restrooms</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.15 }}
          className="glass-panel glass-panel-hover p-6 rounded-3xl flex flex-col justify-between group"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500/10 to-indigo-500/5 border border-purple-500/20 flex items-center justify-center">
            <Wind className="w-6 h-6 text-purple-400" />
          </div>
          <div className="mt-4">
            <div className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Carbon Offset Saved</div>
            <div className="text-2xl font-black text-white font-mono mt-1 group-hover:text-purple-300 transition-colors">42.8 Tons</div>
            <p className="text-xs text-slate-400 mt-2">Through electric stadium shuttle fleets & rail priority</p>
          </div>
        </motion.div>
      </div>

      {/* Renewable Energy Allocation Pie Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-[40px] pointer-events-none"></div>
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <PieChartIcon className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-bold text-white tracking-tight">Renewable Energy Source Breakdown</h3>
            </div>
            <p className="text-xs text-slate-400">
              Real-time distribution of power powering floodlights, concourse HVAC, and pitch turf maintenance.
            </p>
          </div>

          <div className="h-72 w-full overflow-hidden">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <Pie
                  data={energyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                  label={({ name, value, cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                    const RADIAN = Math.PI / 180;
                    const radius = outerRadius + 22;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);
                    return (
                      <text
                        x={x}
                        y={y}
                        fill="#94b3c8"
                        textAnchor={x > cx ? 'start' : 'end'}
                        dominantBaseline="central"
                        className="text-[10px] font-mono font-bold"
                      >
                        {value}%
                      </text>
                    );
                  }}
                  labelLine={{ stroke: '#1e293b', strokeWidth: 1 }}
                >
                  {energyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend 
                  verticalAlign="bottom" 
                  height={48} 
                  iconType="circle" 
                  wrapperStyle={{ fontSize: '11px', paddingTop: '10px', color: '#94a3b8' }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Initiatives Breakdown */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-[40px] pointer-events-none"></div>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2 tracking-tight">
              <Award className="w-5 h-5 text-emerald-400" />
              FIFA 2026 Eco-Pledge
            </h3>
            <span className="text-[10px] bg-emerald-500/10 text-emerald-300 px-3 py-1 rounded-full font-bold border border-emerald-500/20 uppercase tracking-wider">
              Certified Green Venue
            </span>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-950/40 rounded-2xl p-4 border border-cyan-500/5 hover:border-cyan-500/15 hover:bg-slate-900/10 transition-all space-y-1.5 group">
              <div className="font-bold text-white text-sm flex items-center justify-between">
                <span className="group-hover:text-cyan-300 transition-colors">LED Smart Floodlighting</span>
                <span className="text-xs text-emerald-400 font-black uppercase font-mono tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">-65% Energy</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Dynamic illumination powered entirely by rooftop solar batteries and intelligent motion dimming.
              </p>
            </div>

            <div className="bg-slate-950/40 rounded-2xl p-4 border border-cyan-500/5 hover:border-cyan-500/15 hover:bg-slate-900/10 transition-all space-y-1.5 group">
              <div className="font-bold text-white text-sm flex items-center justify-between">
                <span className="group-hover:text-cyan-300 transition-colors">Green Transit Priority</span>
                <span className="text-xs text-emerald-400 font-black uppercase font-mono tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">88% Ridership</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Over 88% of spectators arrived via express electric rail and zero-emission shuttle fleets today.
              </p>
            </div>

            <div className="bg-slate-950/40 rounded-2xl p-4 border border-cyan-500/5 hover:border-cyan-500/15 hover:bg-slate-900/10 transition-all space-y-1.5 group">
              <div className="font-bold text-white text-sm flex items-center justify-between">
                <span className="group-hover:text-cyan-300 transition-colors">Zero Single-Use Plastic</span>
                <span className="text-xs text-emerald-400 font-black uppercase font-mono tracking-wider bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20">100% Biodegradable</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                All beverage containers and food serviceware are crafted from plant-based compostable materials.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

