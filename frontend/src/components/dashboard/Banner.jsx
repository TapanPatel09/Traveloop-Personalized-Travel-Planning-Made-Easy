import React from 'react';
import { Plus, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Banner = ({ user }) => {
  const navigate = useNavigate();

  return (
    <div className="relative w-full h-[300px] sm:h-[350px] rounded-3xl overflow-hidden shadow-2xl mb-10 group animate-fade-in-up">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&q=80&w=2000')" }}
      ></div>
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 sm:p-12 z-10">
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-2 drop-shadow-md tracking-tight">
          Hello, {user?.firstName || 'Traveler'}
        </h1>
        <p className="text-lg text-white/80 mb-8 max-w-xl drop-shadow">
          Ready for your next adventure? Let's plan an unforgettable journey.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={() => navigate('/create-trip')}
            className="btn-primary flex items-center gap-2 px-6 py-3"
          >
            <Plus size={20} />
            Plan New Trip
          </button>
          <button className="bg-surface/40 hover:bg-surface/60 backdrop-blur-md border border-white/20 text-white font-medium py-3 px-6 rounded-lg shadow-lg transition-all flex items-center gap-2">
            <Search size={20} />
            Explore Destinations
          </button>
        </div>
      </div>
    </div>
  );
};

export default Banner;
