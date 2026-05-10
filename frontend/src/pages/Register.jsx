import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PlaneTakeoff, User, Mail, Lock, Phone, MapPin, Globe, FileText } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '', password: '', 
    phoneNumber: '', city: '', country: '', additionalInfo: ''
  });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await register(formData);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative py-12 bg-background">
      {/* Background decoration */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="w-full max-w-2xl z-10 animate-fade-in-up">
        <div className="glass rounded-2xl p-8 sm:p-10 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/20 p-4 rounded-full border border-primary/30">
              <PlaneTakeoff size={40} className="text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-white tracking-tight">Join Traveloop</h1>
          <p className="text-text-muted mb-8">Create your account to start planning your next journey</p>

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={20} className="text-text-muted" />
                </div>
                <input type="text" name="firstName" placeholder="First Name" value={formData.firstName} onChange={handleChange} className="input-field pl-12" required />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User size={20} className="text-text-muted" />
                </div>
                <input type="text" name="lastName" placeholder="Last Name" value={formData.lastName} onChange={handleChange} className="input-field pl-12" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail size={20} className="text-text-muted" />
                </div>
                <input type="email" name="email" placeholder="Email Address" value={formData.email} onChange={handleChange} className="input-field pl-12" required />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone size={20} className="text-text-muted" />
                </div>
                <input type="tel" name="phoneNumber" placeholder="Phone Number" value={formData.phoneNumber} onChange={handleChange} className="input-field pl-12" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <MapPin size={20} className="text-text-muted" />
                </div>
                <input type="text" name="city" placeholder="City" value={formData.city} onChange={handleChange} className="input-field pl-12" />
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Globe size={20} className="text-text-muted" />
                </div>
                <input type="text" name="country" placeholder="Country" value={formData.country} onChange={handleChange} className="input-field pl-12" />
              </div>
            </div>

            <div className="relative">
              <div className="absolute top-3 left-0 pl-4 pointer-events-none">
                <FileText size={20} className="text-text-muted" />
              </div>
              <textarea name="additionalInfo" placeholder="Additional Information (Optional)" value={formData.additionalInfo} onChange={handleChange} className="input-field pl-12 min-h-[100px] resize-none" />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock size={20} className="text-text-muted" />
              </div>
              <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="input-field pl-12" required minLength="6" />
            </div>

            <button type="submit" className="w-full btn-primary text-lg mt-4 flex justify-center items-center gap-2">
              Register Account
            </button>
          </form>

          <p className="mt-8 text-text-muted">
            Already have an account?{' '}
            <Link to="/login" className="text-primary font-medium hover:text-primary-hover transition-colors">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
