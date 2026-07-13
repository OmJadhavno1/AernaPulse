import React, { useState, useEffect, Suspense } from "react";
import { UserRole, StadiumVenue } from "./types";
import { Header } from "./components/Header";
import { AIGeneratorModal } from "./components/AIGeneratorModal";
import { FloatingAiAssistant } from "./components/ui/glowing-ai-chat-assistant";
import { MouseGlow } from "./components/ui/MouseGlow";
import { Component as SpotlightCursor } from "./components/ui/spotlight-cursor";
import { Trophy, Loader2 } from "lucide-react";

// Lazy-loaded components for optimal bundle splitting
const FanConcierge = React.lazy(() => import("./components/FanConcierge").then(m => ({ default: m.FanConcierge })));
const OpsDashboard = React.lazy(() => import("./components/OpsDashboard").then(m => ({ default: m.OpsDashboard })));
const VolunteerAssistant = React.lazy(() => import("./components/VolunteerAssistant").then(m => ({ default: m.VolunteerAssistant })));
const CrowdDensityMap = React.lazy(() => import("./components/CrowdDensityMap").then(m => ({ default: m.CrowdDensityMap })));
const SustainabilityTracker = React.lazy(() => import("./components/SustainabilityTracker").then(m => ({ default: m.SustainabilityTracker })));
const VipSuitePass = React.lazy(() => import("./components/VipSuitePass").then(m => ({ default: m.VipSuitePass })));
const EmergencyBroadcast = React.lazy(() => import("./components/EmergencyBroadcast").then(m => ({ default: m.EmergencyBroadcast })));
const TournamentBracket = React.lazy(() => import("./components/TournamentBracket").then(m => ({ default: m.TournamentBracket })));
const LiveWeatherWidget = React.lazy(() => import("./components/LiveWeatherWidget").then(m => ({ default: m.LiveWeatherWidget })));
const GlobalFanChat = React.lazy(() => import("./components/GlobalFanChat").then(m => ({ default: m.GlobalFanChat })));

function SkeletonLoader() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 space-y-6 animate-pulse" role="status" aria-label="Loading section content">
      <div className="h-32 bg-slate-200 dark:bg-slate-800 rounded-3xl w-full"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 h-96 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
        <div className="h-96 bg-slate-200 dark:bg-slate-800 rounded-3xl"></div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentRole, setCurrentRole] = useState<UserRole>("fan");
  const [venues, setVenues] = useState<Record<string, StadiumVenue> | null>(null);
  const [selectedVenueId, setSelectedVenueId] = useState<string>("metlife");
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchVenues = async () => {
    try {
      const res = await fetch("/api/stadiums");
      const data = await res.json();
      setVenues(data);
    } catch (err) {
      console.error("Failed to load venues:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVenues();
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentRole]);

  if (isLoading || !venues) {
    return (
      <div className="min-h-screen bg-[#050816] flex items-center justify-center relative overflow-hidden" role="status" aria-label="Initializing platform">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.08)_0,transparent_60%)] pointer-events-none"></div>
        <div className="flex flex-col items-center gap-4 relative z-10">
          <div className="relative">
            <div className="absolute inset-0 rounded-full blur-xl bg-cyan-500/30 animate-pulse"></div>
            <Loader2 className="w-12 h-12 text-cyan-400 animate-spin relative z-10" />
          </div>
          <p className="text-sm font-medium tracking-wider text-cyan-300 uppercase">Loading ArenaPulse FIFA World Cup 2026...</p>
        </div>
      </div>
    );
  }

  const currentVenue = venues[selectedVenueId] || venues.metlife;

  return (
    <div className="min-h-screen font-sans antialiased selection:bg-cyan-500/20 selection:text-cyan-200 pb-12 bg-[#050816] text-slate-100 relative overflow-hidden">
      {/* Immersive Background decorative elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[150px] pointer-events-none animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none animate-pulse"></div>
      <div className="absolute top-[40%] left-[30%] w-[35%] h-[35%] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none"></div>

      {/* Top Header */}
      <Header
        currentRole={currentRole}
        setRole={setCurrentRole}
        venues={venues}
        selectedVenueId={selectedVenueId}
        setSelectedVenueId={setSelectedVenueId}
        onOpenImageModal={() => setIsImageModalOpen(true)}
        onRefreshData={fetchVenues}
      />

      {/* Main Content Area based on User Role */}
      <main className="mt-4 relative z-10" id="main-content">
        <Suspense fallback={<SkeletonLoader />}>
          {currentRole === "fan" && <FanConcierge venue={currentVenue} />}
          {currentRole === "organizer" && <OpsDashboard venue={currentVenue} />}
          {currentRole === "volunteer" && <VolunteerAssistant venue={currentVenue} />}
          {currentRole === "crowd-map" && <CrowdDensityMap venue={currentVenue} />}
          {currentRole === "sustainability" && <SustainabilityTracker venue={currentVenue} />}
          {currentRole === "vip" && <VipSuitePass venue={currentVenue} />}
          {currentRole === "emergency" && <EmergencyBroadcast venue={currentVenue} />}
          {currentRole === "bracket" && <TournamentBracket venue={currentVenue} />}
          {currentRole === "weather" && <LiveWeatherWidget venue={currentVenue} />}
          {currentRole === "support" && <GlobalFanChat venue={currentVenue} />}
        </Suspense>
      </main>

      {/* AI Image Generator Modal */}
      <AIGeneratorModal isOpen={isImageModalOpen} onClose={() => setIsImageModalOpen(false)} />

      {/* Floating 3D AI Assistant */}
      <FloatingAiAssistant currentRole={currentRole} venueId={selectedVenueId} />

      {/* Mouse Glowing Light Spotlight */}
      <MouseGlow />
      <SpotlightCursor config={{ 
        radius: 120, 
        brightness: 0.18, 
        color: ['#06b6d4', '#2563eb'] 
      }} />
    </div>
  );
}
