import React, { useState } from 'react';
import { 
  Building2, 
  MapPin, 
  User, 
  PlusCircle, 
  Heart, 
  Layers, 
  Sparkles, 
  LogOut, 
  ShieldCheck,
  ChevronDown
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function Navbar({ currentView, onNavigate }) {
  const [city, setCity] = useState('Kolhapur');
  const { user, logout } = useAuth();
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
        {/* Brand & City Picker */}
        <div className="flex items-center gap-6">
          <button 
            onClick={() => onNavigate('home')} 
            className="flex items-center gap-2.5 group text-left cursor-pointer"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-600/25 group-hover:bg-sky-700 transition">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 group-hover:text-sky-600 transition">
                RealEstate<span className="text-sky-600">Hub</span>
              </span>
              <p className="text-[10px] text-slate-500 font-medium tracking-wide leading-none -mt-0.5">
                Kolhapur & Western MH
              </p>
            </div>
          </button>

          {/* City Selector Pill */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 border border-slate-200/60 text-xs font-semibold text-slate-700 cursor-pointer transition">
            <MapPin className="w-3.5 h-3.5 text-sky-600" />
            <select 
              value={city} 
              onChange={(e) => setCity(e.target.value)}
              className="bg-transparent border-none outline-none font-semibold text-slate-700 cursor-pointer pr-1"
            >
              <option value="Kolhapur">Kolhapur</option>
              <option value="Pune">Pune</option>
              <option value="Mumbai">Mumbai</option>
              <option value="Sangli">Sangli</option>
              <option value="Satara">Satara</option>
            </select>
          </div>
        </div>

        {/* Primary Real Estate Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
          <button 
            onClick={() => onNavigate('search', { listingType: 'Sale' })}
            className={`transition cursor-pointer ${currentView === 'search' ? 'text-sky-600 font-bold' : 'hover:text-sky-600'}`}
          >
            Buy
          </button>
          <button 
            onClick={() => onNavigate('search', { listingType: 'Rent' })}
            className="hover:text-sky-600 transition cursor-pointer"
          >
            Rent
          </button>
          <button 
            onClick={() => onNavigate('search', { propertyType: 'Commercial Space' })}
            className="hover:text-sky-600 transition cursor-pointer"
          >
            Commercial
          </button>
          <button 
            onClick={() => onNavigate('compare')}
            className={`transition cursor-pointer ${currentView === 'compare' ? 'text-sky-600 font-bold' : 'hover:text-sky-600'}`}
          >
            Compare
          </button>
          <button 
            onClick={() => onNavigate('valuation')}
            className={`transition cursor-pointer flex items-center gap-1.5 ${currentView === 'valuation' ? 'text-sky-600 font-bold' : 'hover:text-sky-600'}`}
          >
            <span>Property Valuation</span>
            <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 px-1.5 py-0.2 rounded-full border border-emerald-200">
              Free
            </span>
          </button>
        </nav>

        {/* Action CTAs & Auth */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onNavigate('favorites')} 
            className="p-2 text-slate-500 hover:text-rose-600 hover:bg-slate-100 rounded-lg transition relative cursor-pointer"
            title="Saved Properties"
          >
            <Heart className="w-5 h-5" />
          </button>

          {user ? (
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2 p-1.5 pr-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition cursor-pointer text-xs font-bold text-slate-800"
              >
                <div className="w-7 h-7 rounded-lg bg-sky-600 text-white flex items-center justify-center font-bold">
                  {user.name.charAt(0)}
                </div>
                <span className="hidden sm:inline-block max-w-[100px] truncate">{user.name}</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-200 py-1.5 text-xs z-50 animate-in fade-in zoom-in-95">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <div className="font-bold text-slate-900">{user.name}</div>
                    <div className="text-[11px] text-slate-500 capitalize">{user.role} Account</div>
                  </div>

                  {user.role === 'seller' && (
                    <button
                      onClick={() => { onNavigate('seller-dashboard'); setUserMenuOpen(false); }}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 font-medium text-slate-700 flex items-center gap-2"
                    >
                      <Building2 className="w-4 h-4 text-sky-600" /> Seller Dashboard
                    </button>
                  )}

                  {user.role === 'admin' && (
                    <button
                      onClick={() => { onNavigate('admin-dashboard'); setUserMenuOpen(false); }}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 font-medium text-slate-700 flex items-center gap-2"
                    >
                      <ShieldCheck className="w-4 h-4 text-sky-600" /> Admin Console
                    </button>
                  )}

                  <button
                    onClick={() => { onNavigate('favorites'); setUserMenuOpen(false); }}
                    className="w-full text-left px-3.5 py-2 hover:bg-slate-50 font-medium text-slate-700 flex items-center gap-2"
                  >
                    <Heart className="w-4 h-4 text-rose-500" /> Saved Properties
                  </button>

                  <button
                    onClick={() => { logout(); setUserMenuOpen(false); }}
                    className="w-full text-left px-3.5 py-2 hover:bg-rose-50 font-bold text-rose-600 flex items-center gap-2 border-t border-slate-100"
                  >
                    <LogOut className="w-4 h-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('auth')}
              className="px-3.5 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition flex items-center gap-1.5 cursor-pointer"
            >
              <User className="w-4 h-4 text-slate-500" />
              <span>Sign In</span>
            </button>
          )}

          <button 
            onClick={() => onNavigate(user?.role === 'seller' ? 'seller-dashboard' : 'auth')}
            className="px-4 py-2 text-sm font-bold text-white bg-sky-600 hover:bg-sky-700 rounded-xl shadow-sm shadow-sky-600/30 transition flex items-center gap-1.5 cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Post Property</span>
            <span className="sm:hidden">Post</span>
            <span className="ml-1 text-[10px] uppercase font-extrabold bg-amber-400 text-amber-950 px-1.5 py-0.2 rounded-sm">
              Free
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
