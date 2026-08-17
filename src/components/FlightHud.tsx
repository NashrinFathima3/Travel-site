import React from 'react';
import { Plane, Compass, Cloud, MapPin, Volume2, VolumeX } from 'lucide-react';
import { FlightStage, Destination } from '../types';

interface FlightHudProps {
  progress: number;
  stage: FlightStage;
  activeDestination: Destination;
  onJumpToStage: (targetProgress: number) => void;
  isAudioActive: boolean;
  onToggleAudio: () => void;
}

export const FlightHud: React.FC<FlightHudProps> = ({
  progress,
  stage,
  activeDestination,
  onJumpToStage,
  isAudioActive,
  onToggleAudio,
}) => {
  // Calculate dynamic flight telemetry
  const altitude = Math.round(38000 - progress * 36800);
  const speed = Math.round(540 - progress * 320);

  const stages: { key: FlightStage; label: string; progress: number; icon: React.ElementType }[] = [
    { key: 'CABIN', label: '01 Cabin', progress: 0.0, icon: Plane },
    { key: 'FORWARD', label: '02 Approach', progress: 0.3, icon: Compass },
    { key: 'CLOUDS', label: '03 In Clouds', progress: 0.55, icon: Cloud },
    { key: 'ARRIVAL', label: '04 Arrived', progress: 0.9, icon: MapPin },
  ];

  return (
    <aside
      aria-label="Flight telemetry"
      className="fixed bottom-5 right-5 z-40 hidden sm:flex items-center gap-2 bg-[#090e1c]/80 border border-white/10 backdrop-blur-xl px-4 py-2 rounded-full shadow-2xl select-none"
    >
      {/* Telemetry Tickers */}
      <div className="flex items-center gap-4 text-[11px] font-mono border-r border-white/10 pr-3">
        <div className="flex items-center gap-1.5 text-slate-300">
          <span className="text-white/40">ALT:</span>
          <span className="text-white font-medium min-w-16">
            {altitude > 1200 ? `${altitude.toLocaleString()} FT` : 'TOUCHDOWN'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-300 hidden lg:flex">
          <span className="text-white/40">DEST:</span>
          <span className="text-sky-300 font-medium">{activeDestination.airportCode}</span>
        </div>
      </div>

      {/* Flight Stage Selector Pills */}
      <div className="flex items-center gap-1">
        {stages.map((s) => {
          const isActive = stage === s.key;
          return (
            <button
              key={s.key}
              onClick={() => onJumpToStage(s.progress)}
              className={`px-2.5 py-1 rounded-full text-[10px] font-mono font-medium transition cursor-pointer ${
                isActive
                  ? 'bg-white text-black shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </aside>
  );
};
