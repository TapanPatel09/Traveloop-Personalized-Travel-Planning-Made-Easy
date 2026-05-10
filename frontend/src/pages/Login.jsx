import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { PlaneTakeoff, Mail, Lock } from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(formData);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-background">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-md z-10 animate-fade-in-up">
        <div className="glass rounded-2xl p-8 sm:p-10 text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-primary/20 p-4 rounded-full border border-primary/30">
              <PlaneTakeoff size={40} className="text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 text-white tracking-tight">Welcome Back</h1>
          <p className="text-text-muted mb-8">Login to your Traveloop account</p>

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail size={20} className="text-text-muted" />
              </div>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                className="input-field pl-12"
                required
              />
            </div>
            
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock size={20} className="text-text-muted" />
              </div>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="input-field pl-12"
                required
              />
            </div>

            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center text-text-muted cursor-pointer hover:text-white transition-colors">
                <input type="checkbox" className="mr-2 rounded border-white/20 bg-surface focus:ring-primary accent-primary" />
                Remember me
              </label>
              <a href="#" className="text-primary hover:text-primary-hover transition-colors font-medium">Forgot password?</a>
            </div>

            <button type="submit" className="w-full btn-primary text-lg mt-4 flex justify-center items-center gap-2">
              Login
              <PlaneTakeoff size={20} />
            </button>
          </form>

          <p className="mt-8 text-text-muted">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary font-medium hover:text-primary-hover transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
