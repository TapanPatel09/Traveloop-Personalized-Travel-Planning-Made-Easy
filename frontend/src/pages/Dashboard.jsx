import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { PlaneTakeoff, Plus, MapPin, Calendar, Users, Star, ArrowUpRight, Sparkles } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchTrips = async () => {
      if (!user) return;
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const response = await axios.get('http://localhost:5000/api/trips', config);
        setTrips(response.data);
      } catch (error) {
        console.error('Error fetching trips:', error);
        toast.error('Failed to load your trips');
      } finally {
        setLoading(false);
      }
    };
    fetchTrips();
  }, [user]);

  if (!user) return null;

  const upcomingTrips = trips.filter(trip => trip.status === 'upcoming' || trip.status === 'ongoing');
  const nextTrip = upcomingTrips.length > 0 ? upcomingTrips[0] : null;

  // Calculate days until next trip
  let daysUntil = null;
  if (nextTrip && nextTrip.startDate) {
    const diffTime = Math.abs(new Date(nextTrip.startDate) - new Date());
    daysUntil = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }

  // Dummy trending destinations matching the screenshot
  const trending = [
    { name: 'Kyoto', country: 'Japan', rating: '4.9', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80' },
    { name: 'Lisbon', country: 'Portugal', rating: '4.8', image: 'https://images.unsplash.com/photo-1548707309-dcebe61ee8ce?w=800&q=80' },
    { name: 'Marrakech', country: 'Morocco', rating: '4.7', image: 'https://images.unsplash.com/photo-1539020140153-e479b8c22e70?w=800&q=80' },
    { name: 'Reykjavik', country: 'Iceland', rating: '4.9', image: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=800&q=80' },
  ];

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        
        {/* Header Area */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-2">
              WELCOME BACK, {user?.firstName || 'TRAVELER'}
            </h3>
            <h1 className="text-5xl font-bold font-serif text-text-main mb-3 tracking-tight">Where to next?</h1>
            <p className="text-text-muted font-medium">Your dashboard for dreaming, planning, and packing.</p>
          </div>
          <Link to="/create-trip" className="bg-primary hover:bg-primary-hover text-white flex items-center gap-2 px-5 py-2.5 rounded-full font-medium shadow-md transition-colors">
            <Plus size={18} />
            New trip
          </Link>
        </div>

        {/* Hero Banner (Next Trip) */}
        {nextTrip ? (
          <div className="w-full h-[280px] rounded-[32px] overflow-hidden relative mb-8 shadow-lg group">
            <img 
              src={nextTrip.coverPhoto || "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=2000"} 
              alt={nextTrip.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="self-start bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold px-4 py-1.5 rounded-full flex items-center gap-2">
                <Sparkles size={14} className="text-secondary" />
                Next adventure in {daysUntil} days
              </div>
              
              <div className="flex justify-between items-end">
                <div className="text-white">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">{nextTrip.name}</h2>
                  <div className="flex items-center gap-6 text-sm font-medium opacity-90">
                    <div className="flex items-center gap-1.5"><MapPin size={16} /> {nextTrip.destinations?.[0]?.city || 'Multiple Destinations'}</div>
                    <div className="flex items-center gap-1.5"><Calendar size={16} /> {new Date(nextTrip.startDate).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})} - {new Date(nextTrip.endDate).toLocaleDateString('en-US', {month: 'short', day: 'numeric'})}</div>
                    <div className="flex items-center gap-1.5"><Users size={16} /> 2 travelers</div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Link to={`/trips/${nextTrip._id || nextTrip.id}`} className="bg-secondary hover:bg-orange-500 text-white px-6 py-2.5 rounded-full font-semibold transition-colors shadow-lg">
                    Open itinerary
                  </Link>
                  <Link to="/budget" className="bg-black/40 hover:bg-black/60 backdrop-blur-md text-white border border-white/20 px-6 py-2.5 rounded-full font-semibold transition-colors">
                    Budget
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="w-full h-[280px] rounded-[32px] overflow-hidden relative mb-8 shadow-lg group">
            <img 
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=2000" 
              alt="Plan your next adventure" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
            
            <div className="absolute inset-0 p-8 flex flex-col justify-between">
              <div className="self-start bg-white/20 backdrop-blur-md border border-white/30 text-white text-xs font-semibold px-4 py-1.5 rounded-full flex items-center gap-2">
                <Sparkles size={14} className="text-secondary" />
                Ready to explore?
              </div>
              
              <div className="flex justify-between items-end">
                <div className="text-white">
                  <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4">Your Next Great Adventure</h2>
                  <div className="flex items-center gap-6 text-sm font-medium opacity-90">
                    <div className="flex items-center gap-1.5"><MapPin size={16} /> Anywhere in the world</div>
                    <div className="flex items-center gap-1.5"><Calendar size={16} /> Dates flexible</div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Link to="/ItineraryView" className="bg-secondary hover:bg-orange-500 text-white px-6 py-2.5 rounded-full font-semibold transition-colors shadow-lg">
                    Open itinerary
                  </Link>
                  <Link to="/budget" className="bg-black/40 hover:bg-black/60 backdrop-blur-md text-white border border-white/20 px-6 py-2.5 rounded-full font-semibold transition-colors">
                    Budget
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-12">
          <div className="bg-surface rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-3">ACTIVE TRIPS</span>
            <div className="text-3xl font-serif font-bold text-text-main mb-1">{upcomingTrips.length}</div>
            <span className="text-xs text-text-muted font-medium">{upcomingTrips.length} upcoming</span>
          </div>
          <div className="bg-surface rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-3">DAYS UNTIL {nextTrip?.destinations?.[0]?.city?.toUpperCase() || 'NEXT TRIP'}</span>
            <div className="text-3xl font-serif font-bold text-primary mb-1">{daysUntil || 0}</div>
            <span className="text-xs text-text-muted font-medium">{nextTrip ? new Date(nextTrip.startDate).toLocaleDateString('en-US', {month: 'short', day: '2-digit'}) + ' departure' : 'No trips planned'}</span>
          </div>
          <div className="bg-surface rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-3">TOTAL BUDGET</span>
            <div className="text-3xl font-serif font-bold text-text-main mb-1">$12,600</div>
            <span className="text-xs text-text-muted font-medium">Across all trips</span>
          </div>
          <div className="bg-surface rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-widest mb-3">CITIES SAVED</span>
            <div className="text-3xl font-serif font-bold text-text-main mb-1">18</div>
            <span className="text-xs text-text-muted font-medium">On your wishlist</span>
          </div>
        </div>

        {/* Your Trips Section */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-serif font-bold text-text-main">Your trips</h2>
            <Link to="/trips" className="text-secondary hover:text-orange-500 font-semibold text-sm flex items-center gap-1 transition-colors">
              View all <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trips.slice(0, 3).map((trip) => {
              const start = new Date(trip.startDate);
              const end = new Date(trip.endDate);
              const duration = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24));
              
              return (
                <Link key={trip._id} to={`/trips/${trip._id}`} className="bg-surface rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all group block">
                  <div className="h-48 relative overflow-hidden">
                    <img src={trip.coverPhoto || "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800"} alt={trip.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4">
                      <span className="bg-white/90 backdrop-blur-sm text-text-main text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        {trip.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <p className="text-text-muted text-xs font-medium mb-1">{trip.destinations?.[0]?.city || 'Multiple Destinations'}</p>
                    <h3 className="text-lg font-bold font-serif text-text-main mb-4 group-hover:text-primary transition-colors">{trip.name}</h3>
                    <div className="flex justify-between items-center text-xs text-text-muted font-medium border-t border-gray-100 pt-4">
                      <span>{start.toLocaleDateString('en-US', {month: 'short', day: '2-digit'})} - {end.toLocaleDateString('en-US', {month: 'short', day: '2-digit'})}</span>
                      <span>{duration} days</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Trending Destinations */}
        <div className="mb-8">
          <div className="flex justify-between items-end mb-6">
            <h2 className="text-2xl font-serif font-bold text-text-main">Trending destinations</h2>
            <Link to="#" className="text-secondary hover:text-orange-500 font-semibold text-sm flex items-center gap-1 transition-colors">
              Explore all <ArrowUpRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {trending.map((dest, i) => (
              <Link key={i} to="#" className="relative h-40 md:h-48 rounded-2xl overflow-hidden group shadow-sm">
                <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <div>
                    <h3 className="text-white font-bold font-serif text-lg leading-tight">{dest.name}</h3>
                    <p className="text-white/70 text-xs font-medium">{dest.country}</p>
                  </div>
                  <div className="flex items-center gap-1 text-white text-xs font-bold">
                    <Star size={12} className="text-secondary fill-secondary" />
                    {dest.rating}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default Dashboard;
