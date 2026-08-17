import React from 'react';
import { ArrowRight, Compass, ChevronDown } from 'lucide-react';
import { Destination } from '../types';

interface HeroSectionProps {
  onStartJourney: () => void;
  onExploreDestinations: () => void;
  activeDestination: Destination;
  onSelectDestination: (dest: Destination) => void;
  destinations: Destination[];
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartJourney,
  onExploreDestinations,
  activeDestination,
  onSelectDestination,
  destinations,
}) => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between items-center text-center px-4 sm:px-6 pt-32 sm:pt-36 pb-12 z-10 select-none max-w-5xl mx-auto"
    >
      {/* Top Tag & Concept Badge */}
      <div className="flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
          <span className="text-[11px] font-medium tracking-widest text-sky-200/90 uppercase font-mono">
            YOUR JOURNEY STARTS HERE
          </span>
        </div>

        {/* Editorial Heading (Comfortable & Balanced - 35-45% smaller than oversized posters) */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-semibold text-white tracking-tight leading-[1.12] mb-5 font-heading max-w-3xl">
          <span>GO ANYWHERE.</span>
          <br />
          <span className="text-white/90 font-light">FEEL EVERY JOURNEY.</span>
        </h1>

        {/* Supporting Paragraph */}
        <p className="text-xs sm:text-sm md:text-base text-slate-300/85 max-w-xl mx-auto leading-relaxed mb-8 font-normal">
          Choose your destination, take your seat, and let us take you there.
          From takeoff to arrival, your journey begins with us.
        </p>

        {/* Button Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 mb-8">
          <button
            onClick={onStartJourney}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-medium bg-white text-black hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-lg cursor-pointer"
          >
            <span>Start Your Journey</span>
            <ArrowRight className="w-4 h-4 stroke-[2.2]" />
          </button>

          <button
            onClick={onExploreDestinations}
            className="inline-flex items-center px-6 py-3 rounded-full text-xs sm:text-sm font-medium bg-white/5 border border-white/15 text-white hover:bg-white/10 hover:border-white/25 active:scale-[0.98] transition-all cursor-pointer backdrop-blur-md"
          >
            <span>Explore Destinations</span>
          </button>
        </div>

        {/* Destination Quick-Selector */}
        <div className="inline-flex items-center gap-1 p-1 rounded-full bg-black/40 border border-white/10 backdrop-blur-md">
          <span className="text-[10px] uppercase font-mono text-white/40 px-2.5 hidden sm:inline">
            Boarding To:
          </span>
          {destinations.map((dest) => (
            <button
              key={dest.id}
              onClick={() => onSelectDestination(dest)}
              className={`px-3 py-1 rounded-full text-[11px] font-medium transition cursor-pointer ${
                activeDestination.id === dest.id
                  ? 'bg-white text-black shadow-sm'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {dest.name}
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Scroll Indicator & Stage Hint */}
      <div className="flex flex-col items-center gap-2 text-white/50 pt-8 animate-bounce duration-1000">
        <span className="text-[10px] uppercase font-mono tracking-widest text-white/60">
          Scroll Down To Fly
        </span>
        <ChevronDown className="w-4 h-4 stroke-[2]" />
      </div>
    </section>
  );
};
