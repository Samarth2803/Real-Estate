import React, { useState, useEffect } from 'react';
import { Heart, Trash2, MapPin, Building2, Phone, BedDouble, Bath, Maximize2 } from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function FavoritesPage({ onViewProperty }) {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadFavorites = async () => {
    setLoading(true);
    try {
      if (user) {
        const res = await api.get('/favorites');
        if (res.success) setFavorites(res.data.map(f => f.property).filter(Boolean));
      } else {
        // Fallback demo favorites for guests
        const res = await api.get('/properties');
        if (res.success) setFavorites(res.data.slice(0, 2));
      }
    } catch (err) {
      console.error('Failed to load favorites:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFavorites();
  }, [user]);

  const removeFavorite = async (id) => {
    try {
      if (user) await api.delete(`/favorites/${id}`);
      setFavorites(favorites.filter(p => p._id !== id));
    } catch (err) {
      setFavorites(favorites.filter(p => p._id !== id));
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center gap-2">
          <Heart className="w-7 h-7 text-rose-500 fill-rose-500" />
          Saved Properties
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Your shortlisted Kolhapur listings for easy comparison and direct seller contact
        </p>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400">
          <span className="w-8 h-8 rounded-full border-4 border-sky-500 border-t-transparent animate-spin inline-block mb-2"></span>
          <p className="text-xs font-semibold">Loading saved listings...</p>
        </div>
      ) : favorites.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <Heart className="w-12 h-12 text-slate-300 mx-auto mb-3" />
          <h3 className="font-bold text-slate-800 text-sm">No saved properties yet</h3>
          <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
            Click the heart icon on any listing card while browsing to save it here.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map(property => (
            <div
              key={property._id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 bg-slate-100">
                  <img
                    src={property.images?.[0] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80'}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    onClick={() => removeFavorite(property._id)}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-rose-600 hover:bg-rose-50 flex items-center justify-center shadow-md transition"
                    title="Remove from favorites"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-4">
                  <div className="text-xl font-black text-slate-900 mb-1">
                    ₹{(property.price / 100000).toFixed(2)} Lakhs
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm line-clamp-1">{property.title}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1 mb-3">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{property.locality}, Kolhapur</span>
                  </p>
                  <div className="flex items-center gap-4 text-xs text-slate-600 py-2 border-y border-slate-100">
                    <span>{property.bhk}</span>
                    <span>{property.area} sq.ft</span>
                    <span>{property.propertyAge}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 pt-0 flex gap-2">
                <button
                  onClick={() => onViewProperty && onViewProperty(property._id)}
                  className="flex-1 py-2 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs transition"
                >
                  View Full Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
