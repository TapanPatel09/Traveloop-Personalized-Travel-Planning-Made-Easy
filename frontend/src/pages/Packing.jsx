import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Plus, CheckCircle2, Circle } from 'lucide-react';
import Sidebar from '../components/layout/Sidebar';

const Packing = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [items, setItems] = useState({
    Documents: [
      { id: 1, name: 'Passport', checked: true },
      { id: 2, name: 'Travel insurance', checked: false },
      { id: 3, name: 'JR Pass voucher', checked: true },
      { id: 4, name: 'Hotel confirmations', checked: false },
    ],
    Clothing: [
      { id: 5, name: 'Light jacket', checked: false },
      { id: 6, name: 'Walking shoes', checked: false },
      { id: 7, name: 'Layers (5 tops)', checked: false },
      { id: 8, name: 'Slip-on shoes for temples', checked: false },
    ],
    Tech: [
      { id: 9, name: 'Universal adapter', checked: false },
      { id: 10, name: 'Portable charger', checked: false },
      { id: 11, name: 'Camera + extra SD card', checked: false },
      { id: 12, name: 'Headphones', checked: false },
    ],
    Essentials: [
      { id: 13, name: 'Reusable water bottle', checked: false },
      { id: 14, name: 'Sunscreen', checked: false },
      { id: 15, name: 'Hand sanitizer', checked: false },
      { id: 16, name: 'Phrasebook', checked: false },
    ]
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) return null;

  const toggleItem = (category, id) => {
    setItems(prev => ({
      ...prev,
      [category]: prev[category].map(item => 
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    }));
  };

  const totalItems = Object.values(items).flat().length;
  const checkedItems = Object.values(items).flat().filter(i => i.checked).length;
  const progressPercent = Math.round((checkedItems / totalItems) * 100);

  return (
    <div className="min-h-screen bg-background flex text-text-main font-sans">
      <Sidebar />
      
      <main className="flex-1 p-8 lg:p-12 overflow-y-auto h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <h3 className="text-secondary font-bold text-xs tracking-widest uppercase mb-2">
              PACKING
            </h3>
            <h1 className="text-5xl font-bold font-serif text-text-main mb-3 tracking-tight">Pack like you've been there</h1>
            <p className="text-text-muted font-medium">Smart checklist tailored to Kyoto in April.</p>
          </div>

          {/* Progress Banner */}
          <div className="bg-gradient-to-r from-[#E87A53] to-[#EE9B72] rounded-[32px] p-10 text-white shadow-lg mb-10 relative overflow-hidden">
            <div className="relative z-10">
              <h4 className="text-[10px] font-bold tracking-[0.2em] opacity-80 mb-3">PROGRESS</h4>
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h2 className="text-5xl font-bold mb-2">{progressPercent}% packed</h2>
                  <p className="text-white/80 font-medium">{checkedItems} of {totalItems} items checked</p>
                </div>
                <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md text-white px-6 py-2.5 rounded-full font-bold border border-white/20 flex items-center gap-2 transition-all">
                  <Plus size={18} />
                  Add item
                </button>
              </div>
              <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-white transition-all duration-500 ease-out" 
                  style={{ width: `${progressPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Checklist Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(items).map(([category, categoryItems]) => (
              <div key={category} className="bg-surface rounded-[32px] p-8 shadow-sm border border-gray-100">
                <h3 className="text-2xl font-serif font-bold text-text-main mb-6">{category}</h3>
                <div className="space-y-4">
                  {categoryItems.map((item) => (
                    <div 
                      key={item.id} 
                      className="flex items-center gap-4 cursor-pointer group"
                      onClick={() => toggleItem(category, item.id)}
                    >
                      <div className="transition-transform group-active:scale-90">
                        {item.checked ? (
                          <CheckCircle2 size={24} className="text-secondary" />
                        ) : (
                          <Circle size={24} className="text-gray-300 group-hover:text-primary transition-colors" />
                        )}
                      </div>
                      <span className={`text-base font-bold transition-all ${
                        item.checked 
                        ? 'text-text-muted line-through opacity-60' 
                        : 'text-text-main group-hover:text-primary'
                      }`}>
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
};

export default Packing;
