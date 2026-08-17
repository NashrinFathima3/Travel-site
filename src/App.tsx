/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { FlightScene3D } from './components/FlightScene3D';
import { HeroSection } from './components/HeroSection';
import { DestinationReveal } from './components/DestinationReveal';
import { DestinationsSection } from './components/DestinationsSection';
import { AboutSection } from './components/AboutSection';
import { ProcessSection } from './components/ProcessSection';
import { WhyUsSection } from './components/WhyUsSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FlightHud } from './components/FlightHud';
import { JourneyModal } from './components/JourneyModal';
import { DESTINATIONS_DATA, Destination, FlightStage } from './types';
import { flightAudio } from './utils/flightAudio';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [activeDestination, setActiveDestination] = useState<Destination>(DESTINATIONS_DATA[0]);
  const [selectedModalDestination, setSelectedModalDestination] = useState<Destination | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isAudioActive, setIsAudioActive] = useState<boolean>(false);

  const flightTrackRef = useRef<HTMLDivElement>(null);

  // Monitor scroll for 3D flight progress and section highlighting
  useEffect(() => {
    const handleScroll = () => {
      if (!flightTrackRef.current) return;

      const flightTrackHeight = flightTrackRef.current.offsetHeight;
      const scrollY = window.scrollY;

      // Calculate progress across the hero -> clouds -> arrival flight track
      const maxFlightScroll = Math.max(1, flightTrackHeight - window.innerHeight);
      const rawProgress = Math.min(1, Math.max(0, scrollY / maxFlightScroll));
      setScrollProgress(rawProgress);

      // Update sound intensity based on cloud level
      flightAudio.updateIntensity(rawProgress);

      // Determine active section for nav highlighting
      const sections = ['hero', 'destinations', 'about', 'contact'];
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.2) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Compute flight stage based on progress
  let currentStage: FlightStage = 'CABIN';
  if (scrollProgress < 0.25) {
    currentStage = 'CABIN';
  } else if (scrollProgress < 0.48) {
    currentStage = 'FORWARD';
  } else if (scrollProgress < 0.72) {
    currentStage = 'CLOUDS';
  } else {
    currentStage = 'ARRIVAL';
  }

  const handleNavigate = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleStartJourney = () => {
    // Smoothly scroll down to enter the clouds
    if (flightTrackRef.current) {
      window.scrollTo({
        top: window.innerHeight * 1.6,
        behavior: 'smooth',
      });
    }
  };

  const handleJumpToStage = (targetProgress: number) => {
    if (!flightTrackRef.current) return;
    const maxFlightScroll = flightTrackRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: targetProgress * maxFlightScroll,
      behavior: 'smooth',
    });
  };

  const handleOpenPlanner = (destinationId?: string) => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreDestination = (dest: Destination) => {
    setSelectedModalDestination(dest);
    setIsModalOpen(true);
  };

  const handleSelectAndFly = (dest: Destination) => {
    setActiveDestination(dest);
    // Scroll back to top cabin to experience new destination flight
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#04060c] text-white selection:bg-sky-500/30 selection:text-white antialiased overflow-x-hidden font-body">
      {/* 3D WebGL Airplane Window & Cloud Flight Environment */}
      <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
        <FlightScene3D
          scrollProgress={scrollProgress}
          activeDestination={activeDestination}
        />
        {/* Soft Vignette & Deep Blue Atmospheric Shadow */}
        <div className="absolute inset-0 bg-radial-atmosphere pointer-events-none opacity-80" />
      </div>

      {/* Global Fixed Navigation */}
      <Navbar
        onOpenPlanner={handleOpenPlanner}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Flight Telemetry HUD & Stage Scrubbers */}
      <FlightHud
        progress={scrollProgress}
        stage={currentStage}
        activeDestination={activeDestination}
        onJumpToStage={handleJumpToStage}
        isAudioActive={isAudioActive}
        onToggleAudio={() => setIsAudioActive(flightAudio.toggle())}
      />

      {/* ========================================================================= */}
      {/* 3D FLIGHT INTERACTIVE TRACK (Hero -> Forward Window -> Clouds -> Arrival)  */}
      {/* ========================================================================= */}
      <div ref={flightTrackRef} className="relative z-10">
        {/* Stage 1: Hero / Cabin Window View */}
        <HeroSection
          onStartJourney={handleStartJourney}
          onExploreDestinations={() => handleNavigate('destinations')}
          activeDestination={activeDestination}
          onSelectDestination={setActiveDestination}
          destinations={DESTINATIONS_DATA}
        />

        {/* Stage 2 & 3: Atmospheric Transition Zone (Descending through clouds) */}
        <div className="h-[120vh] flex items-center justify-center pointer-events-none select-none">
          <div className="text-center px-4">
            <span className="text-xs font-mono tracking-widest text-sky-200/60 uppercase block mb-2">
              CRUISING ALTITUDE 38,000 FT
            </span>
            <p className="text-lg sm:text-2xl font-light text-white/40 tracking-wider font-heading">
              PASSING THROUGH THE CLOUD LAYER
            </p>
          </div>
        </div>

        {/* Stage 4 & 5: Destination Arrival Reveal */}
        <DestinationReveal
          destination={activeDestination}
          onExplore={handleExploreDestination}
          destinations={DESTINATIONS_DATA}
          onSelectDestination={setActiveDestination}
        />
      </div>

      {/* ========================================================================= */}
      {/* SUBSEQUENT DISCOVERY SECTIONS (Clean, Editorial, & Atmospheric)           */}
      {/* ========================================================================= */}
      <div className="relative z-10 bg-gradient-to-b from-transparent via-[#050811] to-[#04060c]">
        {/* Featured Destinations */}
        <DestinationsSection
          destinations={DESTINATIONS_DATA}
          onExplore={handleExploreDestination}
          onFlyTo={handleSelectAndFly}
        />

        {/* About Skybound */}
        <AboutSection />

        {/* Journey Process */}
        <ProcessSection />

        {/* Why Skybound */}
        <WhyUsSection />

        {/* Final Call to Action */}
        <FinalCtaSection
          onPlanJourney={() => handleNavigate('contact')}
          onExploreDestinations={() => handleNavigate('destinations')}
        />

        {/* Contact & Booking Enquiry */}
        <ContactSection
          destinations={DESTINATIONS_DATA}
          selectedDestinationId={activeDestination.id}
        />

        {/* Premium Minimal Footer */}
        <Footer onNavigate={handleNavigate} />
      </div>

      {/* Destination Exploration Modal */}
      <JourneyModal
        destination={selectedModalDestination}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelectAndFly={handleSelectAndFly}
      />
    </div>
  );
}
