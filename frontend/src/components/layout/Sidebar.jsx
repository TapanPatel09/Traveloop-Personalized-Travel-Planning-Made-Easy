import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import { 
  PlaneTakeoff, LayoutDashboard, Map, PlusCircle, 
  MapPin, Route, Search, Activity, DollarSign, 
  Briefcase, BookOpen, Globe, User 
} from 'lucide-react';

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/trips', label: 'My Trips', icon: Map },
  { path: '/create-trip', label: 'Create Trip', icon: PlusCircle },
  { path: '/itinerary-builder', label: 'Itinerary Builder', icon: Route },
  { path: '/ItineraryView', label: 'Itinerary View', icon: MapPin },
  { path: '/city-search', label: 'City Search', icon: Search },
  { path: '/activity-search', label: 'Activity Search', icon: Activity },
  { path: '/budget', label: 'Budget', icon: DollarSign },
  { path: '/packing', label: 'Packing', icon: Briefcase },
  { path: '/journal', label: 'Journal', icon: BookOpen },
  { path: '/public-view', label: 'Public View', icon: Globe },
  { path: '/profile', label: 'Profile', icon: User },
];

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  return (
    <aside className="w-64 bg-surface-light/30 border-r border-gray-200 min-h-screen flex flex-col py-6 px-4 hidden md:flex">
      <div className="flex items-center gap-2 text-primary font-bold text-2xl tracking-tight mb-10 px-2">
        <PlaneTakeoff size={28} className="text-secondary" />
        Traveloop
      </div>

      <nav className="flex-1 flex flex-col gap-1.5">
        {navItems.map((item, index) => {
          const isActive = location.pathname === item.path || (location.pathname.startsWith(item.path) && item.path !== '/' && item.path !== '/profile');
          
          return (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-colors ${
                isActive 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-text-muted hover:text-text-main hover:bg-white/50'
              }`}
            >
              <item.icon size={18} className={isActive ? 'text-white' : 'text-text-muted'} />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto pt-8">
        <Link to="/profile" className="bg-surface-light rounded-3xl p-4 flex items-center gap-3 group hover:bg-[#E3DCD0] transition-colors">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold group-hover:scale-105 transition-transform">
            {user?.name?.charAt(0) || 'M'}
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold truncate">{user?.name || 'Maya Tanaka'}</h4>
            <p className="text-[11px] text-text-muted font-medium">View profile</p>
          </div>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;
