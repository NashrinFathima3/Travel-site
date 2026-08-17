export interface Destination {
  id: string;
  name: string;
  tagline: string;
  description: string;
  country: string;
  airportCode: string;
  flightDuration: string;
  temperature: string;
  bestSeason: string;
  heroImage: string;
  thumbnail: string;
  highlights: string[];
  vibe: string;
}

export interface JourneyStep {
  step: string;
  title: string;
  description: string;
}

export interface FeatureBlock {
  title: string;
  description: string;
}

export type FlightStage = 'CABIN' | 'FORWARD' | 'CLOUDS' | 'ARRIVAL';

export interface FlightStatus {
  altitude: number; // in feet (e.g. 38,000 down to 1,200)
  speed: number; // in knots
  stage: FlightStage;
  destination: string;
  progress: number; // 0 to 1
}

export const DESTINATIONS_DATA: Destination[] = [
  {
    id: 'paris',
    name: 'PARIS',
    tagline: 'The city of timeless beauty, art and unforgettable moments.',
    description:
      'Wander beneath the golden glow of the Eiffel Tower, stroll through historic Montmartre, and savor world-class culinary mastery along the serene banks of the Seine.',
    country: 'France',
    airportCode: 'CDG',
    flightDuration: '7h 45m',
    temperature: '21°C',
    bestSeason: 'Spring & Autumn',
    heroImage: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=1600&auto=format&fit=crop&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800&auto=format&fit=crop&q=80',
    highlights: ['Eiffel Tower at Twilight', 'Louvre Private Evening', 'Seine River Cruise', 'Le Marais Architecture'],
    vibe: 'Romantic, Timeless, Refined',
  },
  {
    id: 'dubai',
    name: 'DUBAI',
    tagline: 'A city where futuristic experiences meet timeless luxury.',
    description:
      'Gaze over a skyline forged of architectural ambition, embark on dune adventures across glowing deserts, and experience ultra-refined beachfront serenity.',
    country: 'United Arab Emirates',
    airportCode: 'DXB',
    flightDuration: '12h 20m',
    temperature: '31°C',
    bestSeason: 'November – April',
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&auto=format&fit=crop&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&auto=format&fit=crop&q=80',
    highlights: ['Burj Khalifa Sky Lounge', 'Private Desert Stargazing', 'Palm Jumeirah Retreats', 'Museum of the Future'],
    vibe: 'Futuristic, Opulent, Vibrant',
  },
  {
    id: 'tokyo',
    name: 'TOKYO',
    tagline: 'A vibrant journey through tradition, technology and culture.',
    description:
      'Witness centuries-old Shinto shrines nestled beside neon-lit skyscraper districts, culinary artistry across Michelin-starred alleyways, and unmatched hospitality.',
    country: 'Japan',
    airportCode: 'HND',
    flightDuration: '11h 10m',
    temperature: '19°C',
    bestSeason: 'Spring & Autumn',
    heroImage: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=1600&auto=format&fit=crop&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&auto=format&fit=crop&q=80',
    highlights: ['Ginza Evening Walk', 'Meiji Shrine Tranquility', 'Shibuya Sky Deck', 'Tsukiji Epicurean Tour'],
    vibe: 'Dynamic, Cultured, Precise',
  },
  {
    id: 'maldives',
    name: 'MALDIVES',
    tagline: 'Escape to crystal-clear waters and unforgettable island moments.',
    description:
      'Float above luminous turquoise atolls in a private overwater pavilion, swim with manta rays along coral reefs, and disconnect into pure oceanic tranquility.',
    country: 'Republic of Maldives',
    airportCode: 'MLE',
    flightDuration: '14h 50m',
    temperature: '29°C',
    bestSeason: 'December – April',
    heroImage: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=1600&auto=format&fit=crop&q=85',
    thumbnail: 'https://images.unsplash.com/photo-1573843981267-be1999ff37cd?w=800&auto=format&fit=crop&q=80',
    highlights: ['Overwater Villa Sunset', 'Private Sandbank Dining', 'Bioluminescent Beach Walk', 'Reef Safari'],
    vibe: 'Serene, Idyllic, Pristine',
  },
];
