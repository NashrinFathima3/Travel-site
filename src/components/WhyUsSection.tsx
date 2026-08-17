import React from 'react';
import { UserCheck, Zap, Sparkles, HeartHandshake } from 'lucide-react';
import { motion } from 'motion/react';

export const WhyUsSection: React.FC = () => {
  const blocks = [
    {
      title: 'PERSONALIZED JOURNEYS',
      description: 'Travel experiences designed around where you want to go.',
      icon: UserCheck,
    },
    {
      title: 'SEAMLESS EXPERIENCE',
      description: 'A simple journey from planning to arrival.',
      icon: Zap,
    },
    {
      title: 'CURATED DESTINATIONS',
      description: 'Discover destinations selected for unforgettable experiences.',
      icon: Sparkles,
    },
    {
      title: 'ALWAYS WITH YOU',
      description: 'Support throughout your journey.',
      icon: HeartHandshake,
    },
  ];

  return (
    <section className="relative py-28 px-4 sm:px-6 max-w-7xl mx-auto z-10">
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
            THE SKYBOUND DISTINCTION
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight font-heading">
          WHY TRAVEL WITH US?
        </h2>
      </motion.div>

      {/* 4 Feature Blocks */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {blocks.map((block, idx) => {
          const Icon = block.icon;
          return (
            <motion.div
              key={block.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="p-6 sm:p-7 rounded-2xl bg-[#090e1c]/80 border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white mb-6">
                <Icon className="w-5 h-5 stroke-[1.8]" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-white tracking-tight mb-2 font-heading">
                  {block.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/75 leading-relaxed">
                  {block.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
