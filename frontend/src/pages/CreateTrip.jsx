import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { PlaneTakeoff, Map, Calendar, FileText, Image as ImageIcon, ArrowLeft, Plus, Trash2, ChevronUp, ChevronDown, MapPin, Activity } from 'lucide-react';

const CreateTrip = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    startDate: '',
    endDate: '',
    description: '',
    coverPhoto: ''
  });
  
  const [stops, setStops] = useState([
    { id: Date.now().toString(), city: '', startDate: '', endDate: '', activities: [] }
  ]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleStopChange = (id, field, value) => {
    setStops(stops.map(stop => stop.id === id ? { ...stop, [field]: value } : stop));
  };

  const addStop = () => {
    setStops([...stops, { id: Date.now().toString() + Math.random(), city: '', startDate: '', endDate: '', activities: [] }]);
  };

  const removeStop = (id) => {
    if (stops.length === 1) return;
    setStops(stops.filter(stop => stop.id !== id));
  };

  const moveStop = (index, direction) => {
    if (direction === 'up' && index > 0) {
      const newStops = [...stops];
      [newStops[index - 1], newStops[index]] = [newStops[index], newStops[index - 1]];
      setStops(newStops);
    } else if (direction === 'down' && index < stops.length - 1) {
      const newStops = [...stops];
      [newStops[index + 1], newStops[index]] = [newStops[index], newStops[index + 1]];
      setStops(newStops);
    }
  };

  const handleActivityChange = (stopId, activityIndex, field, value) => {
    setStops(stops.map(stop => {
      if (stop.id === stopId) {
        const newActivities = [...stop.activities];
        newActivities[activityIndex] = { ...newActivities[activityIndex], [field]: value };
        return { ...stop, activities: newActivities };
      }
      return stop;
    }));
  };

  const addActivity = (stopId) => {
    setStops(stops.map(stop => stop.id === stopId ? { ...stop, activities: [...stop.activities, { name: '', time: '', cost: '' }] } : stop));
  };

  const removeActivity = (stopId, activityIndex) => {
    setStops(stops.map(stop => {
      if (stop.id === stopId) {
        const newActivities = [...stop.activities];
        newActivities.splice(activityIndex, 1);
        return { ...stop, activities: newActivities };
      }
      return stop;
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic Validation
    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      toast.error('End Date cannot be before Start Date');
      return;
    }

    if (stops.some(stop => !stop.city)) {
      toast.error('Please provide a city for all stops');
      return;
    }

    setLoading(true);
    
    try {
      const config = {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
        },
      };

      const tripData = {
        ...formData,
        destinations: stops.map(stop => ({
          city: stop.city,
          startDate: stop.startDate || null,
          endDate: stop.endDate || null,
          activities: stop.activities.filter(a => a.name.trim() !== '')
        }))
      };

      await axios.post('http://localhost:5000/api/trips', tripData, config);
      
      toast.success('Trip created successfully!');
      navigate('/dashboard');
    } catch (error) {
      console.error('Error creating trip:', error);
      toast.error(error.response?.data?.message || 'Failed to create trip');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      {/* Background decoration */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>
      
      <div className="max-w-4xl mx-auto relative z-10 animate-fade-in-up pb-20">
        <button 
          onClick={() => navigate('/dashboard')}
          className="flex items-center gap-2 text-text-muted hover:text-white transition-colors mb-6 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="glass rounded-3xl p-8 sm:p-10 border border-white/10 shadow-2xl">
          <div className="flex items-center gap-4 mb-8 border-b border-white/10 pb-6">
            <div className="bg-primary/20 p-4 rounded-2xl border border-primary/30">
               <PlaneTakeoff size={32} className="text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white tracking-tight">Plan a New Trip</h1>
              <p className="text-text-muted mt-1">Fill in the details to start building your next adventure.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            {/* TRIP OVERVIEW SECTION */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-white border-b border-white/10 pb-2">Trip Overview</h2>
              
              <div className="relative">
                <label className="block text-sm font-medium text-text-muted mb-2">Trip Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <PlaneTakeoff size={20} className="text-text-muted" />
                  </div>
                  <input 
                    type="text" 
                    name="name" 
                    value={formData.name} 
                    onChange={handleChange} 
                    placeholder="e.g., Summer Eurotrip 2026" 
                    className="input-field pl-12" 
                    required 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium text-text-muted mb-2">Overall Start Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Calendar size={20} className="text-text-muted" />
                    </div>
                    <input 
                      type="date" 
                      name="startDate" 
                      value={formData.startDate} 
                      onChange={handleChange} 
                      className="input-field pl-12 [&::-webkit-calendar-picker-indicator]:invert" 
                      required 
                    />
                  </div>
                </div>
                
                <div className="relative">
                  <label className="block text-sm font-medium text-text-muted mb-2">Overall End Date</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                      <Calendar size={20} className="text-text-muted" />
                    </div>
                    <input 
                      type="date" 
                      name="endDate" 
                      value={formData.endDate} 
                      onChange={handleChange} 
                      className="input-field pl-12 [&::-webkit-calendar-picker-indicator]:invert" 
                      required 
                    />
                  </div>
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-text-muted mb-2">Cover Photo URL (Optional)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <ImageIcon size={20} className="text-text-muted" />
                  </div>
                  <input 
                    type="url" 
                    name="coverPhoto" 
                    value={formData.coverPhoto} 
                    onChange={handleChange} 
                    placeholder="https://images.unsplash.com/..." 
                    className="input-field pl-12" 
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-text-muted mb-2">Trip Description (Optional)</label>
                <div className="relative">
                  <div className="absolute top-3 left-0 pl-4 pointer-events-none">
                    <FileText size={20} className="text-text-muted" />
                  </div>
                  <textarea 
                    name="description" 
                    value={formData.description} 
                    onChange={handleChange} 
                    placeholder="What are you looking forward to most?" 
                    className="input-field pl-12 min-h-[120px] resize-none" 
                  />
                </div>
              </div>
            </div>

            {/* ITINERARY BUILDER SECTION */}
            <div className="space-y-6">
              <div className="flex justify-between items-end border-b border-white/10 pb-2">
                <h2 className="text-xl font-bold text-white">Itinerary Builder</h2>
              </div>
              
              <div className="space-y-6">
                {stops.map((stop, index) => (
                  <div key={stop.id} className="bg-surface-light/30 border border-white/5 rounded-2xl p-6 relative group transition-all hover:border-white/10">
                    
                    {/* Stop Header & Controls */}
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                          {index + 1}
                        </div>
                        <h3 className="text-lg font-medium text-white">Stop {index + 1}</h3>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <button 
                          type="button" 
                          onClick={() => moveStop(index, 'up')}
                          disabled={index === 0}
                          className="p-2 rounded-lg bg-surface-light text-text-muted hover:text-white disabled:opacity-30 transition-colors"
                          title="Move Up"
                        >
                          <ChevronUp size={16} />
                        </button>
                        <button 
                          type="button" 
                          onClick={() => moveStop(index, 'down')}
                          disabled={index === stops.length - 1}
                          className="p-2 rounded-lg bg-surface-light text-text-muted hover:text-white disabled:opacity-30 transition-colors"
                          title="Move Down"
                        >
                          <ChevronDown size={16} />
                        </button>
                        <button 
                          type="button" 
                          onClick={() => removeStop(stop.id)}
                          disabled={stops.length === 1}
                          className="p-2 rounded-lg bg-error/10 text-error hover:bg-error/20 disabled:opacity-30 transition-colors ml-2"
                          title="Remove Stop"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>

                    {/* Stop Details Form */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="relative md:col-span-2">
                        <label className="block text-xs font-medium text-text-muted mb-1">City / Location</label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <MapPin size={16} className="text-text-muted" />
                          </div>
                          <input 
                            type="text" 
                            value={stop.city} 
                            onChange={(e) => handleStopChange(stop.id, 'city', e.target.value)} 
                            placeholder="e.g., Paris" 
                            className="input-field pl-10 text-sm py-2" 
                            required 
                          />
                        </div>
                      </div>

                      <div className="relative">
                        <label className="block text-xs font-medium text-text-muted mb-1">Arrive</label>
                        <div className="relative">
                          <input 
                            type="date" 
                            value={stop.startDate} 
                            onChange={(e) => handleStopChange(stop.id, 'startDate', e.target.value)} 
                            className="input-field text-sm py-2 [&::-webkit-calendar-picker-indicator]:invert" 
                          />
                        </div>
                      </div>
                      
                      <div className="relative">
                        <label className="block text-xs font-medium text-text-muted mb-1">Depart</label>
                        <div className="relative">
                          <input 
                            type="date" 
                            value={stop.endDate} 
                            onChange={(e) => handleStopChange(stop.id, 'endDate', e.target.value)} 
                            className="input-field text-sm py-2 [&::-webkit-calendar-picker-indicator]:invert" 
                          />
                        </div>
                      </div>
                    </div>

                    {/* Activities */}
                    <div className="mt-6 border-t border-white/5 pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <label className="block text-xs font-medium text-text-muted">Planned Activities</label>
                        <button 
                          type="button" 
                          onClick={() => addActivity(stop.id)}
                          className="text-xs flex items-center gap-1 text-primary hover:text-primary-hover transition-colors font-medium"
                        >
                          <Plus size={14} /> Add Activity
                        </button>
                      </div>
                      
                      <div className="space-y-2">
                        {stop.activities.map((activity, actIndex) => (
                          <div key={actIndex} className="flex items-center gap-2">
                            <div className="relative flex-[2]">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Activity size={14} className="text-text-muted" />
                              </div>
                              <input 
                                type="text" 
                                value={activity.name} 
                                onChange={(e) => handleActivityChange(stop.id, actIndex, 'name', e.target.value)} 
                                placeholder="Activity name" 
                                className="input-field pl-9 text-sm py-1.5" 
                              />
                            </div>
                            <div className="relative flex-1">
                              <input 
                                type="time" 
                                value={activity.time} 
                                onChange={(e) => handleActivityChange(stop.id, actIndex, 'time', e.target.value)} 
                                className="input-field text-sm py-1.5 [&::-webkit-calendar-picker-indicator]:invert" 
                              />
                            </div>
                            <div className="relative flex-1">
                              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-text-muted text-sm">$</span>
                              <input 
                                type="number" 
                                value={activity.cost} 
                                onChange={(e) => handleActivityChange(stop.id, actIndex, 'cost', e.target.value)} 
                                placeholder="Cost" 
                                className="input-field pl-7 text-sm py-1.5" 
                              />
                            </div>
                            <button 
                              type="button" 
                              onClick={() => removeActivity(stop.id, actIndex)}
                              className="p-1.5 rounded-md text-text-muted hover:text-error hover:bg-error/10 transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        ))}
                        {stop.activities.length === 0 && (
                          <p className="text-xs text-text-muted italic">No activities planned yet.</p>
                        )}
                      </div>
                    </div>

                  </div>
                ))}
              </div>
              
              <button 
                type="button" 
                onClick={addStop}
                className="w-full py-3 rounded-xl border border-dashed border-white/20 text-white hover:border-primary hover:text-primary hover:bg-primary/5 transition-all flex items-center justify-center gap-2 font-medium"
              >
                <Plus size={18} />
                Add Another Stop
              </button>
            </div>

            <div className="pt-6 border-t border-white/10 flex justify-end">
              <button 
                type="submit" 
                disabled={loading}
                className="btn-primary flex items-center gap-2 text-lg px-8"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <PlaneTakeoff size={20} />
                )}
                {loading ? 'Saving Trip...' : 'Create Trip Itinerary'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateTrip;
