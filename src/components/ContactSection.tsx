import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Send, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Destination } from '../types';

interface ContactSectionProps {
  destinations: Destination[];
  selectedDestinationId?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  destinations,
  selectedDestinationId = 'paris',
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    destination: selectedDestinationId,
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.8 },
        colors: ['#38bdf8', '#ffffff', '#818cf8'],
      });
    }, 800);
  };

  return (
    <section id="contact" className="relative py-28 px-4 sm:px-6 max-w-4xl mx-auto z-10">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-4">
          <span className="text-[10px] font-mono tracking-widest text-sky-300 uppercase">
            RESERVATIONS & ENQUIRIES
          </span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-3 font-heading">
          LET'S PLAN YOUR NEXT JOURNEY.
        </h2>
        <p className="text-xs sm:text-sm md:text-base text-slate-300/80 leading-relaxed font-normal">
          Have a destination in mind? Tell us where you want to go and we'll help you take the next step.
        </p>
      </div>

      {/* Form Container */}
      <div className="bg-[#090e1c]/90 border border-white/15 rounded-3xl p-6 sm:p-10 backdrop-blur-xl shadow-2xl">
        {isSubmitted ? (
          <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6 stroke-[2]" />
            </div>
            <h3 className="text-xl font-semibold text-white font-heading">
              Enquiry Received
            </h3>
            <p className="text-xs sm:text-sm text-slate-300/80 max-w-md mx-auto">
              Thank you, {formData.name}. A Skybound private journey specialist will contact you at {formData.email} within 24 hours to craft your tailored itinerary.
            </p>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setFormData({ name: '', email: '', destination: 'paris', message: '' });
              }}
              className="mt-4 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-white hover:bg-white hover:text-black transition cursor-pointer"
            >
              Plan Another Journey
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Name Field */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300 block">
                  Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Harrison"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/30 text-xs sm:text-sm focus:outline-none focus:border-white/40 transition"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-300 block">
                  Email
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/30 text-xs sm:text-sm focus:outline-none focus:border-white/40 transition"
                />
              </div>
            </div>

            {/* Destination Selector */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300 block">
                Destination
              </label>
              <select
                value={formData.destination}
                onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-white/40 transition cursor-pointer"
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.id} className="bg-[#090e1c] text-white">
                    {d.name} ({d.country}) — {d.airportCode}
                  </option>
                ))}
              </select>
            </div>

            {/* Message Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-slate-300 block">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Share your travel dates, preferred cabin class, or bespoke requests..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-white placeholder:text-white/30 text-xs sm:text-sm focus:outline-none focus:border-white/40 transition resize-none"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-xs sm:text-sm font-medium bg-white text-black hover:bg-slate-100 hover:scale-[1.02] active:scale-[0.98] transition shadow-lg disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Transmitting...</span>
                  </>
                ) : (
                  <>
                    <span>Send Enquiry</span>
                    <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
};
