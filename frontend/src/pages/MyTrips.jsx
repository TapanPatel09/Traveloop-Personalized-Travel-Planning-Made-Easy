import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { PlaneTakeoff, Bell, Settings, LogOut, ArrowLeft } from 'lucide-react';
import TripList from '../components/dashboard/TripList';

const MyTrips = () => {
  const { user, logout } = useContext(AuthContext);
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
        const config = {
          headers: {
            Authorization: `Bearer ${user.token}`,
          },
        };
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

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleDelete = async (tripId) => {
    if (!window.confirm('Are you sure you want to delete this trip?')) return;
    
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      };
      await axios.delete(`http://localhost:5000/api/trips/${tripId}`, config);
      setTrips(trips.filter(t => (t._id || t.id) !== tripId));
      toast.success('Trip deleted successfully');
    } catch (error) {
      console.error('Error deleting trip:', error);
      toast.error('Failed to delete trip');
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Top Navigation */}
      <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-white/5">
        <Link to="/dashboard" className="flex items-center gap-2 text-primary font-bold text-xl tracking-tight">
          <PlaneTakeoff />
          Traveloop
        </Link>
        <div className="flex items-center gap-6 text-text-main">
          <div className="hidden sm:flex items-center gap-4 border-r border-white/10 pr-6">
            <button className="text-text-muted hover:text-white transition-colors">
              <Bell size={20} />
            </button>
            <button className="text-text-muted hover:text-white transition-colors">
              <Settings size={20} />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-sm font-bold text-white shadow-lg">
              {user?.firstName?.charAt(0) || 'U'}
            </div>
            <button onClick={handleLogout} className="flex items-center gap-2 text-text-muted hover:text-error transition-colors text-sm font-medium">
              <LogOut size={18} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 mt-4">
        <div className="flex items-center gap-4 mb-8">
          <Link to="/dashboard" className="w-10 h-10 rounded-full bg-surface-light flex items-center justify-center text-text-muted hover:text-white hover:bg-white/10 transition-colors">
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-3xl font-bold text-white tracking-tight">My Trips</h1>
        </div>
        
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : (
          <TripList 
            trips={trips} 
            title="All Your Adventures" 
            hideViewAll={true} 
            onDelete={handleDelete} 
          />
        )}
      </main>
    </div>
  );
};

export default MyTrips;
