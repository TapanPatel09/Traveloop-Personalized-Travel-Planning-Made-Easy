import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { PlaneTakeoff, MapPin, Calendar as CalendarIcon, Users, Edit2, Share2, ArrowUpRight, Camera, Coffee, Utensils, BaggageClaim, Landmark } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

// Utility to pick a random icon and color for activities based on index
const getActivityStyle = (index) => {
  const styles = [
    { icon: BaggageClaim, bg: 'bg-[#FBE8E0]', text: 'text-[#D06C4D]' },
    { icon: Camera, bg: 'bg-[#E0F2F1]', text: 'text-[#0A8785]' },
    { icon: Utensils, bg: 'bg-[#FBE8E0]', text: 'text-[#D06C4D]' },
    { icon: Landmark, bg: 'bg-[#E5F1EB]', text: 'text-[#207255]' },
    { icon: Coffee, bg: 'bg-[#FBE8E0]', text: 'text-[#D06C4D]' },
  ];
  return styles[index % styles.length];
};

const ItineraryView = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!id) {
      // Provide dummy data to showcase the design for the /ItineraryView route
      setTrip({
        name: "Cherry Blossom Wander",
        coverPhoto: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=2000",
        startDate: new Date().setHours(0, 0, 0, 0), // today
        endDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000), // + 7 days
        destinations: [
          {
            city: "Arrival & Gion Stroll",
            activities: [
              { name: "Check in at Ryokan Yoshida-Sanso", time: "14:00", cost: null },
              { name: "Walk through Higashiyama district", time: "16:30", cost: null },
              { name: "Kaiseki dinner at Kikunoi", time: "19:00", cost: null },
            ]
          },
          {
            city: "Temples & Bamboo",
            activities: [
              { name: "Sunrise at Fushimi Inari", time: "07:00", cost: null },
              { name: "Lunch — Nishiki Market", time: "11:30", cost: null },
              { name: "Arashiyama Bamboo Grove", time: "14:00", cost: null },
              { name: "Tenryu-ji Temple gardens", time: "17:00", cost: null },
            ]
          },
          {
            city: "Tea & Tradition",
            activities: [
              { name: "Tea ceremony in Gion", time: "10:00", cost: null },
              { name: "Sushi making class", time: "13:00", cost: null },
              { name: "Pontocho Alley dinner", time: "19:30", cost: null },
            ]
          }
        ]
      });
      setLoading(false);
      return;
    }

    const fetchTrip = async () => {
      try {
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
        const response = await axios.get(`http://localhost:5000/api/trips/${id}`, config);
        setTrip(response.data);
      } catch (error) {
        console.error('Error fetching trip:', error);
        toast.error('Failed to load trip details');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [id, user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex text-text-main font-sans">
        <Sidebar />
        <main className="flex-1 flex justify-center items-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </main>
      </div>
    );
  }

  if (!trip) return null;

  const start = new Date(trip.startDate);
  const end = new Date(trip.endDate);
  const duration = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)) || 1;

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />

      <main className="flex-1 p-6 lg:p-10 overflow-y-auto h-screen">

        {/* Top Banner */}
        <div className="w-full h-[240px] rounded-[32px] overflow-hidden relative mb-8 shadow-md">
          <img
            src={trip.coverPhoto || "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=2000"}
            alt={trip.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10"></div>

          <div className="absolute inset-0 p-8 flex flex-col justify-between">
            <div className="text-secondary font-bold text-xs tracking-widest uppercase shadow-sm">
              ITINERARY
            </div>

            <div className="flex justify-between items-end">
              <div className="text-white">
                <h1 className="text-4xl md:text-5xl font-serif font-bold mb-3">{trip.name}</h1>
                <div className="flex items-center gap-6 text-sm font-medium opacity-90">
                  <div className="flex items-center gap-1.5"><MapPin size={16} /> {trip.destinations?.[0]?.city || 'Multiple Destinations'}</div>
                  <div className="flex items-center gap-1.5"><CalendarIcon size={16} /> {start.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })} - {end.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}</div>
                  <div className="flex items-center gap-1.5"><Users size={16} /> 2 travelers</div>
                </div>
              </div>

              <div className="flex gap-3">
                <Link to={`/trips/${trip._id || trip.id}/edit`} className="bg-black/30 hover:bg-black/50 backdrop-blur-md text-white border border-white/20 px-5 py-2.5 rounded-full font-semibold transition-colors flex items-center gap-2 shadow-lg">
                  <Edit2 size={16} />
                  Edit
                </Link>
                <button className="bg-secondary hover:bg-orange-500 text-white px-5 py-2.5 rounded-full font-semibold shadow-lg transition-colors flex items-center gap-2">
                  <Share2 size={16} />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">

          {/* Left Column: Timeline */}
          <div className="flex-[2] flex flex-col gap-6">
            {trip.destinations?.map((dest, index) => {
              // Create a dummy date for the display
              const destDate = dest.startDate ? new Date(dest.startDate) : new Date(start.getTime() + (index * 24 * 60 * 60 * 1000));

              return (
                <div key={index} className="bg-surface rounded-[24px] p-8 shadow-sm border border-gray-100">
                  {/* Card Header */}
                  <div className="flex justify-between items-baseline mb-6">
                    <div>
                      <h4 className="text-secondary text-[11px] font-bold uppercase tracking-widest mb-1">
                        DAY {index + 1} · {destDate.toLocaleDateString('en-US', { month: 'short', day: '2-digit' })}
                      </h4>
                      <h2 className="text-2xl font-serif font-bold text-text-main">
                        {dest.city}
                      </h2>
                    </div>
                    <span className="text-xs text-text-muted font-medium">{dest.activities?.length || 0} stops</span>
                  </div>

                  {/* Timeline */}
                  {dest.activities && dest.activities.length > 0 ? (
                    <div className="relative pl-6">
                      {/* Vertical dashed line */}
                      <div className="absolute left-[15px] top-4 bottom-4 w-px border-l border-dashed border-gray-300"></div>

                      <div className="space-y-8">
                        {dest.activities.map((activity, actIndex) => {
                          const StyleConfig = getActivityStyle(actIndex);
                          const Icon = StyleConfig.icon;

                          return (
                            <div key={actIndex} className="relative z-10 flex gap-6">
                              {/* Icon */}
                              <div className={`w-8 h-8 rounded-full ${StyleConfig.bg} flex items-center justify-center shrink-0 -ml-[23px] outline outline-8 outline-surface`}>
                                <Icon size={14} className={StyleConfig.text} />
                              </div>

                              {/* Content */}
                              <div className="-mt-1.5">
                                <h3 className="text-lg font-serif font-bold text-text-main mb-1.5">{activity.name}</h3>
                                <div className="flex items-center gap-3 text-xs text-text-muted font-medium">
                                  {activity.time && <span>{activity.time}</span>}
                                  {activity.time && activity.cost && <span>·</span>}
                                  {activity.cost && <span>${activity.cost}</span>}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="py-6 flex items-center justify-center border-2 border-dashed border-gray-100 rounded-xl">
                      <p className="text-text-muted text-sm font-medium">No activities planned for this day.</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Column: Trip at a glance */}
          <div className="w-full lg:w-80 shrink-0">
            <div className="bg-surface rounded-[24px] p-8 shadow-sm border border-gray-100 sticky top-8">
              <h2 className="text-xl font-serif font-bold text-text-main mb-6">Trip at a glance</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                  <span className="text-sm text-text-muted font-medium">Duration</span>
                  <span className="text-sm font-bold text-text-main">{duration} days</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                  <span className="text-sm text-text-muted font-medium">Travelers</span>
                  <span className="text-sm font-bold text-text-main">2</span>
                </div>
                <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                  <span className="text-sm text-text-muted font-medium">Budget</span>
                  <span className="text-sm font-bold text-text-main">$4,200</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-muted font-medium">Spent</span>
                  <span className="text-sm font-bold text-text-main">$1,850</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Link to="/budget" className="bg-surface-light hover:bg-[#E3DCD0] text-text-main text-xs font-bold py-2.5 rounded-full flex items-center justify-center gap-1 transition-colors">
                  Budget <ArrowUpRight size={14} className="text-text-muted" />
                </Link>
                <Link to="/packing" className="bg-surface-light hover:bg-[#E3DCD0] text-text-main text-xs font-bold py-2.5 rounded-full flex items-center justify-center gap-1 transition-colors">
                  Packing <ArrowUpRight size={14} className="text-text-muted" />
                </Link>
                <Link to="/journal" className="bg-surface-light hover:bg-[#E3DCD0] text-text-main text-xs font-bold py-2.5 rounded-full flex items-center justify-center gap-1 transition-colors">
                  Journal <ArrowUpRight size={14} className="text-text-muted" />
                </Link>
                <button className="bg-surface-light hover:bg-[#E3DCD0] text-text-main text-xs font-bold py-2.5 rounded-full flex items-center justify-center gap-1 transition-colors">
                  Add <ArrowUpRight size={14} className="text-text-muted" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ItineraryView;
