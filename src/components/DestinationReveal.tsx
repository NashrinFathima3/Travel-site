import React from 'react';
import { ArrowRight, MapPin, Thermometer, Clock, Calendar } from 'lucide-react';
import { Destination } from '../types';

interface DestinationRevealProps {
  destination: Destination;
  onExplore: (destination: Destination) => void;
  destinations: Destination[];
  onSelectDestination: (destination: Destination) => void;
}

export const DestinationReveal: React.FC<DestinationRevealProps> = ({
  destination,
  onExplore,
  destinations,
  onSelectDestination,
}) => {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 sm:px-6 py-20 z-10 select-none max-w-4xl mx-auto">
      {/* Floating Glass Container */}
      <div className="w-full bg-[#080d1a]/85 border border-white/15 rounded-3xl p-6 sm:p-10 backdrop-blur-2xl shadow-2xl transition-all">
        {/* Small Label */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-400/30 mb-5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span className="text-[11px] font-mono tracking-widest text-emerald-300 uppercase">
            YOU HAVE ARRIVED • {destination.airportCode}
          </span>
        </div>

        {/* Main Heading (Relatively compact & elegant) */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight mb-4 font-heading">
          WELCOME TO {destination.name}
        </h2>

        {/* Supporting Text */}
        <p className="text-xs sm:text-sm md:text-base text-slate-300/85 max-w-lg mx-auto leading-relaxed mb-6 font-normal">
          A new city. A new story. A journey waiting to be discovered.
        </p>

        {/* Quick Travel Telemetry Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-xl mx-auto mb-8 text-left">
          <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
            <span className="text-[10px] text-white/50 block font-mono">COUNTRY</span>
            <span className="text-xs text-white font-medium truncate block">{destination.country}</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
            <span className="text-[10px] text-white/50 block font-mono">FLIGHT DURATION</span>
            <span className="text-xs text-white font-medium block">{destination.flightDuration}</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
            <span className="text-[10px] text-white/50 block font-mono">TEMPERATURE</span>
            <span className="text-xs text-white font-medium block">{destination.temperature}</span>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-2.5">
            <span className="text-[10px] text-white/50 block font-mono">BEST SEASON</span>
            <span className="text-xs text-white font-medium truncate block">{destination.bestSeason}</span>
          </div>
        </div>

        {/* Primary Explore Button */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={() => onExplore(destination)}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-medium bg-white text-black hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition shadow-lg cursor-pointer"
          >
            <span>Explore {destination.name.charAt(0) + destination.name.slice(1).toLowerCase()}</span>
            <ArrowRight className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>

        {/* Switch Destination directly on arrival card */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] text-white/50 mr-2">Or switch flight to:</span>
          {destinations.map((d) => (
            <button
              key={d.id}
              onClick={() => onSelectDestination(d)}
              className={`px-3 py-1 rounded-full text-xs font-medium transition cursor-pointer ${
                destination.id === d.id
                  ? 'bg-white/20 text-white border border-white/30'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {d.name}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
