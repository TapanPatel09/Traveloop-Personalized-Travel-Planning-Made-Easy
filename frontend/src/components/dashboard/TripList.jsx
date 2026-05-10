import React from 'react';
import { Calendar, MapPin, ChevronRight, Edit2, Eye, Trash2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const TripList = ({ trips = [], title, hideViewAll = false, onDelete }) => {
  const navigate = useNavigate();

  const header = (
    <div className="flex justify-between items-end mb-6">
      <h2 className="text-2xl font-bold text-white tracking-tight">{title}</h2>
      {!hideViewAll && (
        <Link to="/trips" className="text-primary hover:text-primary-hover flex items-center gap-1 text-sm font-medium transition-colors">
          View All Trips<ChevronRight size={16} />
        </Link>
      )}
    </div>
  );

  // If no trips, show a beautiful empty state
  if (!trips || trips.length === 0) {
    return (
      <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
        {header}
        <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center text-center border border-white/5">
          <div className="w-16 h-16 rounded-full bg-surface-light flex items-center justify-center mb-4">
            <MapPin size={28} className="text-text-muted" />
          </div>
          <h3 className="text-lg font-medium text-white mb-1">No trips found</h3>
          <p className="text-text-muted">Start planning your next adventure to see it here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
      {header}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.map((trip) => (
          <div
            key={trip._id || trip.id}
            onClick={() => navigate(`/trips/${trip._id || trip.id}`)}
            className="glass rounded-2xl overflow-hidden group cursor-pointer border border-white/5 hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20"
          >
            <div className="h-40 overflow-hidden relative">
              <img
                src={trip.coverPhoto || "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=800"}
                alt={trip.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute top-3 right-3 bg-background/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium text-white border border-white/10">
                {trip.destinations?.length || 1} Stop{(trip.destinations?.length || 1) > 1 ? 's' : ''}
              </div>
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{trip.name}</h3>
              <div className="flex flex-col gap-2 text-sm text-text-muted">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-secondary" />
                  <span>{new Date(trip.startDate).toLocaleDateString()} - {new Date(trip.endDate).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center justify-between mt-1">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${trip.status === 'upcoming' ? 'bg-primary/20 text-primary' : trip.status === 'ongoing' ? 'bg-success/20 text-success' : 'bg-surface-light text-text-muted'}`}>
                    {trip.status.charAt(0).toUpperCase() + trip.status.slice(1)}
                  </span>

                  {/* Actions */}
                  <div className="flex items-center gap-2 opacity-100 transition-opacity duration-300">
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate(`/trips/${trip._id || trip.id}`); }}
                      className="p-1.5 rounded-md bg-surface-light text-text-muted hover:text-white hover:bg-white/10 transition-colors"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); navigate(`/trips/${trip._id || trip.id}/edit`); }}
                      className="p-1.5 rounded-md bg-surface-light text-text-muted hover:text-primary hover:bg-primary/10 transition-colors"
                      title="Edit Trip"
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onDelete) onDelete(trip._id || trip.id);
                      }}
                      className="p-1.5 rounded-md bg-surface-light text-text-muted hover:text-error hover:bg-error/10 transition-colors"
                      title="Delete Trip"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TripList;
