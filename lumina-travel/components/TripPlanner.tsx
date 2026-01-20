
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { TripPlan } from '../types';

const TripPlanner: React.FC = () => {
  const [destination, setDestination] = useState('');
  const [days, setDays] = useState(3);
  const [style, setStyle] = useState('Luxury');
  const [loading, setLoading] = useState(false);
  const [plan, setPlan] = useState<TripPlan | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;
    
    setLoading(true);
    try {
      const result = await geminiService.generateItinerary(destination, days, style);
      setPlan(result);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="planner" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-900 display-font mb-4">Smart Itinerary Planner</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">Tell us where you want to go, and our AI will craft a personalized day-by-day plan tailored to your preferences.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-1">
            <form onSubmit={handleGenerate} className="bg-slate-50 p-8 rounded-3xl border border-slate-200 shadow-sm sticky top-24">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Destination</label>
                  <input 
                    type="text" 
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g. Kyoto, Japan"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Duration (Days)</label>
                    <input 
                      type="number" 
                      min="1" 
                      max="14"
                      value={days}
                      onChange={(e) => setDays(parseInt(e.target.value))}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Style</label>
                    <select 
                      value={style}
                      onChange={(e) => setStyle(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    >
                      <option>Luxury</option>
                      <option>Budget</option>
                      <option>Adventure</option>
                      <option>Family</option>
                      <option>Cultural</option>
                    </select>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 disabled:bg-indigo-400 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <><i className="fa-solid fa-circle-notch animate-spin"></i> Crafting Experience...</>
                  ) : (
                    <><i className="fa-solid fa-wand-magic-sparkles"></i> Generate Trip</>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Results */}
          <div className="lg:col-span-2 min-h-[400px]">
            {!plan && !loading && (
              <div className="h-full border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center p-12 text-slate-400 text-center">
                <i className="fa-solid fa-map-location-dot text-6xl mb-6 opacity-30"></i>
                <p className="text-xl">Your dream itinerary will appear here.</p>
                <p className="text-sm">Start by entering a destination on the left.</p>
              </div>
            )}

            {loading && (
              <div className="space-y-6">
                <div className="h-10 bg-slate-100 rounded-full animate-pulse w-3/4"></div>
                <div className="h-32 bg-slate-100 rounded-3xl animate-pulse"></div>
                <div className="h-32 bg-slate-100 rounded-3xl animate-pulse"></div>
              </div>
            )}

            {plan && !loading && (
              <div className="space-y-10">
                <div className="border-b border-slate-100 pb-6">
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">{plan.destination}</h3>
                  <div className="flex gap-4 text-sm text-slate-500 mb-4">
                    <span className="flex items-center gap-1"><i className="fa-solid fa-calendar"></i> {plan.duration} Days</span>
                    <span className="flex items-center gap-1"><i className="fa-solid fa-suitcase"></i> {plan.style}</span>
                  </div>
                  <p className="text-slate-600 leading-relaxed italic">"{plan.summary}"</p>
                </div>

                <div className="space-y-12">
                  {plan.itinerary.map((dayPlan, idx) => (
                    <div key={idx} className="relative pl-8 border-l-2 border-indigo-100">
                      <div className="absolute -left-[11px] top-0 w-5 h-5 bg-indigo-600 rounded-full border-4 border-white shadow-sm"></div>
                      <h4 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                        Day {dayPlan.day}
                        <span className="text-xs font-normal text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">Explore & Discover</span>
                      </h4>
                      
                      <div className="grid gap-6">
                        {dayPlan.activities.map((activity, actIdx) => (
                          <div key={actIdx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-2">
                              <span className="text-sm font-bold text-indigo-600">{activity.time}</span>
                              <span className="text-xs text-slate-400 flex items-center gap-1">
                                <i className="fa-solid fa-location-dot"></i> {activity.location}
                              </span>
                            </div>
                            <p className="text-slate-700">{activity.description}</p>
                          </div>
                        ))}
                      </div>

                      {dayPlan.tips && (
                        <div className="mt-6 bg-amber-50 p-4 rounded-xl border border-amber-100 flex gap-3 text-sm text-amber-800">
                          <i className="fa-solid fa-lightbulb text-amber-400 mt-1"></i>
                          <p><strong>Local Tip:</strong> {dayPlan.tips}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripPlanner;
