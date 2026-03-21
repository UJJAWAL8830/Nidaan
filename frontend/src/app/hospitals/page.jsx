"use client";

import React, { useState } from "react";
import ProtectedRoute from "../../components/ProtectedRoute";

const MOCK_HOSPITALS = [
  { id: 1, name: "City General Hospital", distance: "2.4 km", congestion: "Green", capacity: "Available", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" },
  { id: 2, name: "St. Mary's Medical Center", distance: "3.8 km", congestion: "Yellow", capacity: "Limited", image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800" },
  { id: 3, name: "Metro Trauma Center", distance: "5.1 km", congestion: "Red", capacity: "Full", image: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=800" },
  { id: 4, name: "Sunrise Care Clinic", distance: "1.2 km", congestion: "Green", capacity: "Available", image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&q=80&w=800" },
  { id: 5, name: "County Memorial Hospital", distance: "7.0 km", congestion: "Yellow", capacity: "Limited", image: "https://images.unsplash.com/photo-1513224502586-d1e602410265?auto=format&fit=crop&q=80&w=800" },
  { id: 6, name: "Lions Gate Emergency", distance: "4.5 km", congestion: "Red", capacity: "Full", image: "https://images.unsplash.com/photo-1596541223130-5d31a73fb6c6?auto=format&fit=crop&q=80&w=800" },
];

export default function HospitalsPage() {
  const [hospitals, setHospitals] = useState(MOCK_HOSPITALS);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredHospitals = hospitals.filter(h => h.name.toLowerCase().includes(searchTerm.toLowerCase()));

  const getCongestionColor = (level) => {
    switch(level) {
      case "Green": return "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
      case "Yellow": return "bg-amber-500/20 text-amber-300 border-amber-500/30";
      case "Red": return "bg-rose-500/20 text-rose-300 border-rose-500/30";
      default: return "bg-slate-500/20 text-slate-300 border-slate-500/30";
    }
  };

  const getCongestionDot = (level) => {
    switch(level) {
        case "Green": return "bg-emerald-400";
        case "Yellow": return "bg-amber-400";
        case "Red": return "bg-rose-400";
        default: return "bg-slate-400";
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-[calc(100vh-4rem)] pt-6 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Nearby Hospitals</h1>
              <p className="text-slate-400">Real-time capacity and congestion data for optimal triage transfer.</p>
            </div>
            
            <div className="relative max-w-sm w-full">
              <input 
                type="text" 
                placeholder="Search hospitals..." 
                className="w-full bg-slate-800/80 backdrop-blur-sm border border-slate-700 text-slate-200 rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-inner"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHospitals.map((hospital) => (
              <div 
                key={hospital.id} 
                className="group relative bg-slate-800/40 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden hover:bg-slate-800/60 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 block"
              >
                <div className="h-48 w-full overflow-hidden relative">
                    <img 
                        src={hospital.image} 
                        alt={hospital.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                        <span className="font-bold text-lg text-white drop-shadow-md">{hospital.name}</span>
                        <span className="text-sm font-semibold bg-slate-900/60 backdrop-blur-md px-2 py-1 rounded-lg border border-white/10 text-slate-200 flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-blue-400">
                                <path fillRule="evenodd" d="m9.69 18.933.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 0 0 .281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 1 0 3 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 0 0 2.273 1.765 11.842 11.842 0 0 0 .976.544l.062.029.018.008.006.003ZM10 11.25a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z" clipRule="evenodd" />
                            </svg>
                            {hospital.distance}
                        </span>
                    </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-center mb-6">
                    <div>
                        <p className="text-sm text-slate-400 mb-1">Current Status</p>
                        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border ${getCongestionColor(hospital.congestion)}`}>
                            <div className={`w-2 h-2 rounded-full ${getCongestionDot(hospital.congestion)} animate-pulse`}></div>
                            <span className="text-xs font-bold uppercase tracking-wider">{hospital.capacity}</span>
                        </div>
                    </div>
                  </div>
                  
                  <button 
                    disabled={hospital.congestion === "Red"}
                    className={`w-full py-3 px-4 rounded-xl font-bold transition-all ${
                        hospital.congestion === "Red" 
                        ? "bg-slate-700 text-slate-500 cursor-not-allowed border border-slate-600" 
                        : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20"
                    }`}
                  >
                    {hospital.congestion === "Red" ? "Capacity Full" : "Book Transfer Request"}
                  </button>
                </div>
              </div>
            ))}
          </div>
          
          {filteredHospitals.length === 0 && (
              <div className="text-center py-20">
                  <p className="text-slate-400 text-lg">No hospitals found matching your search.</p>
              </div>
          )}

        </div>
      </div>
    </ProtectedRoute>
  );
}
