import React, { useState } from 'react';
import { Calendar, Clock, Users, CheckCircle } from 'lucide-react';

const ReservationForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => setSubmitted(true), 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-stone-950 text-center px-4">
        <div className="w-20 h-20 rounded-full bg-green-900/20 flex items-center justify-center mb-6 border border-green-800">
          <CheckCircle className="text-green-500" size={40} />
        </div>
        <h2 className="text-3xl font-serif font-bold text-amber-50 mb-2">Table Reserved</h2>
        <p className="text-stone-400 max-w-md">We await your arrival. A confirmation email has been sent to your inbox.</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="mt-8 text-amber-600 hover:text-amber-500 underline underline-offset-4"
        >
          Make another reservation
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-950 py-24 px-4 flex items-center justify-center">
      <div className="w-full max-w-4xl bg-stone-900 p-8 md:p-12 border border-stone-800 shadow-2xl relative overflow-hidden">
        
        {/* Decor */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-700 to-transparent"></div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Info */}
          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-serif font-bold text-white mb-6">Secure Your Table</h2>
            <p className="text-stone-400 mb-8 leading-relaxed">
              Experience the warmth of the embers. For parties larger than 8, please contact our concierge directly.
            </p>
            
            <div className="space-y-4 text-sm text-stone-500 font-mono">
              <div className="flex justify-between border-b border-stone-800 pb-2">
                <span>DINNER</span>
                <span>5:00 PM - 11:00 PM</span>
              </div>
              <div className="flex justify-between border-b border-stone-800 pb-2">
                <span>LATE NIGHT</span>
                <span>11:00 PM - 2:00 AM</span>
              </div>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Date</label>
              <div className="relative">
                <Calendar className="absolute left-4 top-3.5 text-amber-700" size={18} />
                <input 
                  type="date" 
                  required
                  className="w-full bg-stone-950 border border-stone-800 text-stone-200 pl-12 pr-4 py-3 focus:outline-none focus:border-amber-700 transition-colors"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Time</label>
                <div className="relative">
                  <Clock className="absolute left-4 top-3.5 text-amber-700" size={18} />
                  <select className="w-full bg-stone-950 border border-stone-800 text-stone-200 pl-12 pr-4 py-3 focus:outline-none focus:border-amber-700 transition-colors appearance-none">
                    <option>6:00 PM</option>
                    <option>7:00 PM</option>
                    <option>8:00 PM</option>
                    <option>9:00 PM</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Guests</label>
                <div className="relative">
                  <Users className="absolute left-4 top-3.5 text-amber-700" size={18} />
                  <select className="w-full bg-stone-950 border border-stone-800 text-stone-200 pl-12 pr-4 py-3 focus:outline-none focus:border-amber-700 transition-colors appearance-none">
                    <option>2 Guests</option>
                    <option>4 Guests</option>
                    <option>6 Guests</option>
                    <option>8 Guests</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-widest text-stone-500 mb-2">Contact Name</label>
              <input 
                type="text" 
                placeholder="John Doe"
                required
                className="w-full bg-stone-950 border border-stone-800 text-stone-200 px-4 py-3 focus:outline-none focus:border-amber-700 transition-colors"
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-amber-700 hover:bg-amber-600 text-white py-4 font-bold uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(180,83,9,0.3)] hover:shadow-[0_0_25px_rgba(180,83,9,0.5)]"
            >
              Confirm Reservation
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ReservationForm;
