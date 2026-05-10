import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Camera, ShieldCheck, Globe, CreditCard, LogOut, ChevronRight } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

const Profile = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState({
    reminders: true,
    alerts: true,
    inspiration: false
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-2">
              PROFILE
            </h3>
            <h1 className="text-5xl font-bold font-serif text-text-main mb-3 tracking-tight">Your account</h1>
            <p className="text-text-muted font-medium">Personal details, preferences and security.</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Identity Column */}
            <div className="lg:w-1/3">
              <div className="bg-surface rounded-[40px] p-10 shadow-sm border border-gray-100 flex flex-col items-center text-center sticky top-0">
                <div className="relative mb-6">
                  <div className="w-32 h-32 bg-secondary/20 rounded-full flex items-center justify-center text-secondary font-bold text-5xl font-serif">
                    {user.name?.charAt(0) || 'M'}
                  </div>
                  <button className="absolute bottom-1 right-1 bg-primary text-white p-2 rounded-full border-4 border-surface shadow-md hover:bg-primary-hover transition-colors">
                    <Camera size={18} />
                  </button>
                </div>
                
                <h2 className="text-3xl font-serif font-bold text-text-main mb-1">{user.name || 'Maya Tanaka'}</h2>
                <p className="text-text-muted font-medium mb-10">{user.email || 'maya@wayfare.app'}</p>

                <div className="grid grid-cols-3 gap-3 w-full">
                  <div className="bg-surface-light rounded-2xl py-4 flex flex-col items-center">
                    <span className="text-xl font-bold text-text-main">12</span>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Trips</span>
                  </div>
                  <div className="bg-surface-light rounded-2xl py-4 flex flex-col items-center">
                    <span className="text-xl font-bold text-text-main">28</span>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Cities</span>
                  </div>
                  <div className="bg-surface-light rounded-2xl py-4 flex flex-col items-center">
                    <span className="text-xl font-bold text-text-main">96</span>
                    <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">Days</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Settings Column */}
            <div className="lg:w-2/3 space-y-6">
              
              {/* Account Section */}
              <div className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100">
                <h3 className="text-2xl font-serif font-bold text-text-main mb-8">Account</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      defaultValue={user.name || 'Maya Tanaka'}
                      className="w-full bg-surface-light border border-transparent focus:border-primary/20 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 ml-1">Email</label>
                    <input 
                      type="email" 
                      defaultValue={user.email || 'maya@wayfare.app'}
                      className="w-full bg-surface-light border border-transparent focus:border-primary/20 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 ml-1">Home City</label>
                    <input 
                      type="text" 
                      defaultValue="San Francisco, CA"
                      className="w-full bg-surface-light border border-transparent focus:border-primary/20 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Preferences Section */}
              <div className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100">
                <h3 className="text-2xl font-serif font-bold text-text-main mb-8">Travel preferences</h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 ml-1">Preferred Currency</label>
                    <select className="w-full bg-surface-light border border-transparent focus:border-primary/20 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none transition-all appearance-none cursor-pointer">
                      <option>USD ($)</option>
                      <option>EUR (€)</option>
                      <option>JPY (¥)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 ml-1">Distance Unit</label>
                    <select className="w-full bg-surface-light border border-transparent focus:border-primary/20 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none transition-all appearance-none cursor-pointer">
                      <option>Kilometers</option>
                      <option>Miles</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-text-muted uppercase tracking-widest mb-2 ml-1">Default Trip Pace</label>
                    <select className="w-full bg-surface-light border border-transparent focus:border-primary/20 rounded-2xl py-4 px-6 text-sm font-bold focus:outline-none transition-all appearance-none cursor-pointer">
                      <option>Balanced</option>
                      <option>Fast-paced</option>
                      <option>Relaxed</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Notifications Section */}
              <div className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100">
                <h3 className="text-2xl font-serif font-bold text-text-main mb-8">Notifications</h3>
                <div className="space-y-4">
                  {[
                    { id: 'reminders', title: 'Trip reminders', sub: 'Pre-departure & in-trip pings' },
                    { id: 'alerts', title: 'Price alerts', sub: 'When flights drop for saved cities' },
                    { id: 'inspiration', title: 'Weekly inspiration', sub: 'One curated email per week' }
                  ].map((notif) => (
                    <div key={notif.id} className="bg-surface-light rounded-2xl p-6 flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-text-main mb-0.5">{notif.title}</h4>
                        <p className="text-[11px] text-text-muted font-medium">{notif.sub}</p>
                      </div>
                      <button 
                        onClick={() => setNotifications(prev => ({ ...prev, [notif.id]: !prev[notif.id] }))}
                        className={`w-12 h-6 rounded-full transition-all relative ${notifications[notif.id] ? 'bg-secondary shadow-inner' : 'bg-gray-200'}`}
                      >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all shadow-sm ${notifications[notif.id] ? 'right-1' : 'left-1'}`}></div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="flex flex-wrap gap-4">
                <button className="flex-1 min-w-[140px] bg-surface rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3 hover:border-primary/20 transition-all">
                  <div className="w-10 h-10 rounded-full bg-surface-light flex items-center justify-center shrink-0">
                    <ShieldCheck size={18} className="text-text-muted" />
                  </div>
                  <span className="font-bold text-sm text-text-main">Privacy</span>
                </button>
                <button className="flex-1 min-w-[140px] bg-surface rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3 hover:border-primary/20 transition-all">
                  <div className="w-10 h-10 rounded-full bg-surface-light flex items-center justify-center shrink-0">
                    <Globe size={18} className="text-text-muted" />
                  </div>
                  <span className="font-bold text-sm text-text-main">Language</span>
                </button>
                <button className="flex-1 min-w-[140px] bg-surface rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-3 hover:border-primary/20 transition-all">
                  <div className="w-10 h-10 rounded-full bg-surface-light flex items-center justify-center shrink-0">
                    <CreditCard size={18} className="text-text-muted" />
                  </div>
                  <span className="font-bold text-sm text-text-main">Billing</span>
                </button>
              </div>

              {/* Sign Out */}
              <button 
                onClick={handleLogout}
                className="w-full sm:w-auto border border-red-200 hover:bg-red-50 text-red-500 px-6 py-3 rounded-full font-bold flex items-center justify-center gap-2 transition-all"
              >
                <LogOut size={18} />
                Sign out
              </button>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;
