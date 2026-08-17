import React, { useState, useEffect } from 'react';
import { ArrowRight, Volume2, VolumeX, Menu, X, Compass } from 'lucide-react';
import { flightAudio } from '../utils/flightAudio';

interface NavbarProps {
  onOpenPlanner: (destinationId?: string) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPlanner,
  activeSection,
  onNavigate,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleAudio = () => {
    const active = flightAudio.toggle();
    setIsAudioActive(active);
  };

  const navLinks = [
    { label: 'Home', target: 'hero' },
    { label: 'Destinations', target: 'destinations' },
    { label: 'About Us', target: 'about' },
    { label: 'Contact', target: 'contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-3.5 sm:py-4 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto flex items-center justify-between px-5 sm:px-7 py-3 rounded-full transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0a0f1d]/80 border border-white/10 backdrop-blur-xl shadow-2xl'
            : 'bg-[#080d1a]/50 border border-white/5 backdrop-blur-md'
        }`}
      >
        {/* Left: SKYBOUND Brand */}
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2 text-left group cursor-pointer focus:outline-none"
        >
          <div className="w-7 h-7 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition duration-200">
            <Compass className="w-4 h-4 stroke-[1.8]" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-semibold tracking-wider text-white font-heading">
              SKYBOUND
            </span>
            <span className="text-[9px] uppercase tracking-widest text-white/50 -mt-0.5 hidden sm:inline">
              TRAVEL BEYOND THE ORDINARY
            </span>
          </div>
        </button>

        {/* Center Navigation Links (Static & Clean) */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-medium tracking-wide">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => onNavigate(link.target)}
              className={`transition-colors duration-200 hover:text-white cursor-pointer ${
                activeSection === link.target
                  ? 'text-white font-semibold'
                  : 'text-white/70'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Cabin Ambience Toggle */}
          <button
            onClick={handleToggleAudio}
            className={`p-2 rounded-full border transition-all text-xs flex items-center gap-1.5 cursor-pointer ${
              isAudioActive
                ? 'bg-sky-500/20 border-sky-400/40 text-sky-200'
                : 'bg-white/5 border-white/10 text-white/60 hover:text-white hover:bg-white/10'
            }`}
            title={isAudioActive ? 'Cabin sound active (Click to mute)' : 'Turn on cabin ambient audio'}
            aria-label="Toggle flight cabin sound"
          >
            {isAudioActive ? (
              <>
                <Volume2 className="w-3.5 h-3.5" />
                <span className="text-[10px] hidden xl:inline font-mono">Cabin Sound</span>
              </>
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Primary CTA */}
          <button
            onClick={() => onOpenPlanner()}
            className="hidden sm:inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs font-medium bg-white text-black hover:bg-white/90 shadow-md hover:scale-[1.02] active:scale-[0.98] transition cursor-pointer whitespace-nowrap"
          >
            <span>Plan Your Journey</span>
            <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
          </button>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-white/70 hover:text-white rounded-lg hover:bg-white/10 transition"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 p-4 rounded-2xl bg-[#090e1c] border border-white/15 backdrop-blur-2xl shadow-2xl flex flex-col gap-3">
          {navLinks.map((link) => (
            <button
              key={link.target}
              onClick={() => {
                onNavigate(link.target);
                setMobileMenuOpen(false);
              }}
              className="text-left py-2 px-3 rounded-lg text-sm text-white/80 hover:text-white hover:bg-white/5 transition"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              onOpenPlanner();
              setMobileMenuOpen(false);
            }}
            className="mt-2 w-full py-2.5 rounded-full text-xs font-semibold bg-white text-black flex items-center justify-center gap-2"
          >
            <span>Plan Your Journey</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </header>
  );
};
