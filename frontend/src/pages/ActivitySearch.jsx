import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Search, Plus, Clock, Star } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

const ActivitySearch = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const categories = ['All', 'Culture', 'Food', 'Nature', 'Sightseeing', 'Adventure'];

  const activities = [
    {
      name: 'Fushimi Inari Shrine Hike',
      category: 'CULTURE',
      letter: 'C',
      location: 'Kyoto',
      price: 'Free',
      rating: 4.9,
      duration: '3h',
      gradient: 'from-[#E87A53] to-[#EE9B72]'
    },
    {
      name: 'Arashiyama Bamboo Grove',
      category: 'NATURE',
      letter: 'N',
      location: 'Kyoto',
      price: 'Free',
      rating: 4.8,
      duration: '2h',
      gradient: 'from-[#E57A44] to-[#F1B58F]'
    },
    {
      name: 'Tea Ceremony in Gion',
      category: 'CULTURE',
      letter: 'C',
      location: 'Kyoto',
      price: '$65',
      rating: 4.7,
      duration: '1.5h',
      gradient: 'from-[#E87A53] to-[#EE9B72]'
    },
    {
      name: 'Sushi Making Class',
      category: 'FOOD',
      letter: 'F',
      location: 'Kyoto',
      price: '$95',
      rating: 4.9,
      duration: '2.5h',
      gradient: 'from-[#D06C4D] to-[#E3A38D]'
    },
    {
      name: 'Tram 28 Ride',
      category: 'SIGHTSEEING',
      letter: 'S',
      location: 'Lisbon',
      price: '$3',
      rating: 4.6,
      duration: '1h',
      gradient: 'from-[#E57A44] to-[#EE9B72]'
    },
    {
      name: 'Pastéis de Belém Tour',
      category: 'FOOD',
      letter: 'F',
      location: 'Lisbon',
      price: '$45',
      rating: 4.8,
      duration: '2h',
      gradient: 'from-[#D06C4D] to-[#E3A38D]'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-2">
              ACTIVITY SEARCH
            </h3>
            <h1 className="text-5xl font-bold font-serif text-text-main mb-3 tracking-tight">Things to do, beautifully</h1>
            <p className="text-text-muted font-medium">Curated experiences for every kind of day.</p>
          </div>

          {/* Search Section */}
          <div className="mb-10">
            <div className="relative group max-w-4xl">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-text-muted transition-colors group-focus-within:text-primary" size={20} />
              <input 
                type="text" 
                placeholder="Tea ceremony, hiking, food tour..." 
                className="w-full bg-surface border border-transparent focus:border-primary/20 rounded-[24px] py-6 pl-16 pr-32 text-lg font-medium shadow-sm focus:outline-none transition-all"
              />
              <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-primary hover:bg-primary-hover text-white px-8 py-3.5 rounded-[20px] font-bold shadow-lg transition-all">
                Search
              </button>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-3 mt-8">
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

          {/* Activity Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activities.map((act, idx) => (
              <div key={idx} className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100 flex gap-8 items-center hover:border-primary/20 transition-all group">
                {/* Gradient Icon */}
                <div className={`w-32 h-32 rounded-[24px] bg-gradient-to-br ${act.gradient} flex items-center justify-center shrink-0 shadow-md`}>
                  <span className="text-white text-5xl font-serif font-bold opacity-90">{act.letter}</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-secondary text-[11px] font-bold tracking-widest uppercase">{act.category}</h4>
                    <div className="text-right">
                      <div className="text-lg font-serif font-bold text-text-main">{act.price}</div>
                      <div className="flex items-center gap-1 text-[11px] font-bold text-text-main justify-end">
                        <Star size={10} className="text-secondary fill-secondary" />
                        {act.rating}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-serif font-bold text-text-main mb-1 group-hover:text-primary transition-colors">{act.name}</h3>
                  <p className="text-sm text-text-muted font-medium mb-4">{act.location}</p>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2 text-xs text-text-muted font-medium">
                      <Clock size={14} />
                      {act.duration}
                    </div>
                    <button className="bg-surface-light hover:bg-[#E3DCD0] text-text-main px-5 py-2.5 rounded-full text-xs font-bold flex items-center gap-2 transition-colors">
                      <Plus size={14} /> Add to trip
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
};

export default ActivitySearch;
