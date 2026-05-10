import React, { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Plus, TrendingUp, TrendingDown } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

const Budget = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-2">
                BUDGET
              </h3>
              <h1 className="text-5xl font-bold font-serif text-text-main mb-3 tracking-tight">Kyoto, by the numbers</h1>
              <p className="text-text-muted font-medium">Track every yen so you can spend on what matters.</p>
            </div>
            <button className="bg-primary hover:bg-primary-hover text-white flex items-center gap-2 px-5 py-2.5 rounded-full font-medium shadow-md transition-colors">
              <Plus size={18} />
              Add expense
            </button>
          </div>

          {/* Top Overview Row */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-6">
            
            {/* Total Budget Card */}
            <div className="md:col-span-4 bg-primary rounded-[24px] p-8 text-white shadow-sm flex flex-col justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-widest text-white/70 mb-2">TOTAL BUDGET</h4>
                <div className="text-5xl font-serif font-bold mb-1">$4,200</div>
                <div className="text-sm font-medium text-white/80">$0 remaining</div>
              </div>
              
              <div className="mt-12">
                <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden mb-3">
                  <div className="h-full bg-secondary w-full rounded-full"></div>
                </div>
                <div className="text-xs font-medium text-white/80">100% of $4,200</div>
              </div>
            </div>

            {/* Cost Breakdown Card */}
            <div className="md:col-span-8 bg-surface rounded-[24px] p-8 shadow-sm border border-gray-100">
              <h2 className="text-xl font-serif font-bold text-text-main mb-6">Cost breakdown</h2>
              
              {/* Stacked Bar Chart */}
              <div className="w-full h-4 rounded-full overflow-hidden flex mb-8">
                <div className="h-full bg-[#0A8785]" style={{ width: '33.3%' }}></div>
                <div className="h-full bg-secondary" style={{ width: '28.5%' }}></div>
                <div className="h-full bg-[#D06C4D]" style={{ width: '16.6%' }}></div>
                <div className="h-full bg-[#207255]" style={{ width: '11.9%' }}></div>
                <div className="h-full bg-[#E57A44]" style={{ width: '5.7%' }}></div>
                <div className="h-full bg-[#A0AEC0]" style={{ width: '4%' }}></div>
              </div>

              {/* Categories Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex justify-between items-center bg-surface-light/50 px-4 py-3 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#0A8785]"></div>
                    <span className="text-sm font-bold text-text-main">Flights</span>
                  </div>
                  <span className="text-sm font-medium text-text-muted">$1,400</span>
                </div>
                
                <div className="flex justify-between items-center bg-surface-light/50 px-4 py-3 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-secondary"></div>
                    <span className="text-sm font-bold text-text-main">Stays</span>
                  </div>
                  <span className="text-sm font-medium text-text-muted">$1,200</span>
                </div>

                <div className="flex justify-between items-center bg-surface-light/50 px-4 py-3 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#D06C4D]"></div>
                    <span className="text-sm font-bold text-text-main">Food</span>
                  </div>
                  <span className="text-sm font-medium text-text-muted">$700</span>
                </div>
                
                <div className="flex justify-between items-center bg-surface-light/50 px-4 py-3 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#207255]"></div>
                    <span className="text-sm font-bold text-text-main">Activities</span>
                  </div>
                  <span className="text-sm font-medium text-text-muted">$500</span>
                </div>

                <div className="flex justify-between items-center bg-surface-light/50 px-4 py-3 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#E57A44]"></div>
                    <span className="text-sm font-bold text-text-main">Transit</span>
                  </div>
                  <span className="text-sm font-medium text-text-muted">$240</span>
                </div>
                
                <div className="flex justify-between items-center bg-surface-light/50 px-4 py-3 rounded-xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-[#A0AEC0]"></div>
                    <span className="text-sm font-bold text-text-main">Misc</span>
                  </div>
                  <span className="text-sm font-medium text-text-muted">$160</span>
                </div>
              </div>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="bg-surface rounded-[24px] p-6 shadow-sm border border-gray-100 flex flex-col justify-between h-32">
              <span className="text-xs text-text-muted font-medium">Per traveler</span>
              <div className="flex justify-between items-end">
                <div className="text-3xl font-serif font-bold text-text-main">$2,100</div>
                <div className="flex items-center gap-1 text-xs font-bold text-secondary">
                  <TrendingUp size={14} /> +4%
                </div>
              </div>
            </div>
            
            <div className="bg-surface rounded-[24px] p-6 shadow-sm border border-gray-100 flex flex-col justify-between h-32">
              <span className="text-xs text-text-muted font-medium">Per day</span>
              <div className="flex justify-between items-end">
                <div className="text-3xl font-serif font-bold text-text-main">$525</div>
                <div className="flex items-center gap-1 text-xs font-bold text-[#0A8785]">
                  <TrendingDown size={14} /> -8%
                </div>
              </div>
            </div>

            <div className="bg-surface rounded-[24px] p-6 shadow-sm border border-gray-100 flex flex-col justify-between h-32">
              <span className="text-xs text-text-muted font-medium">Pre-booked</span>
              <div className="flex justify-between items-end">
                <div className="text-3xl font-serif font-bold text-text-main">44%</div>
                <div className="flex items-center gap-1 text-xs font-bold text-secondary">
                  <TrendingUp size={14} /> +12%
                </div>
              </div>
            </div>
          </div>

          {/* Transactions Section */}
          <div className="bg-surface rounded-[24px] p-8 shadow-sm border border-gray-100">
            <h2 className="text-xl font-serif font-bold text-text-main mb-6">Recent transactions</h2>
            
            <div className="space-y-0">
              <div className="flex justify-between items-center py-4 border-b border-gray-100">
                <div>
                  <h4 className="text-base font-bold text-text-main mb-1">ANA Flight LAX → KIX</h4>
                  <p className="text-xs text-text-muted font-medium">Mar 02 · Flights</p>
                </div>
                <div className="text-base font-bold text-text-main">$1,400</div>
              </div>
              
              <div className="flex justify-between items-center py-4 border-b border-gray-100">
                <div>
                  <h4 className="text-base font-bold text-text-main mb-1">Ryokan Yoshida-Sanso (3 nights)</h4>
                  <p className="text-xs text-text-muted font-medium">Mar 04 · Stays</p>
                </div>
                <div className="text-base font-bold text-text-main">$720</div>
              </div>

              <div className="flex justify-between items-center py-4 border-b border-gray-100">
                <div>
                  <h4 className="text-base font-bold text-text-main mb-1">Park Hyatt Kyoto (2 nights)</h4>
                  <p className="text-xs text-text-muted font-medium">Mar 04 · Stays</p>
                </div>
                <div className="text-base font-bold text-text-main">$480</div>
              </div>

              <div className="flex justify-between items-center py-4 border-b border-gray-100">
                <div>
                  <h4 className="text-base font-bold text-text-main mb-1">Tea ceremony deposit</h4>
                  <p className="text-xs text-text-muted font-medium">Mar 07 · Activities</p>
                </div>
                <div className="text-base font-bold text-text-main">$65</div>
              </div>

              <div className="flex justify-between items-center py-4">
                <div>
                  <h4 className="text-base font-bold text-text-main mb-1">JR Pass — 7 day</h4>
                  <p className="text-xs text-text-muted font-medium">Mar 09 · Transit</p>
                </div>
                <div className="text-base font-bold text-text-main">$240</div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Budget;
