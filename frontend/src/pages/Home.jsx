import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { PlaneTakeoff, Sparkles, MapPin, Calendar, Receipt } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Home = () => {
  const { user } = useContext(AuthContext);
  return (
    <div className="relative min-h-screen bg-background overflow-hidden font-sans">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&q=80&w=2000"
          alt="Coastal sunset"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 px-6 py-6 sm:px-12 flex justify-between items-center max-w-7xl mx-auto">
        <div className="flex items-center gap-2 text-primary font-bold text-2xl tracking-tight">
          <PlaneTakeoff size={28} />
          Traveloop
        </div>
        <div className="flex items-center gap-6">
          {user ? (
            <Link to="/dashboard" className="btn-primary py-2 px-6 rounded-full font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="text-white font-medium hover:text-primary transition-colors hidden sm:block">
                Sign in
              </Link>
              <Link to="/register" className="btn-primary py-2 px-6 rounded-full font-semibold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
                Get started
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero Content */}
      <main className="relative z-10 px-6 sm:px-12 pt-20 pb-32 max-w-7xl mx-auto min-h-[calc(100vh-100px)] flex flex-col justify-center">
        <div className="max-w-3xl animate-fade-in-up">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-8">
            <Sparkles size={14} className="text-white" />
            <span className="text-xs font-semibold text-white tracking-wide">AI-crafted itineraries, made human</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-6xl md:text-8xl font-black text-white leading-[1.1] tracking-tight mb-6">
            Your next trip,<br />
            <span className="text-primary">planned beautifully.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-white/80 font-medium max-w-2xl leading-relaxed mb-10">
            From the first idea to the last postcard — itineraries, budgets, packing and journals in one calm place.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-20">
            <Link to={user ? "/dashboard" : "/register"} className="w-full sm:w-auto text-center bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-xl shadow-primary/20 hover:-translate-y-1">
              Plan a trip
            </Link>
            <Link to={user ? "/dashboard" : "/register"} className="w-full sm:w-auto text-center bg-white/5 hover:bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all hover:-translate-y-1">
              Explore cities
            </Link>
          </div>

          {/* Feature Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-t border-white/10 pt-8 mt-auto">
            <div className="flex items-center gap-3">
              <MapPin className="text-primary" size={20} />
              <span className="text-white font-medium tracking-wide">240+ cities</span>
            </div>
            <div className="flex items-center gap-3">
              <Calendar className="text-primary" size={20} />
              <span className="text-white font-medium tracking-wide">Smart itineraries</span>
            </div>
            <div className="flex items-center gap-3">
              <Receipt className="text-primary" size={20} />
              <span className="text-white font-medium tracking-wide">Live budgeting</span>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Home;
