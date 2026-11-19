import React, { useState } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Building2, 
  Maximize2, 
  BedDouble, 
  Bath, 
  CheckCircle2, 
  TrendingUp, 
  ShieldAlert, 
  HelpCircle,
  Cpu
} from 'lucide-react';
import api from '../services/api';

export default function ValuationPage() {
  const [formData, setFormData] = useState({
    city: 'Kolhapur',
    locality: 'Rajarampuri',
    propertyType: 'Flat / Apartment',
    area: 1150,
    bhk: '2 BHK',
    bathrooms: 2,
    propertyAge: '1-3 years',
    furnishing: 'Semi-Furnished',
    parking: '1 Covered',
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handlePredict = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await api.post('/predictions/predict', formData);
      if (res.success && res.data) {
        setResult(res.data);
      }
    } catch (err) {
      setError(err.parsedMessage || 'Valuation failed. Please check inputs.');
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (val) => {
    if (!val) return '₹0';
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Crore`;
    }
    return `₹${(val / 100000).toFixed(2)} Lakhs`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-bold mb-3 border border-amber-200">
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          Data-Backed Property Valuation Engine
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
          AI Property Price Estimator
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Calculate fair market valuation for residential flats, bungalows, and plots in Kolhapur based on registered transactions, locality benchmarks, and structural parameters.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Input Form Column (7 Cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-sky-600" />
            Enter Property Specifications
          </h2>

          <form onSubmit={handlePredict} className="space-y-5 text-xs">
            {/* City & Locality */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">City</label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Kolhapur">Kolhapur (Primary Focus)</option>
                  <option value="Pune">Pune</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Sangli">Sangli</option>
                  <option value="Satara">Satara</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">Locality</label>
                <select
                  value={formData.locality}
                  onChange={(e) => setFormData({ ...formData, locality: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Rajarampuri">Rajarampuri (Avg ₹4,850/sq.ft)</option>
                  <option value="Tarabai Park">Tarabai Park (Avg ₹5,900/sq.ft)</option>
                  <option value="Shahupuri">Shahupuri (Avg ₹6,300/sq.ft)</option>
                  <option value="Nagala Park">Nagala Park (Avg ₹5,400/sq.ft)</option>
                  <option value="Kasba Bawada">Kasba Bawada (Avg ₹3,800/sq.ft)</option>
                  <option value="Ruikar Colony">Ruikar Colony (Avg ₹4,400/sq.ft)</option>
                  <option value="Kalamba">Kalamba (Avg ₹3,400/sq.ft)</option>
                  <option value="New Shahupuri">New Shahupuri (Avg ₹5,100/sq.ft)</option>
                </select>
              </div>
            </div>

            {/* Property Type & Area */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">Property Type</label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Flat / Apartment">Flat / Apartment</option>
                  <option value="Bungalow / Villa">Bungalow / Villa</option>
                  <option value="Row House">Row House</option>
                  <option value="Commercial Space">Commercial Space</option>
                  <option value="Residential Plot">Residential Plot</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">Super Built-up Area (sq.ft)</label>
                <div className="relative">
                  <input
                    type="number"
                    min="200"
                    max="15000"
                    required
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                  <span className="absolute right-3.5 top-2.5 text-slate-400 font-semibold">sq.ft</span>
                </div>
              </div>
            </div>

            {/* BHK & Bathrooms */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">BHK Configuration</label>
                <select
                  value={formData.bhk}
                  onChange={(e) => setFormData({ ...formData, bhk: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="1 BHK">1 BHK</option>
                  <option value="2 BHK">2 BHK</option>
                  <option value="3 BHK">3 BHK</option>
                  <option value="4 BHK">4 BHK</option>
                  <option value="5+ BHK">5+ BHK</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">Bathrooms</label>
                <select
                  value={formData.bathrooms}
                  onChange={(e) => setFormData({ ...formData, bathrooms: Number(e.target.value) })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value={1}>1 Bathroom</option>
                  <option value={2}>2 Bathrooms</option>
                  <option value={3}>3 Bathrooms</option>
                  <option value={4}>4+ Bathrooms</option>
                </select>
              </div>
            </div>

            {/* Age, Furnishing & Parking */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">Property Age</label>
                <select
                  value={formData.propertyAge}
                  onChange={(e) => setFormData({ ...formData, propertyAge: e.target.value })}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="New (0-1 yrs)">New (0-1 yrs)</option>
                  <option value="1-3 years">1-3 years</option>
                  <option value="3-5 years">3-5 years</option>
                  <option value="5-10 years">5-10 years</option>
                  <option value="10+ years">10+ years</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">Furnishing</label>
                <select
                  value={formData.furnishing}
                  onChange={(e) => setFormData({ ...formData, furnishing: e.target.value })}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="Unfurnished">Unfurnished</option>
                  <option value="Semi-Furnished">Semi-Furnished</option>
                  <option value="Fully Furnished">Fully Furnished</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 uppercase tracking-wider mb-1.5">Parking</label>
                <select
                  value={formData.parking}
                  onChange={(e) => setFormData({ ...formData, parking: e.target.value })}
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                >
                  <option value="1 Covered">1 Covered Car</option>
                  <option value="2 Covered">2 Covered Cars</option>
                  <option value="Open Parking">Open Parking</option>
                  <option value="None">None</option>
                </select>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 text-rose-700 rounded-xl border border-rose-200 font-medium">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-extrabold rounded-xl text-sm shadow-md shadow-sky-600/25 transition flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin"></span>
                  <span>Executing Regression Model...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>Estimate Market Value</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Results Column (5 Cols) */}
        <div className="lg:col-span-5 space-y-6">
          {result ? (
            <div className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-200 shadow-md space-y-6 animate-in fade-in zoom-in-95">
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                  <span className="font-semibold uppercase tracking-wider">Estimated Market Value</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">
                    {(result.confidenceScore * 100).toFixed(0)}% Model Confidence
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-black text-slate-900">
                  {formatPrice(result.predictedPrice)}
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mt-1">
                  <span>Price Range: <strong>{formatPrice(result.priceRange?.min)}</strong> – <strong>{formatPrice(result.priceRange?.max)}</strong></span>
                </div>
              </div>

              {/* Rate per sqft badge */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <span className="text-xs text-slate-600 font-medium">Derived Rate per sq.ft</span>
                <span className="text-base font-extrabold text-sky-600">
                  ₹{result.pricePerSqFt?.toLocaleString('en-IN')} / sq.ft
                </span>
              </div>

              {/* Influencing factors */}
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 mb-3">
                  Key Valuation Drivers
                </h4>
                <div className="space-y-2">
                  {result.influencingFactors?.map((item, idx) => (
                    <div key={idx} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/80 text-xs">
                      <div className="font-bold text-slate-900">{item.factor}</div>
                      <div className="text-slate-500 mt-0.5">{item.impact}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model details badge */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1 font-mono">
                  <Cpu className="w-3.5 h-3.5 text-sky-600" />
                  {result.modelUsed}
                </span>
              </div>

              {/* Legal Disclaimer */}
              <p className="text-[10px] text-slate-400 italic leading-relaxed pt-1">
                {result.disclaimer}
              </p>
            </div>
          ) : (
            <div className="bg-white p-8 rounded-2xl border border-dashed border-slate-300 text-center text-slate-500 space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center mx-auto">
                <Sparkles className="w-7 h-7 text-amber-500" />
              </div>
              <h3 className="font-bold text-slate-800 text-base">Instant Property Evaluation</h3>
              <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
                Fill in the property details on the left and click <strong>"Estimate Market Value"</strong> to view real-time valuation, price bounds, and key drivers.
              </p>
              <div className="text-[11px] text-slate-400 bg-slate-50 p-3 rounded-xl border border-slate-200">
                Trained on registered real estate records for <strong>Kolhapur, Pune, and western Maharashtra</strong>.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
