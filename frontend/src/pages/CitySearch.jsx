import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Search, SlidersHorizontal, MapPin, Star } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

const CitySearch = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const categories = [
    'All', 'Beaches', 'Mountains', 'Food capitals', 'Family-friendly', 'Off the path', 'Budget-friendly'
  ];

  const popularCities = [
    {
      name: 'Kyoto',
      country: 'Japan',
      rating: 4.9,
      trips: '12k trips',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1000'
    },
    {
      name: 'Lisbon',
      country: 'Portugal',
      rating: 4.8,
      trips: '9.2k trips',
      image: 'https://images.unsplash.com/photo-1548705085-101177834f47?auto=format&fit=crop&q=80&w=1000'
    },
    {
      name: 'Marrakech',
      country: 'Morocco',
      rating: 4.7,
      trips: '7.6k trips',
      image: 'https://images.unsplash.com/photo-1597212618440-806262de4f6b?auto=format&fit=crop&q=80&w=1000'
    },
    {
      name: 'Reykjavik',
      country: 'Iceland',
      rating: 4.9,
      trips: '5.1k trips',
      image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&q=80&w=1000'
    }
  ];

  const hiddenGems = [
    { continent: 'ASIA', name: 'Hanoi', country: 'Vietnam' },
    { continent: 'AMERICAS', name: 'Oaxaca', country: 'Mexico' },
    { continent: 'EUROPE', name: 'Tbilisi', country: 'Georgia' },
    { continent: 'AFRICA', name: 'Cape Town', country: 'South Africa' }
  ];

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-2">
              CITY SEARCH
            </h3>
            <h1 className="text-5xl font-bold font-serif text-text-main mb-3 tracking-tight">Find your next horizon</h1>
            <p className="text-text-muted font-medium">Browse 240+ cities across every continent.</p>
          </div>

          {/* Search Section */}
          <div className="mb-12">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="flex-1 relative">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted" size={20} />
                <input 
                  type="text" 
                  placeholder="Search Lisbon, Kyoto, Reykjavik..." 
                  className="w-full bg-surface border border-transparent focus:border-primary/20 rounded-[20px] py-5 pl-16 pr-6 text-base font-medium shadow-sm focus:outline-none transition-all"
                />
              </div>
              <button className="bg-surface hover:bg-gray-100 px-8 py-5 rounded-[20px] shadow-sm border border-transparent flex items-center gap-3 font-bold transition-all text-text-main">
                <SlidersHorizontal size={20} />
                Filters
              </button>
              <button className="bg-primary hover:bg-primary-hover text-white px-10 py-5 rounded-[20px] shadow-lg font-bold transition-all">
                Search
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3">
              {categories.map((cat, idx) => (
                <button 
                  key={idx} 
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                    cat === 'All' 
                    ? 'bg-secondary text-white shadow-md' 
                    : 'bg-surface hover:bg-gray-100 text-text-main border border-gray-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Popular Right Now */}
          <div className="mb-16">
            <h2 className="text-3xl font-serif font-bold text-text-main mb-8">Popular right now</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {popularCities.map((city, idx) => (
                <div key={idx} className="bg-surface rounded-[24px] overflow-hidden shadow-sm border border-gray-100 group">
                  <div className="h-64 relative overflow-hidden">
                    <img 
                      src={city.image} 
                      alt={city.name} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1 text-[11px] font-bold text-text-main shadow-sm">
                      <Star size={12} className="text-secondary fill-secondary" />
                      {city.rating}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="text-2xl font-serif font-bold text-text-main mb-1">{city.name}</h3>
                        <p className="text-xs text-text-muted font-medium flex items-center gap-1">
                          <MapPin size={12} /> {city.country}
                        </p>
                      </div>
                      <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider mt-1">{city.trips}</span>
                    </div>
                    <button className="w-full bg-surface-light hover:bg-[#E3DCD0] text-text-main py-3 rounded-full text-sm font-bold transition-colors">
                      Plan a trip
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hidden Gems */}
          <div className="mb-12">
            <h2 className="text-3xl font-serif font-bold text-text-main mb-8">Hidden gems</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {hiddenGems.map((gem, idx) => (
                <div key={idx} className="bg-surface rounded-[24px] p-6 shadow-sm border border-gray-100 hover:border-primary/20 transition-all cursor-pointer">
                  <h4 className="text-secondary text-[10px] font-bold tracking-[0.2em] mb-2">{gem.continent}</h4>
                  <h3 className="text-xl font-serif font-bold text-text-main mb-1">{gem.name}</h3>
                  <p className="text-sm text-text-muted font-medium">{gem.country}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default CitySearch;
