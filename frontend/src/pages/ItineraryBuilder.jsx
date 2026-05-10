import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Plus, Search, Sparkles, Camera, Coffee, Utensils, BaggageClaim, Landmark, Clock } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

const ItineraryBuilder = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const days = [
    {
      id: 1,
      date: 'APR 04',
      title: 'Arrival & Gion Stroll',
      activities: [
        { name: 'Check in at Ryokan Yoshida-Sanso', time: '14:00', duration: '1h', icon: Coffee, bg: 'bg-[#FBE8E0]', color: 'text-[#D06C4D]' },
        { name: 'Walk through Higashiyama district', time: '16:30', duration: '2h', icon: Camera, bg: 'bg-[#E0F2F1]', color: 'text-[#0A8785]' },
        { name: 'Kaiseki dinner at Kikunoi', time: '19:00', duration: '2.5h', icon: Utensils, bg: 'bg-[#FBE8E0]', color: 'text-[#D06C4D]' },
      ]
    },
    {
      id: 2,
      date: 'APR 05',
      title: 'Temples & Bamboo',
      activities: [
        { name: 'Sunrise at Fushimi Inari', time: '07:00', duration: '3h', icon: Camera, bg: 'bg-[#E0F2F1]', color: 'text-[#0A8785]' },
        { name: 'Lunch — Nishiki Market', time: '11:30', duration: '1.5h', icon: Utensils, bg: 'bg-[#FBE8E0]', color: 'text-[#D06C4D]' },
        { name: 'Arashiyama Bamboo Grove', time: '14:00', duration: '2h', icon: Camera, bg: 'bg-[#E0F2F1]', color: 'text-[#0A8785]' },
        { name: 'Tenryu-ji Temple gardens', time: '17:00', duration: '1.5h', icon: Landmark, bg: 'bg-[#E5F1EB]', color: 'text-[#207255]' },
      ]
    },
    {
      id: 3,
      date: 'APR 06',
      title: 'Tea & Tradition',
      activities: [
        { name: 'Tea ceremony in Gion', time: '10:00', duration: '1.5h', icon: Landmark, bg: 'bg-[#E5F1EB]', color: 'text-[#207255]' },
        { name: 'Sushi making class', time: '13:00', duration: '2.5h', icon: Utensils, bg: 'bg-[#FBE8E0]', color: 'text-[#D06C4D]' },
        { name: 'Pontocho Alley dinner', time: '19:30', duration: '2h', icon: Utensils, bg: 'bg-[#FBE8E0]', color: 'text-[#D06C4D]' },
      ]
    }
  ];

  const suggestions = [
    { name: 'Fushimi Inari Shrine Hike', duration: '3h', price: 'Free', icon: Camera },
    { name: 'Arashiyama Bamboo Grove', duration: '2h', price: 'Free', icon: Camera },
    { name: 'Tea Ceremony in Gion', duration: '1.5h', price: '$65', icon: Camera },
    { name: 'Sushi Making Class', duration: '2.5h', price: '$95', icon: Camera },
    { name: 'Tram 28 Ride', duration: '1h', price: '$3', icon: Camera },
  ];

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-2">
              ITINERARY BUILDER
            </h3>
            <h1 className="text-5xl font-bold font-serif text-text-main mb-3 tracking-tight">Drag, drop, daydream</h1>
            <p className="text-text-muted font-medium">Compose your days. We'll handle the timing.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* Timeline Column */}
            <div className="flex-[2] flex flex-col gap-8">
              {days.map((day) => (
                <div key={day.id} className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h4 className="text-secondary text-xs font-bold uppercase tracking-widest mb-1">
                        DAY {day.id} · {day.date}
                      </h4>
                      <h2 className="text-3xl font-serif font-bold text-text-main">{day.title}</h2>
                    </div>
                    <button className="bg-surface-light hover:bg-gray-200 text-text-main px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 transition-colors">
                      <Plus size={16} /> Add
                    </button>
                  </div>

                  <div className="space-y-3">
                    {day.activities.map((activity, idx) => (
                      <div key={idx} className="flex items-center justify-between p-4 bg-surface-light/30 rounded-2xl border border-transparent hover:border-gray-200 transition-all group">
                        <div className="flex items-center gap-5">
                          <div className={`w-10 h-10 rounded-full ${activity.bg} flex items-center justify-center shrink-0`}>
                            <activity.icon size={18} className={activity.color} />
                          </div>
                          <div>
                            <h4 className="text-base font-bold text-text-main font-serif">{activity.name}</h4>
                            <div className="flex items-center gap-3 text-xs text-text-muted font-medium mt-0.5">
                              <span className="flex items-center gap-1"><Clock size={12} /> {activity.time}</span>
                              <span className="flex items-center gap-1"><Clock size={12} /> {activity.duration}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
              
              <button className="w-full py-6 border-2 border-dashed border-gray-200 rounded-[32px] flex items-center justify-center gap-2 text-text-muted font-bold hover:bg-surface-light transition-all">
                <Plus size={20} /> Add another day
              </button>
            </div>

            {/* Suggestions Column */}
            <div className="flex-1 space-y-6">
              {/* Orange Suggestions Banner */}
              <div className="bg-gradient-to-br from-[#E87A53] to-[#EE9B72] rounded-[32px] p-8 text-white shadow-lg">
                <Sparkles className="mb-4 text-white/80" size={28} />
                <h2 className="text-2xl font-serif font-bold mb-2">Suggestions</h2>
                <p className="text-white/80 text-sm font-medium">Tap to drop into your day.</p>
              </div>

              {/* Search Card */}
              <div className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100">
                <div className="relative mb-8">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search activities" 
                    className="w-full bg-surface-light border border-transparent focus:border-primary/20 rounded-2xl py-3.5 pl-12 pr-4 text-sm font-medium focus:outline-none transition-all"
                  />
                </div>

                <div className="space-y-6">
                  {suggestions.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-10 h-10 rounded-full bg-surface-light flex items-center justify-center shrink-0 group-hover:bg-gray-200 transition-colors">
                        <item.icon size={18} className="text-text-muted" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-text-main group-hover:text-primary transition-colors">{item.name}</h4>
                        <p className="text-xs text-text-muted font-medium mt-0.5">{item.duration} · {item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default ItineraryBuilder;
