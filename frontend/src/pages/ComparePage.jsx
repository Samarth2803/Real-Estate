import React, { useState, useEffect } from 'react';
import { Layers, Check, X, Building2, MapPin, Sparkles } from 'lucide-react';
import api from '../services/api';

export default function ComparePage() {
  const [allProperties, setAllProperties] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);

  useEffect(() => {
    api.get('/properties').then(res => {
      if (res.success && res.data.length >= 2) {
        setAllProperties(res.data);
        setSelectedIds([res.data[0]._id, res.data[1]._id]);
      }
    });
  }, []);

  const comparedProperties = allProperties.filter(p => selectedIds.includes(p._id));

  const addPropertyToCompare = (id) => {
    if (selectedIds.length < 4 && !selectedIds.includes(id)) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const removeProperty = (id) => {
    if (selectedIds.length > 2) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      alert('Please keep at least 2 properties to compare.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Decision Support</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Property Comparison Engine</h1>
        <p className="text-xs text-slate-500 mt-1">
          Evaluate specifications, pricing per sq.ft, and amenities side-by-side to make confident buying choices
        </p>
      </div>

      {/* Property Selector Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 mb-6 flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold text-slate-700">Add Property to Compare:</span>
        <select
          onChange={(e) => {
            if (e.target.value) addPropertyToCompare(e.target.value);
            e.target.value = '';
          }}
          className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
        >
          <option value="">Select a property...</option>
          {allProperties.map(p => (
            <option key={p._id} value={p._id} disabled={selectedIds.includes(p._id)}>
              {p.title} ({p.locality} - ₹{(p.price / 100000).toFixed(1)}L)
            </option>
          ))}
        </select>
        <span className="text-xs text-slate-400">({selectedIds.length}/4 selected)</span>
      </div>

      {/* Comparison Grid Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-xs text-left">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="p-4 w-48 font-bold text-slate-600 uppercase tracking-wider">Features</th>
              {comparedProperties.map(p => (
                <th key={p._id} className="p-4 min-w-[220px]">
                  <div className="relative">
                    <button
                      onClick={() => removeProperty(p._id)}
                      className="absolute -top-1 -right-1 text-slate-400 hover:text-rose-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <img
                      src={p.images?.[0] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80'}
                      alt={p.title}
                      className="w-full h-28 object-cover rounded-xl mb-2"
                    />
                    <div className="font-bold text-slate-900 text-sm line-clamp-1">{p.title}</div>
                    <div className="text-slate-500 text-[11px]">{p.locality}</div>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Price</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4 font-black text-slate-900 text-sm">
                  ₹{(p.price / 100000).toFixed(2)} Lakhs
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Price per sq.ft</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4 font-bold text-sky-600">
                  ₹{p.pricePerSqFt?.toLocaleString('en-IN')} / sq.ft
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Super Built-up Area</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4 font-medium text-slate-800">
                  {p.area} sq.ft
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">BHK Layout</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4 font-medium text-slate-800">
                  {p.bhk}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Bathrooms</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4 font-medium text-slate-800">
                  {p.bathrooms} Baths
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Property Age</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4 font-medium text-slate-800">
                  {p.propertyAge}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Furnishing</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4 font-medium text-slate-800">
                  {p.furnishing}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Parking</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4 font-medium text-slate-800">
                  {p.parking}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-700 bg-slate-50/50">Amenities</td>
              {comparedProperties.map(p => (
                <td key={p._id} className="p-4">
                  <div className="flex flex-wrap gap-1">
                    {p.amenities?.map((a, i) => (
                      <span key={i} className="px-2 py-0.5 bg-slate-100 rounded text-[10px] text-slate-600 font-medium">
                        {a}
                      </span>
                    )) || 'Standard'}
                  </div>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
