import React, { useState } from "react";
import { StadiumVenue, ZoneTelemetry } from "../types";
import { MapPin, Users, AlertTriangle, CheckCircle2, RefreshCw, ZoomIn, Eye, Activity, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface CrowdDensityMapProps {
  venue: StadiumVenue;
}

export const CrowdDensityMap: React.FC<CrowdDensityMapProps> = ({ venue }) => {
  const [selectedZone, setSelectedZone] = useState<ZoneTelemetry | null>(venue.zones[0] || null);
  const [filterStatus, setFilterStatus] = useState<string>("All");

  const filteredZones = filterStatus === "All" 
    ? venue.zones 
    : venue.zones.filter(z => z.status === filterStatus);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Congested":
      case "Peak Queue":
        return "bg-rose-500 text-white shadow-[0_0_15px_rgba(244,63,94,0.6)]";
      case "Busy":
        return "bg-amber-500 text-white shadow-[0_0_15px_rgba(245,158,11,0.6)]";
      default:
        return "bg-emerald-500 text-white shadow-[0_0_15px_rgba(16,185,129,0.6)]";
    }
  };

  const getBadgeStyle = (status: string) => {
    switch (status) {
      case "Congested":
      case "Peak Queue":
        return "bg-rose-500/15 text-rose-300 border-rose-500/25";
      case "Busy":
        return "bg-amber-500/15 text-amber-300 border-amber-500/25";
      default:
        return "bg-emerald-500/15 text-emerald-300 border-emerald-500/25";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-950 via-[#0a0a1f] to-slate-950 rounded-3xl p-6 sm:p-8 border border-cyan-500/15 shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-12 w-48 h-48 bg-blue-500/5 rounded-full blur-[60px] pointer-events-none"></div>

        <div className="relative z-10">
          <span className="text-[10px] uppercase tracking-wider font-extrabold text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-3 py-1 rounded-full">
            FIFA 2026 Stadium Arena Map
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-white mt-3 font-sans tracking-tight">
            Visual Stadium Crowd Map - {venue.name}
          </h2>
          <p className="text-slate-400 text-sm mt-1.5 max-w-xl">
            Interactive stadium bowl schematic. Click any sector around the pitch to inspect real-time crowd density, wait times, and camera feeds.
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-3 bg-slate-950/80 backdrop-blur px-4 py-3 rounded-2xl border border-cyan-500/15 shadow-sm">
          <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
          <div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-0.5">Live Attendance</div>
            <div className="text-sm font-black text-white font-mono">{venue.attendance.toLocaleString()} / {venue.capacity.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center justify-between flex-wrap gap-4 glass-panel p-4 rounded-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-[40px] pointer-events-none"></div>
        <div className="flex items-center gap-2 flex-wrap relative z-10">
          <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mr-2">Filter Status:</span>
          {["All", "Normal Flow", "Busy", "Congested", "Peak Queue"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                filterStatus === status
                  ? "bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(6,182,212,0.4)]"
                  : "bg-slate-950/40 text-slate-300 border border-cyan-500/10 hover:bg-slate-900/60 hover:text-white"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="text-xs text-slate-400 flex items-center gap-1.5 relative z-10 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          Telemetry Live Feed Active
        </div>
      </div>

      {/* Main Grid: Visual Stadium Arena Map + Zone Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Stadium Interactive Oval Schematic */}
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-950 via-[#030612] to-slate-950 border border-cyan-500/15 rounded-3xl p-6 sm:p-8 text-white shadow-2xl relative overflow-hidden flex flex-col justify-between min-h-[500px]">
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none"></div>
          
          <div className="relative z-10 flex justify-between items-start mb-6 flex-wrap gap-4">
            <div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-500/30 font-bold uppercase tracking-wider">
                STADIUM BOWL SCHEMATIC
              </span>
              <h3 className="text-xl font-black mt-2 tracking-tight">Interactive Pitch & Stand Map</h3>
            </div>
            <div className="flex gap-3 text-[10px] font-bold uppercase tracking-wider bg-slate-950/60 border border-cyan-500/10 p-2.5 rounded-xl">
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span> Normal</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"></span> Busy</span>
              <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.5)]"></span> Congested</span>
            </div>
          </div>

          {/* Authentic Stadium Oval Container */}
          <div className="relative w-full max-w-lg mx-auto h-[340px] my-auto flex items-center justify-center">
            {/* Outer Stadium Bowl Ring */}
            <div className="absolute inset-0 rounded-[140px] border-4 border-slate-800 bg-slate-950/50 backdrop-blur shadow-2xl flex items-center justify-center p-6">
              {/* Inner Concourse Ring */}
              <div className="w-full h-full rounded-[110px] border-2 border-dashed border-cyan-500/20 relative flex items-center justify-center">
                
                {/* Football Pitch in Center */}
                <div className="w-48 h-28 bg-gradient-to-br from-[#0a2618] to-[#04140c] rounded-2xl border-2 border-emerald-500/30 relative flex items-center justify-center shadow-[inset_0_0_20px_rgba(16,185,129,0.2)] overflow-hidden">
                  <div className="absolute inset-x-0 top-1/2 border-t border-emerald-500/20"></div>
                  <div className="w-12 h-12 rounded-full border border-emerald-500/20 absolute"></div>
                  <div className="absolute left-0 top-1/4 bottom-1/4 w-6 border-r border-y border-emerald-500/20"></div>
                  <div className="absolute right-0 top-1/4 bottom-1/4 w-6 border-l border-y border-emerald-500/20"></div>
                  <span className="text-[10px] font-mono tracking-widest text-emerald-400/80 font-black uppercase z-10">PITCH</span>
                </div>

                {/* Clickable Sector Buttons Positioned Around the Stadium */}
                {venue.zones.map((zone, idx) => {
                  const positions = [
                    "top-2 left-1/2 -translate-x-1/2", // North Concourse
                    "bottom-2 left-1/2 -translate-x-1/2", // South Concourse
                    "top-1/2 left-2 -translate-y-1/2", // West Gate
                    "top-1/2 right-2 -translate-y-1/2", // East VIP Gate
                    "top-6 right-10", // Concourse NW / NE
                    "bottom-6 left-10", // Concourse SW / SE
                  ];
                  const posClass = positions[idx % positions.length];
                  const isSelected = selectedZone?.id === zone.id;

                  return (
                    <button
                      key={zone.id}
                      onClick={() => setSelectedZone(zone)}
                      className={`absolute ${posClass} px-3 py-1.5 rounded-2xl text-[11px] font-bold transition-all duration-300 flex items-center gap-1.5 shadow-lg border cursor-pointer ${
                        isSelected
                          ? "bg-cyan-400 text-slate-950 border-cyan-300 scale-110 z-20 shadow-[0_0_25px_rgba(6,182,212,0.45)]"
                          : "bg-slate-950/90 text-white border-cyan-500/10 hover:bg-slate-900/90 hover:scale-105 z-10"
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${getStatusColor(zone.status).split(" ")[0]}`}></span>
                      <span className="truncate max-w-[110px]">{zone.name}</span>
                      <span className="text-[10px] opacity-75 font-mono">({zone.waitTimeMinutes}m)</span>
                    </button>
                  );
                })}

              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-cyan-500/15 mt-4">
            <span>Click any sector badge on the stadium map to inspect telemetry</span>
            <span className="font-mono text-cyan-400 font-extrabold uppercase tracking-wider">MAP ENGINE: ACTIVE</span>
          </div>
        </div>

        {/* Selected Zone Inspector Panel */}
        <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/5 rounded-full blur-[40px] pointer-events-none"></div>
          {selectedZone ? (
            <div className="space-y-6 relative z-10">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-extrabold tracking-wider text-slate-400">Sector Inspector</span>
                  <h3 className="text-xl font-black text-white tracking-tight mt-0.5">{selectedZone.name}</h3>
                </div>
                <span className={`text-[10px] px-3 py-1 rounded-full font-extrabold uppercase tracking-wider border ${getBadgeStyle(selectedZone.status)}`}>
                  {selectedZone.status}
                </span>
              </div>

              {/* Simulated camera snapshot */}
              <div className="relative rounded-2xl overflow-hidden bg-slate-950 h-44 flex items-center justify-center border border-cyan-500/15 shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=600&q=80"
                  alt="Stadium sector camera feed"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-lighten"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur text-white text-[10px] px-2.5 py-1 rounded-full font-mono flex items-center gap-1.5 border border-cyan-500/10">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  CAM-0{selectedZone.id} LIVE FEED
                </div>
                <div className="absolute bottom-3 right-3 bg-cyan-500 text-slate-950 text-[10px] px-3 py-1 rounded-xl font-bold uppercase tracking-wider shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                  {selectedZone.density} Density
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex justify-between items-center p-3 rounded-xl bg-slate-950/40 border border-cyan-500/5 hover:border-cyan-500/15 transition-all">
                  <span className="text-xs text-slate-300 font-medium">Average Wait Time</span>
                  <span className="text-sm font-bold text-white font-mono bg-slate-950/60 px-2 py-0.5 rounded-md border border-cyan-500/10">{selectedZone.waitTimeMinutes} minutes</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl bg-slate-950/40 border border-cyan-500/5 hover:border-cyan-500/15 transition-all">
                  <span className="text-xs text-slate-300 font-medium">Flow Recommendation</span>
                  <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg uppercase tracking-wider">
                    {selectedZone.waitTimeMinutes > 15 ? "Reroute via Gate B" : "Smooth Flow"}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-400 text-sm">
              Select a sector from the stadium map to inspect telemetry
            </div>
          )}

          <div className="pt-4 border-t border-cyan-500/15 text-center relative z-10">
            <span className="text-xs font-mono text-slate-400">FIFA 2026 AI Crowd Management Engine v4.2</span>
          </div>
        </div>
      </div>
    </div>
  );
};

