import React, { useState } from 'react';
import { MapPin, Navigation, Info, ArrowRight } from 'lucide-react';

export default function PropertyMap({ onSelectLocality }) {
  const [activePin, setActivePin] = useState(null);

  const localities = [
    {
      id: 'raj',
      name: 'Rajarampuri',
      rate: '₹4,850/sq.ft',
      listings: '280+ listings',
      desc: 'Prime residential area with Takala market, schools, and quick highway access.',
      x: '52%',
      y: '58%',
    },
    {
      id: 'tar',
      name: 'Tarabai Park',
      rate: '₹5,900/sq.ft',
      listings: '160+ listings',
      desc: 'Posh residential zone near Circuit House, government offices, and lush green parks.',
      x: '44%',
      y: '38%',
    },
    {
      id: 'sha',
      name: 'Shahupuri',
      rate: '₹6,300/sq.ft',
      listings: '140+ listings',
      desc: 'Central commercial and business hub near Central Bus Stand and Railway Station.',
      x: '48%',
      y: '48%',
    },
    {
      id: 'nag',
      name: 'Nagala Park',
      rate: '₹5,400/sq.ft',
      listings: '95+ listings',
      desc: 'Upscale bungalow enclave and green quiet neighborhood near Mahaveer College.',
      x: '38%',
      y: '32%',
    },
    {
      id: 'kas',
      name: 'Kasba Bawada',
      rate: '₹3,800/sq.ft',
      listings: '210+ listings',
      desc: 'Affordable high-growth riverfront corridor near DY Patil College and Sugar Factory.',
      x: '62%',
      y: '22%',
    },
    {
      id: 'rui',
      name: 'Ruikar Colony',
      rate: '₹4,400/sq.ft',
      listings: '110+ listings',
      desc: 'Well-planned residential layouts with clear-title collector NA plots and flats.',
      x: '58%',
      y: '45%',
    },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="p-4 sm:p-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/70">
        <div>
          <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
            <Navigation className="w-4 h-4 text-sky-600" />
            Kolhapur Geospatial Locality Explorer
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Click on any locality pin to view pricing benchmarks and explore available properties
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
          <span>Center: Kolhapur City, MH (416001)</span>
        </div>
      </div>

      <div className="relative w-full h-[380px] sm:h-[440px] bg-slate-100 overflow-hidden select-none">
        {/* Stylized Map Grid & Roads graphic background */}
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        {/* Simulated Kolhapur river (Panchganga) curved line */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 0,80 Q 250,110 450,60 T 900,90" fill="none" stroke="#93c5fd" strokeWidth="18" opacity="0.6" />
          <text x="180" y="75" fill="#3b82f6" fontSize="11" fontWeight="bold" opacity="0.8">Panchganga River</text>
        </svg>

        {/* Locality Interactive Pins */}
        {localities.map((loc) => {
          const isSelected = activePin?.id === loc.id;
          return (
            <div
              key={loc.id}
              style={{ left: loc.x, top: loc.y }}
              className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <button
                onClick={() => {
                  setActivePin(loc);
                  if (onSelectLocality) onSelectLocality(loc.name);
                }}
                className={`group flex items-center gap-1.5 px-3 py-1.5 rounded-full shadow-lg transition transform hover:scale-110 ${
                  isSelected 
                    ? 'bg-sky-600 text-white ring-4 ring-sky-300' 
                    : 'bg-white hover:bg-slate-50 text-slate-900 border border-slate-300'
                }`}
              >
                <MapPin className={`w-3.5 h-3.5 ${isSelected ? 'text-white' : 'text-sky-600'}`} />
                <span className="text-xs font-bold whitespace-nowrap">{loc.name}</span>
                <span className={`text-[10px] font-semibold px-1.5 py-0.2 rounded-full ${
                  isSelected ? 'bg-sky-800 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {loc.rate}
                </span>
              </button>
            </div>
          );
        })}

        {/* Selected Locality Details Card floating over map */}
        {activePin && (
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-80 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl border border-slate-200 z-30 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600">Selected Locality</span>
                <h4 className="font-extrabold text-slate-900 text-base">{activePin.name}</h4>
              </div>
              <span className="text-xs font-black text-sky-700 bg-sky-50 px-2 py-1 rounded-md border border-sky-200">
                {activePin.rate}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">{activePin.desc}</p>
            <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">{activePin.listings}</span>
              <a 
                href="#properties"
                className="text-sky-600 font-bold hover:underline flex items-center gap-1"
              >
                Browse Listings <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
