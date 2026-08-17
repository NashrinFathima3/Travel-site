import React from 'react';
import { ArrowRight, Compass } from 'lucide-react';

interface FinalCtaSectionProps {
  onPlanJourney: () => void;
  onExploreDestinations: () => void;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({
  onPlanJourney,
  onExploreDestinations,
}) => {
  return (
    <section className="relative py-32 px-4 sm:px-6 max-w-5xl mx-auto z-10 text-center">
      <div className="relative p-8 sm:p-14 rounded-3xl bg-[#090e1c]/90 border border-white/15 backdrop-blur-2xl shadow-2xl overflow-hidden">
        {/* Background Atmospheric Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Small Label */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 mb-6">
          <span className="text-[10px] font-mono tracking-widest text-sky-300 uppercase">
            READY TO GO?
          </span>
        </div>

        {/* Main Heading */}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white tracking-tight mb-4 font-heading">
          YOUR NEXT JOURNEY IS WAITING.
        </h2>

        {/* Supporting Text */}
        <p className="text-xs sm:text-sm md:text-base text-slate-300/80 max-w-lg mx-auto leading-relaxed mb-8 font-normal">
          Choose where you want to go. We'll help you get there.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5">
          <button
            onClick={onPlanJourney}
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-medium bg-white text-black hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition shadow-lg cursor-pointer"
          >
            <span>Plan Your Journey</span>
            <ArrowRight className="w-4 h-4 stroke-[2.2]" />
          </button>

          <button
            onClick={onExploreDestinations}
            className="inline-flex items-center px-6 sm:px-8 py-3 rounded-full text-xs sm:text-sm font-medium bg-white/5 border border-white/15 text-white hover:bg-white/10 hover:border-white/25 active:scale-[0.98] transition cursor-pointer"
          >
            <span>Explore Destinations</span>
          </button>
        </div>
      </div>
    </section>
  );
};
