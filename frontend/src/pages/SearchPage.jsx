import React, { useState, useEffect } from 'react';
import { 
  Search, 
  MapPin, 
  Filter, 
  BedDouble, 
  Bath, 
  Maximize2, 
  Heart, 
  Phone, 
  CheckCircle2, 
  Sparkles, 
  SlidersHorizontal,
  ArrowUpDown,
  Building2
} from 'lucide-react';
import api from '../services/api';

export default function SearchPage({ initialFilters = {} }) {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [totalCount, setTotalCount] = useState(0);

  // Filters State
  const [locality, setLocality] = useState(initialFilters.locality || '');
  const [propertyType, setPropertyType] = useState(initialFilters.propertyType || '');
  const [listingType, setListingType] = useState(initialFilters.listingType || '');
  const [bhk, setBhk] = useState(initialFilters.bhk || '');
  const [maxPrice, setMaxPrice] = useState(initialFilters.maxPrice || '');
  const [sort, setSort] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState([1]);

  // Selected property for inquiry modal
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [inquiryForm, setInquiryForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [inquirySuccess, setInquirySuccess] = useState(false);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const params = {};
      if (locality) params.locality = locality;
      if (propertyType) params.propertyType = propertyType;
      if (listingType) params.listingType = listingType;
      if (bhk) params.bhk = bhk;
      if (maxPrice) params.maxPrice = maxPrice;
      if (sort) params.sort = sort;
      if (searchQuery) params.search = searchQuery;

      const res = await api.get('/properties', { params });
      if (res.success) {
        setProperties(res.data);
        setTotalCount(res.total);
      }
    } catch (err) {
      console.error('Failed to fetch properties:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, [locality, propertyType, listingType, bhk, maxPrice, sort]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProperties();
  };

  const handleInquirySubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/inquiries', {
        propertyId: selectedProperty._id,
        ...inquiryForm
      });
      setInquirySuccess(true);
      setTimeout(() => {
        setSelectedProperty(null);
        setInquirySuccess(false);
        setInquiryForm({ name: '', email: '', phone: '', message: '' });
      }, 2000);
    } catch (err) {
      alert('Failed to send inquiry. Please try again.');
    }
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Properties for Sale & Rent in Kolhapur
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Showing <strong className="text-slate-900">{totalCount}</strong> verified properties matching your criteria
          </p>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-3">
          <span className="text-xs font-semibold text-slate-500 flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5" /> Sort:
          </span>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer shadow-xs"
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="area_desc">Largest Area</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Left Filter Sidebar */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs h-fit space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-sky-600" />
              Filter Listings
            </h3>
            <button
              onClick={() => {
                setLocality('');
                setPropertyType('');
                setListingType('');
                setBhk('');
                setMaxPrice('');
                setSearchQuery('');
              }}
              className="text-xs text-sky-600 font-semibold hover:underline"
            >
              Reset All
            </button>
          </div>

          {/* Search Keywords */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Search</label>
            <form onSubmit={handleSearchSubmit} className="relative">
              <input
                type="text"
                placeholder="Takala, Near CBS, 2 BHK..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-8 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3" />
            </form>
          </div>

          {/* Listing Type (Buy / Rent) */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Purpose</label>
            <div className="grid grid-cols-2 gap-2">
              {['', 'Sale', 'Rent'].map((type) => (
                <button
                  key={type}
                  onClick={() => setListingType(type)}
                  className={`py-2 px-3 text-xs font-bold rounded-xl transition ${
                    listingType === type
                      ? 'bg-sky-600 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {type === '' ? 'All Purpose' : type === 'Sale' ? 'Buy' : 'Rent'}
                </button>
              ))}
            </div>
          </div>

          {/* Kolhapur Locality */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Locality</label>
            <select
              value={locality}
              onChange={(e) => setLocality(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
            >
              <option value="">All Localities in Kolhapur</option>
              <option value="Rajarampuri">Rajarampuri</option>
              <option value="Tarabai Park">Tarabai Park</option>
              <option value="Shahupuri">Shahupuri</option>
              <option value="Nagala Park">Nagala Park</option>
              <option value="Kasba Bawada">Kasba Bawada</option>
              <option value="Ruikar Colony">Ruikar Colony</option>
              <option value="Kalamba">Kalamba</option>
            </select>
          </div>

          {/* Property Type */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Property Type</label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
            >
              <option value="">All Types</option>
              <option value="Flat / Apartment">Flat / Apartment</option>
              <option value="Bungalow / Villa">Bungalow / Villa</option>
              <option value="Row House">Row House</option>
              <option value="Commercial Space">Commercial Space</option>
              <option value="Residential Plot">Residential Plot</option>
            </select>
          </div>

          {/* BHK Configuration */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">BHK</label>
            <div className="grid grid-cols-3 gap-2">
              {['1 BHK', '2 BHK', '3 BHK', '4 BHK', 'Plot'].map((item) => (
                <button
                  key={item}
                  onClick={() => setBhk(bhk === item ? '' : item)}
                  className={`py-2 px-1 text-xs font-semibold rounded-lg text-center transition ${
                    bhk === item
                      ? 'bg-sky-600 text-white font-bold'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Max Budget */}
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Max Budget</label>
            <select
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 cursor-pointer"
            >
              <option value="">Any Budget</option>
              <option value="3000000">Up to ₹30 Lakhs</option>
              <option value="5000000">Up to ₹50 Lakhs</option>
              <option value="7500000">Up to ₹75 Lakhs</option>
              <option value="10000000">Up to ₹1.0 Crore</option>
              <option value="15000000">Up to ₹1.5 Crore</option>
            </select>
          </div>
        </div>

        {/* Right Listings Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400">
              <span className="w-8 h-8 rounded-full border-4 border-sky-500 border-t-transparent animate-spin mb-3"></span>
              <p className="text-sm font-semibold">Loading verified properties...</p>
            </div>
          ) : properties.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
              <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800">No properties matched your filters</h3>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Try widening your budget range or clearing some filters to see available listings in Kolhapur.
              </p>
              <button
                onClick={() => {
                  setLocality('');
                  setPropertyType('');
                  setListingType('');
                  setBhk('');
                  setMaxPrice('');
                }}
                className="mt-4 px-4 py-2 bg-sky-600 text-white text-xs font-bold rounded-xl"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {properties.map((property) => (
                <div
                  key={property._id}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200 hover:border-sky-300 hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Image Container */}
                    <div className="relative h-48 overflow-hidden bg-slate-100">
                      <img
                        src={property.images?.[0] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80'}
                        alt={property.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />

                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                        <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-[10px] font-bold flex items-center gap-1 shadow-sm">
                          <CheckCircle2 className="w-3 h-3" /> Verified
                        </span>
                        <span className="px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[10px] font-semibold backdrop-blur-xs">
                          {property.ownerType || 'Direct Owner'}
                        </span>
                      </div>

                      <button
                        onClick={() => toggleFavorite(property._id)}
                        className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-rose-600 flex items-center justify-center shadow-md transition"
                      >
                        <Heart
                          className={`w-4 h-4 ${favorites.includes(property._id) ? 'fill-rose-500 text-rose-500' : ''}`}
                        />
                      </button>

                      <div className="absolute bottom-2.5 left-3 text-[10px] font-medium text-white bg-slate-900/70 px-2 py-0.5 rounded backdrop-blur-xs">
                        {property.propertyAge || 'Ready to Move'}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-4">
                      <div className="flex items-baseline justify-between mb-1">
                        <span className="text-xl font-black text-slate-900">
                          {property.listingType === 'Rent'
                            ? `₹${property.price.toLocaleString('en-IN')}/mo`
                            : property.price >= 10000000
                            ? `₹${(property.price / 10000000).toFixed(2)} Cr`
                            : `₹${(property.price / 100000).toFixed(2)} Lac`}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-500">
                          ₹{property.pricePerSqFt?.toLocaleString('en-IN')} / sq.ft
                        </span>
                      </div>

                      <h3 className="font-bold text-slate-900 text-sm line-clamp-1 group-hover:text-sky-600 transition">
                        {property.title}
                      </h3>

                      <p className="flex items-center gap-1 text-xs text-slate-500 mt-1 mb-3">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="line-clamp-1">{property.locality}, {property.city}</span>
                      </p>

                      <div className="grid grid-cols-3 gap-2 py-2.5 border-y border-slate-100 text-xs text-slate-600 mb-3">
                        <div className="flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5 text-sky-600" />
                          <span>{property.bhk}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Bath className="w-3.5 h-3.5 text-sky-600" />
                          <span>{property.bathrooms} Baths</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Maximize2 className="w-3.5 h-3.5 text-sky-600" />
                          <span>{property.area} sq.ft</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                        {property.description}
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="p-4 pt-0 flex gap-2">
                    <button
                      onClick={() => setSelectedProperty(property)}
                      className="flex-1 py-2.5 px-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Contact Owner</span>
                    </button>
                    <a
                      href={`#property-${property._id}`}
                      className="py-2.5 px-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition"
                    >
                      Details
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Contact Owner Modal */}
      {selectedProperty && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Contact Owner / Consultant
            </h3>
            <p className="text-xs text-slate-500 mb-4 line-clamp-1">
              Inquiring about: {selectedProperty.title}
            </p>

            {inquirySuccess ? (
              <div className="p-6 bg-emerald-50 text-emerald-800 rounded-xl text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-bold text-sm">Inquiry Sent Successfully!</h4>
                <p className="text-xs mt-1">The seller will contact you shortly via phone or WhatsApp.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Patil"
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. rahul@gmail.com"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98220 XXXXX"
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Message</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="I am interested in this property. Please share site visit timings."
                    value={inquiryForm.message}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, message: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  ></textarea>
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProperty(null)}
                    className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-xs"
                  >
                    Send Direct Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
