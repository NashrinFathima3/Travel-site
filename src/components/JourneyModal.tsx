import React from 'react';
import { X, ArrowRight, MapPin, Calendar, Thermometer, Clock, Sparkles, Check } from 'lucide-react';
import { Destination } from '../types';

interface JourneyModalProps {
  destination: Destination | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectAndFly: (destination: Destination) => void;
}

export const JourneyModal: React.FC<JourneyModalProps> = ({
  destination,
  isOpen,
  onClose,
  onSelectAndFly,
}) => {
  if (!isOpen || !destination) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-[#090e1c] border border-white/15 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header with Hero Banner */}
        <div className="relative h-64 w-full overflow-hidden shrink-0">
          <img
            src={destination.heroImage}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#090e1c] via-[#090e1c]/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/50 border border-white/10 text-white/80 hover:text-white hover:bg-black/80 transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Title Overlay */}
          <div className="absolute bottom-5 left-6 right-6">
            <span className="text-xs font-mono uppercase tracking-widest text-sky-300 block mb-1">
              {destination.country} • {destination.airportCode}
            </span>
            <h2 className="text-3xl font-bold text-white font-heading">
              {destination.name}
            </h2>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
          <p className="text-sm text-slate-300 leading-relaxed font-normal">
            {destination.description}
          </p>

          {/* Highlights */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-white/60">
              Curated Itinerary Highlights
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {destination.highlights.map((highlight, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10 text-xs text-white"
                >
                  <div className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-300 flex items-center justify-center shrink-0">
                    <Check className="w-3 h-3" />
                  </div>
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Flight Details Table */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-black/40 border border-white/10 text-center">
            <div>
              <span className="text-[10px] font-mono text-white/40 block">FLIGHT TIME</span>
              <span className="text-xs sm:text-sm font-semibold text-white">{destination.flightDuration}</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-white/40 block">CLIMATE</span>
              <span className="text-xs sm:text-sm font-semibold text-white">{destination.temperature}</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-white/40 block">IDEAL SEASON</span>
              <span className="text-xs sm:text-sm font-semibold text-white">{destination.bestSeason}</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-5 sm:p-6 border-t border-white/10 bg-[#070b16] flex flex-wrap items-center justify-between gap-3 shrink-0">
          <button
            onClick={() => {
              onSelectAndFly(destination);
              onClose();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-medium bg-white/10 border border-white/20 text-white hover:bg-white/20 transition cursor-pointer"
          >
            <span>Experience Flight to {destination.name} in 3D</span>
          </button>

          <button
            onClick={() => {
              onClose();
              const contactEl = document.getElementById('contact');
              if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-semibold bg-white text-black hover:bg-slate-100 transition shadow-lg cursor-pointer"
          >
            <span>Book Private Itinerary</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
