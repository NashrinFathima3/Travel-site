import React from 'react';
import { Sparkles, Compass, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const AboutSection: React.FC = () => {
  const features = [
    {
      num: '01',
      title: 'EFFORTLESS PLANNING',
      description: 'Plan your journey with simplicity and confidence.',
    },
    {
      num: '02',
      title: 'MEMORABLE DESTINATIONS',
      description: 'Discover places and experiences worth travelling for.',
    },
    {
      num: '03',
      title: 'JOURNEY SUPPORT',
      description: "We're with you from the moment you take off until you arrive.",
    },
  ];

  return (
    <section id="about" className="relative py-28 px-4 sm:px-6 max-w-7xl mx-auto z-10">
      {/* Editorial Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Heading & Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span className="text-[10px] font-mono tracking-widest text-sky-300 uppercase">
              ABOUT SKYBOUND
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight leading-[1.18] font-heading">
            TRAVEL SHOULD FEEL LIKE AN EXPERIENCE.
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-slate-300/80 leading-relaxed font-normal">
            We believe getting there is just as important as where you arrive.
            Skybound brings together inspiring destinations, carefully planned
            journeys and a seamless travel experience from takeoff to arrival.
          </p>

          <div className="pt-4 flex items-center gap-4 text-xs font-mono text-white/50">
            <span>• BESPOKE TRAVEL</span>
            <span>• CURATED EXPEDITIONS</span>
            <span>• 24/7 CONCIERGE</span>
          </div>
        </motion.div>

        {/* Right Column: 3 Clean Numbered Features */}
        <div className="lg:col-span-7 space-y-4">
          {features.map((item, i) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="p-6 sm:p-7 rounded-2xl bg-[#090e1c]/80 border border-white/10 hover:border-white/20 transition-all duration-300 flex flex-col sm:flex-row items-start sm:items-center gap-5 sm:gap-8"
            >
              <span className="text-2xl sm:text-3xl font-mono font-light text-sky-400/80">
                {item.num}
              </span>
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight font-heading">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300/75 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
