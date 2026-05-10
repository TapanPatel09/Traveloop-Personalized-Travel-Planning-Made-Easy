import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateTrip from './pages/CreateTrip';
import MyTrips from './pages/MyTrips';
import ItineraryView from './pages/ItineraryView';
import Home from './pages/Home';
import Budget from './pages/Budget';
import ItineraryBuilder from './pages/ItineraryBuilder';
import CitySearch from './pages/CitySearch';
import ActivitySearch from './pages/ActivitySearch';
import Packing from './pages/Packing';
import Journal from './pages/Journal';
import PublicView from './pages/PublicView';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-center" toastOptions={{
          style: {
            background: '#1e293b',
            color: '#f8fafc',
            border: '1px solid rgba(255,255,255,0.1)',
          }
        }} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trips" element={<MyTrips />} />
          <Route path="/trips/:id" element={<ItineraryView />} />
          <Route path="/ItineraryView" element={<ItineraryView />} />
          <Route path="/budget" element={<Budget />} />
          <Route path="/itinerary-builder" element={<ItineraryBuilder />} />
          <Route path="/city-search" element={<CitySearch />} />
          <Route path="/activity-search" element={<ActivitySearch />} />
          <Route path="/packing" element={<Packing />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/public-view" element={<PublicView />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/create-trip" element={<CreateTrip />} />
        </Routes>
      </Router>

    </AuthProvider>
  );
}

export default App;
