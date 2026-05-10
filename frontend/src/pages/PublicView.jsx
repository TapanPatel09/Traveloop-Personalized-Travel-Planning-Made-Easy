import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Copy, MapPin, Calendar, Users, Heart, Compass, ArrowLeft } from 'lucide-react';

const PublicView = () => {
  const navigate = useNavigate();
  const days = [
    {
      id: 1,
      date: 'APR 04',
      title: 'Arrival & Gion Stroll',
      activities: [
        { time: '14:00', name: 'Check in at Ryokan Yoshida-Sanso', duration: '1h' },
        { time: '16:30', name: 'Walk through Higashiyama district', duration: '2h' },
        { time: '19:00', name: 'Kaiseki dinner at Kikunoi', duration: '2.5h' },
      ]
    },
    {
      id: 2,
      date: 'APR 05',
      title: 'Temples & Bamboo',
      activities: [
        { time: '07:00', name: 'Sunrise at Fushimi Inari', duration: '3h' },
        { time: '11:30', name: 'Lunch — Nishiki Market', duration: '1.5h' },
        { time: '14:00', name: 'Arashiyama Bamboo Grove', duration: '2h' },
        { time: '17:00', name: 'Tenryu-ji Temple gardens', duration: '1.5h' },
      ]
    },
    {
      id: 3,
      date: 'APR 06',
      title: 'Tea & Tradition',
      activities: [
        { time: '10:00', name: 'Tea ceremony in Gion', duration: '1.5h' },
        { time: '13:00', name: 'Sushi making class', duration: '2.5h' },
        { time: '19:30', name: 'Pontocho Alley dinner', duration: '2h' },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-text-main font-sans pb-20">
      {/* Top Nav */}
      <nav className="bg-background/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors group"
            >
              <ArrowLeft size={20} className="text-text-muted group-hover:text-text-main" />
            </button>
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                <Compass className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight">Wayfare</span>
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 bg-surface hover:bg-gray-100 px-4 py-2 rounded-full text-sm font-bold border border-gray-200 transition-colors">
              <Copy size={16} /> Copy link
            </button>
            <button className="bg-secondary hover:bg-orange-500 text-white px-5 py-2 rounded-full text-sm font-bold shadow-md transition-colors">
              Plan your own
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 pt-12">
        {/* Header */}
        <div className="mb-10">
          <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-3">
            PUBLIC ITINERARY
          </h3>
          <h1 className="text-6xl font-bold font-serif text-text-main mb-6 tracking-tight">Cherry Blossom Wander</h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-text-muted font-medium">
            <span className="flex items-center gap-2"><MapPin size={16} /> Kyoto, Japan</span>
            <span className="flex items-center gap-2"><Calendar size={16} /> Apr 01 — Apr 12</span>
            <span className="flex items-center gap-2"><Users size={16} /> by Maya Tanaka</span>
          </div>
        </div>

        {/* Hero Image */}
        <div className="h-[450px] rounded-[40px] overflow-hidden mb-10 shadow-lg">
          <img 
            src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=1500" 
            alt="Kyoto Cherry Blossoms" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Author Card */}
        <div className="bg-surface rounded-3xl p-6 shadow-sm border border-gray-100 flex justify-between items-center mb-16">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center text-secondary font-bold text-xl">
              M
            </div>
            <div>
              <h4 className="font-bold text-text-main">Maya Tanaka</h4>
              <p className="text-xs text-text-muted font-medium">Has shared 12 trips · 4.9 rating</p>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-surface-light hover:bg-[#E3DCD0] px-5 py-2.5 rounded-full text-sm font-bold transition-colors">
            <Heart size={16} className="text-text-muted" /> Save
          </button>
        </div>

        {/* Content */}
        <div className="mb-16">
          <h2 className="text-3xl font-serif font-bold text-text-main mb-8">The plan, day by day</h2>
          
          <div className="space-y-8">
            {days.map((day) => (
              <div key={day.id} className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100">
                <div className="mb-6">
                  <h4 className="text-secondary text-xs font-bold uppercase tracking-widest mb-1">
                    DAY {day.id} · {day.date}
                  </h4>
                  <h2 className="text-2xl font-serif font-bold text-text-main">{day.title}</h2>
                </div>

                <div className="space-y-4">
                  {day.activities.map((act, idx) => (
                    <div key={idx} className="flex items-center justify-between py-4 border-b border-gray-50 last:border-0">
                      <div className="flex items-center gap-6">
                        <span className="text-secondary text-sm font-bold w-12">{act.time}</span>
                        <span className="text-base font-bold text-text-main font-serif">{act.name}</span>
                      </div>
                      <span className="text-xs text-text-muted font-medium">{act.duration}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-primary rounded-[40px] p-16 text-center text-white shadow-xl">
          <h2 className="text-4xl font-serif font-bold mb-4">Start your own version</h2>
          <p className="text-white/80 text-lg font-medium mb-10 max-w-lg mx-auto">
            Use this trip as a template and personalize every day.
          </p>
          <button className="bg-secondary hover:bg-orange-500 text-white px-10 py-4 rounded-full text-lg font-bold shadow-lg transition-all transform hover:scale-105">
            Plan a trip
          </button>
        </div>

      </main>
    </div>
  );
};

export default PublicView;
