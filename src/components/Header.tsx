import React from "react";
import { UserRole, StadiumVenue } from "../types";
import { Building2, Users, ShieldCheck, HeartHandshake, Sparkles, MapPin, RefreshCw, Activity, Leaf, Crown, Megaphone, Trophy } from "lucide-react";

interface HeaderProps {
  currentRole: UserRole;
  setRole: (role: UserRole) => void;
  venues: Record<string, StadiumVenue>;
  selectedVenueId: string;
  setSelectedVenueId: (id: string) => void;
  onOpenImageModal: () => void;
  onRefreshData: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentRole,
  setRole,
  venues,
  selectedVenueId,
  setSelectedVenueId,
  onOpenImageModal,
  onRefreshData,
}) => {
  const currentVenue = venues[selectedVenueId] || venues.metlife;

  return (
    <header className="bg-[#050816]/75 backdrop-blur-xl border-b border-cyan-500/15 sticky top-0 z-50 px-4 py-3 transition-all space-y-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Logo & Title */}
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-emerald-400 flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.35)] shrink-0 text-white relative overflow-hidden group">
            <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <Trophy className="w-4.5 h-4.5 relative z-10 text-cyan-200" />
          </div>
          <div className="flex items-center gap-2">
            <h1 className="font-sans font-black text-base text-slate-100 tracking-tight">Arena<span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">Pulse</span></h1>
            <span className="text-[10px] bg-cyan-500/15 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">FIFA '26</span>
          </div>
        </div>

        {/* Right side: Venue Selector & AI Studio */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-slate-950/80 px-2.5 py-1.5 rounded-xl border border-cyan-500/15">
            <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
            <select
              value={selectedVenueId}
              onChange={(e) => setSelectedVenueId(e.target.value)}
              aria-label="Select Stadium Venue"
              className="bg-transparent text-[11px] font-semibold text-slate-200 focus:outline-none cursor-pointer max-w-[120px] sm:max-w-none focus:ring-1 focus:ring-cyan-400 rounded pr-1"
            >
              {(Object.values(venues) as StadiumVenue[]).map((v) => (
                <option key={v.id} value={v.id} className="bg-[#050816] text-slate-200">
                  {v.name.split("(")[0]}
                </option>
              ))}
            </select>
            <button
              onClick={onRefreshData}
              title="Refresh Telemetry"
              aria-label="Refresh Telemetry"
              className="p-1 rounded-lg hover:bg-slate-900 text-cyan-400 transition-colors focus:ring-1 focus:ring-cyan-400 outline-none cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={onOpenImageModal}
            aria-label="Open AI Studio Poster Generator"
            className="flex items-center gap-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white px-3 py-1.5 rounded-xl text-[11px] font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)] shrink-0 hover:brightness-110 active:scale-95 transition-all focus:ring-1 focus:ring-cyan-300 outline-none cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span className="hidden sm:inline">AI Studio</span>
          </button>
        </div>
      </div>

      {/* Second Row: Role Switchers & Features */}
      <nav aria-label="Role-Based Console Viewports" className="max-w-7xl mx-auto flex items-center justify-center sm:justify-start gap-1 overflow-x-auto pb-0.5">
        <div className="bg-slate-950/85 p-0.5 rounded-xl flex gap-1 border border-cyan-500/10 flex-wrap justify-center sm:justify-start w-full" role="tablist" aria-label="Role Selector Tabs">
          <button
            onClick={() => setRole("fan")}
            role="tab"
            aria-selected={currentRole === "fan"}
            aria-label="View Fan Concierge Portal"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "fan"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 font-bold shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <Users className="w-3.5 h-3.5 text-sky-400" />
            <span>Fans</span>
          </button>
          <button
            onClick={() => setRole("organizer")}
            role="tab"
            aria-selected={currentRole === "organizer"}
            aria-label="View Operations Dashboard"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "organizer"
                ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-bold shadow-[0_0_10px_rgba(16,185,129,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Ops</span>
          </button>
          <button
            onClick={() => setRole("volunteer")}
            role="tab"
            aria-selected={currentRole === "volunteer"}
            aria-label="View Volunteer Assistant Panel"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "volunteer"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 font-bold shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <HeartHandshake className="w-3.5 h-3.5 text-rose-400" />
            <span>Volunteers</span>
          </button>
          <button
            onClick={() => setRole("crowd-map")}
            role="tab"
            aria-selected={currentRole === "crowd-map"}
            aria-label="View Crowd Density Heatmap"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "crowd-map"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 font-bold shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <Activity className="w-3.5 h-3.5 text-indigo-400" />
            <span>Crowd</span>
          </button>
          <button
            onClick={() => setRole("sustainability")}
            role="tab"
            aria-selected={currentRole === "sustainability"}
            aria-label="View Sustainability and Eco tracker"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "sustainability"
                ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25 font-bold shadow-[0_0_10px_rgba(16,185,129,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <Leaf className="w-3.5 h-3.5 text-emerald-400" />
            <span>Green</span>
          </button>
          <button
            onClick={() => setRole("vip")}
            role="tab"
            aria-selected={currentRole === "vip"}
            aria-label="View VIP Suite Access details"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "vip"
                ? "bg-amber-500/15 text-amber-300 border border-amber-500/25 font-bold shadow-[0_0_10px_rgba(245,158,11,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <Crown className="w-3.5 h-3.5 text-amber-400" />
            <span>VIP</span>
          </button>
          <button
            onClick={() => setRole("emergency")}
            role="tab"
            aria-selected={currentRole === "emergency"}
            aria-label="View Emergency Broadcast Alerts"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "emergency"
                ? "bg-rose-500/15 text-rose-300 border border-rose-500/25 font-bold shadow-[0_0_10px_rgba(239,68,68,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <Megaphone className="w-3.5 h-3.5 text-rose-400" />
            <span>Alerts</span>
          </button>
          <button
            onClick={() => setRole("bracket")}
            role="tab"
            aria-selected={currentRole === "bracket"}
            aria-label="View Tournament Bracket and Fixtures"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "bracket"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 font-bold shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <Trophy className="w-3.5 h-3.5 text-sky-400" />
            <span>Bracket</span>
          </button>
          <button
            onClick={() => setRole("weather")}
            role="tab"
            aria-selected={currentRole === "weather"}
            aria-label="View Meteorological Radar and Weather Operations"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "weather"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 font-bold shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <span className="w-3.5 h-3.5 text-sky-400 font-bold" aria-hidden="true">☁️</span>
            <span>Weather</span>
          </button>
          <button
            onClick={() => setRole("support")}
            role="tab"
            aria-selected={currentRole === "support"}
            aria-label="View Global Fan Chat Support Forum"
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all shrink-0 focus:outline-none focus:ring-1 focus:ring-cyan-400 cursor-pointer ${
              currentRole === "support"
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-500/25 font-bold shadow-[0_0_10px_rgba(6,182,212,0.15)]"
                : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/40"
            }`}
          >
            <span className="w-3.5 h-3.5 text-indigo-400 font-bold" aria-hidden="true">💬</span>
            <span>Fan Chat</span>
          </button>
        </div>
      </nav>
    </header>
  );
};
