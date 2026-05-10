import React from 'react';
import { Star, MapPin } from 'lucide-react';

const destinations = [
  {
    id: 1,
    name: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    category: 'Romantic'
  },
  {
    id: 2,
    name: 'Kyoto, Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800',
    rating: 4.8,
    category: 'Cultural'
  },
  {
    id: 3,
    name: 'Banff, Canada',
    image: 'https://images.unsplash.com/photo-1643104897073-bfa97947c94f?auto=format&fit=crop&q=80&w=800',
    rating: 4.9,
    category: 'Adventure'
  },
  {
    id: 4,
    name: 'Amalfi Coast, Italy',
    image: 'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=800',
    rating: 4.7,
    category: 'Sightseeing'
  }
];

const DestinationRecommendations = () => {
  return (
    <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
      <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">Recommended for you</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {destinations.map((dest) => (
          <div key={dest.id} className="group relative rounded-2xl overflow-hidden cursor-pointer h-[250px] shadow-lg border border-white/5">
            <img
              src={dest.image}
              alt={dest.name}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>

            <div className="absolute inset-0 p-4 sm:p-5 flex flex-col justify-end">
              <span className="bg-white/20 backdrop-blur-md px-2 py-1 rounded text-[10px] sm:text-xs font-semibold text-white w-max mb-2">
                {dest.category}
              </span>
              <h3 className="text-lg font-bold text-white leading-tight mb-1">{dest.name}</h3>
              <div className="flex items-center justify-between mt-1">
                <div className="flex items-center gap-1 text-text-muted text-xs">
                  <MapPin size={12} />
                  <span>Explore</span>
                </div>
                <div className="flex items-center gap-1 text-yellow-400 text-xs font-medium">
                  <Star size={12} className="fill-yellow-400" />
                  {dest.rating}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DestinationRecommendations;
