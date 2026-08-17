import React from 'react';
import { Compass, PlaneTakeoff, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: 'STEP 01',
      title: 'CHOOSE',
      description: 'Choose where you want to go.',
      icon: Compass,
    },
    {
      num: 'STEP 02',
      title: 'TAKE OFF',
      description: 'Sit back and let your journey begin.',
      icon: PlaneTakeoff,
    },
    {
      num: 'STEP 03',
      title: 'DISCOVER',
      description: 'Arrive and experience somewhere new.',
      icon: MapPin,
    },
  ];

  return (
    <section className="relative py-28 px-4 sm:px-6 max-w-7xl mx-auto z-10 border-t border-white/5">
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
            HOW IT WORKS
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight font-heading">
          YOUR JOURNEY, SIMPLIFIED.
        </h2>
      </motion.div>

      {/* 3 Step Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {steps.map((s, idx) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="relative p-8 rounded-2xl bg-[#090e1c]/80 border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="text-xs font-mono tracking-wider text-sky-400">
                  {s.num}
                </span>
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white">
                  <Icon className="w-5 h-5 stroke-[1.8]" />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-white tracking-tight mb-2 font-heading">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
