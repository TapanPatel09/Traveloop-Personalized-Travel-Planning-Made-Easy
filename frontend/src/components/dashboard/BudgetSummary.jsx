import React from 'react';
import { Wallet, TrendingUp, DollarSign } from 'lucide-react';

const BudgetSummary = () => {
  return (
    <div className="mb-10 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
      <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">Budget Overview</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass rounded-2xl p-6 border border-white/5 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-primary/10 rounded-full blur-2xl group-hover:bg-primary/20 transition-colors"></div>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-primary/20 rounded-xl">
              <Wallet size={24} className="text-primary" />
            </div>
            <div>
              <p className="text-text-muted text-sm font-medium">Total Spent</p>
              <h3 className="text-2xl font-bold text-white">$4,250</h3>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-success flex items-center bg-success/10 px-2 py-0.5 rounded">
              <TrendingUp size={12} className="mr-1" />
              12%
            </span>
            <span className="text-text-muted">vs last year</span>
          </div>
        </div>

        <div className="glass rounded-2xl p-6 border border-white/5 relative overflow-hidden group">
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-colors"></div>
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 bg-secondary/20 rounded-xl">
              <DollarSign size={24} className="text-secondary" />
            </div>
            <div>
              <p className="text-text-muted text-sm font-medium">Upcoming Est.</p>
              <h3 className="text-2xl font-bold text-white">$1,800</h3>
            </div>
          </div>
          <div className="w-full bg-surface-light rounded-full h-1.5 mt-4">
            <div className="bg-gradient-to-r from-secondary to-primary h-1.5 rounded-full" style={{ width: '65%' }}></div>
          </div>
          <p className="text-xs text-text-muted mt-2 text-right">65% of monthly budget</p>
        </div>

        <div className="glass rounded-2xl p-6 border border-white/5 flex flex-col justify-center items-center text-center">
          <h3 className="text-lg font-medium text-white mb-2">Detailed Breakdown</h3>
          <p className="text-sm text-text-muted mb-4">View your full expenses across all trips</p>
          <button className="text-primary hover:text-primary-hover font-medium text-sm px-4 py-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors w-full">
            View Analytics
          </button>
        </div>
      </div>
    </div>
  );
};

export default BudgetSummary;
