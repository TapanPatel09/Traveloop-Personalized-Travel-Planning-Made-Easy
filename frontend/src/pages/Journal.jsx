import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FileEdit, MapPin, Heart, Edit3 } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

const Journal = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const entries = [
    {
      date: 'APR 05',
      location: 'Kyoto, Fushimi',
      title: 'Sunrise at the orange gates',
      content: 'We left the ryokan at 5:30am. The mountain was almost ours alone — just one elderly couple ahead and the soft echo of crows. Each torii felt like a chapter.'
    },
    {
      date: 'APR 06',
      location: 'Gion',
      title: 'Tea, slowly',
      content: 'I expected ritual; I got presence. The host bowed twice before pouring. We sat in silence for what felt like an hour and was, in fact, eight minutes.'
    },
    {
      date: 'APR 07',
      location: 'Arashiyama',
      title: 'A bamboo cathedral',
      content: 'Wind sounds different here. Higher. The grove is quieter than the photos let on — even the camera shutters are reverent.'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-2">
                JOURNAL
              </h3>
              <h1 className="text-5xl font-bold font-serif text-text-main mb-3 tracking-tight">Notes from the road</h1>
              <p className="text-text-muted font-medium">Capture the small, perfect moments.</p>
            </div>
            <button className="bg-primary hover:bg-primary-hover text-white px-6 py-3 rounded-full font-bold flex items-center gap-2 shadow-lg transition-all">
              <FileEdit size={18} />
              New entry
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            
            {/* Journal Column */}
            <div className="flex-[2] space-y-8">
              {entries.map((entry, idx) => (
                <div key={idx} className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-secondary text-sm font-bold tracking-wider">{entry.date}</span>
                    <div className="flex items-center gap-1.5 text-xs text-text-muted font-medium">
                      <MapPin size={14} />
                      {entry.location}
                    </div>
                  </div>
                  <h2 className="text-3xl font-serif font-bold text-text-main mb-4">{entry.title}</h2>
                  <p className="text-text-muted text-lg leading-relaxed mb-8">
                    {entry.content}
                  </p>
                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-1.5 text-xs font-bold text-text-muted hover:text-secondary transition-colors">
                      <Heart size={14} /> Loved
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-bold text-text-muted hover:text-primary transition-colors">
                      <Edit3 size={14} /> Edit
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Sidebar */}
            <div className="flex-1 space-y-6">
              {/* This Trip Card */}
              <div className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100">
                <h3 className="text-xl font-serif font-bold text-text-main mb-6">This trip</h3>
                <div className="grid grid-cols-3 gap-3">
                  <div className="bg-surface-light rounded-2xl p-4 text-center">
                    <div className="text-2xl font-bold text-text-main">7</div>
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Entries</div>
                  </div>
                  <div className="bg-surface-light rounded-2xl p-4 text-center">
                    <div className="text-2xl font-bold text-text-main">8</div>
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Days</div>
                  </div>
                  <div className="bg-surface-light rounded-2xl p-4 text-center">
                    <div className="text-2xl font-bold text-text-main">124</div>
                    <div className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Photos</div>
                  </div>
                </div>
              </div>

              {/* Daily Prompt Card */}
              <div className="bg-primary rounded-[32px] p-8 text-white shadow-lg">
                <h3 className="text-xl font-serif font-bold mb-4">Daily prompt</h3>
                <p className="text-white/80 italic leading-relaxed">
                  "What surprised you today? Describe it in three sentences."
                </p>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Journal;
