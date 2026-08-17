import React from 'react';
import { ArrowRight, Plane, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Destination } from '../types';

interface DestinationsSectionProps {
  destinations: Destination[];
  onExplore: (destination: Destination) => void;
  onFlyTo: (destination: Destination) => void;
}

export const DestinationsSection: React.FC<DestinationsSectionProps> = ({
  destinations,
  onExplore,
  onFlyTo,
}) => {
  return (
    <section id="destinations" className="relative py-28 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-16"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
          <span className="text-[10px] font-mono tracking-widest text-sky-300 uppercase">
            FEATURED FLIGHT ROUTES
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-4 font-heading">
          WHERE DO YOU WANT TO GO?
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-slate-300/80 leading-relaxed font-normal">
          From iconic cities to unforgettable escapes, choose a destination and let us take care of the journey.
        </p>
      </motion.div>

      {/* Grid of 4 Clean Featured Destinations */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map((dest, idx) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: idx * 0.15 }}
            className="group relative bg-[#090e1c]/80 border border-white/10 rounded-2xl overflow-hidden hover:border-white/25 transition-all duration-300 flex flex-col justify-between shadow-xl"
          >
            {/* Image Container */}
            <div className="relative h-56 w-full overflow-hidden">
              <img
                src={dest.thumbnail}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090e1c] via-[#090e1c]/30 to-transparent" />
              <div className="absolute top-3.5 left-3.5">
                <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono font-medium text-white">
                  {dest.airportCode}
                </span>
              </div>
            </div>

            {/* Content Body */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-mono text-sky-400/90 tracking-wider uppercase mb-1 block">
                  {dest.country}
                </span>
                <h3 className="text-xl font-bold text-white tracking-tight mb-2 font-heading">
                  {dest.name}
                </h3>
                <p className="text-xs text-slate-300/80 leading-relaxed mb-6">
                  {dest.tagline}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <button
                  onClick={() => onExplore(dest)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-sky-300 transition cursor-pointer"
                >
                  <span>Explore {dest.name.charAt(0) + dest.name.slice(1).toLowerCase()}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onFlyTo(dest)}
                  className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-black transition text-white/70"
                  title={`Fly to ${dest.name} in 3D Window`}
                  aria-label={`Fly to ${dest.name}`}
                >
                  <Plane className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
