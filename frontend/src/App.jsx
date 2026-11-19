import React, { useState } from 'react';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import ChatbotWidget from './components/common/ChatbotWidget';
import PropertyMap from './components/common/PropertyMap';
import SearchPage from './pages/SearchPage';
import ValuationPage from './pages/ValuationPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';
import ComparePage from './pages/ComparePage';
import FavoritesPage from './pages/FavoritesPage';
import AuthPage from './pages/AuthPage';
import SellerDashboard from './pages/SellerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import { 
  Building2, 
  MapPin, 
  Search, 
  Heart, 
  Phone, 
  BedDouble, 
  Bath, 
  Maximize2, 
  CheckCircle2, 
  ShieldCheck, 
  TrendingUp, 
  Sparkles,
  ArrowRight,
  Home,
  Compass,
  Store
} from 'lucide-react';

function MainAppContent() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState(null);
  const [searchFilters, setSearchFilters] = useState({});
  const [favorites, setFavorites] = useState(['65e012345678901234567101', '65e012345678901234567103']);

  // Home page filter selections
  const [homeTab, setHomeTab] = useState('buy');
  const [homeLocality, setHomeLocality] = useState('');
  const [homeType, setHomeType] = useState('');
  const [homeBudget, setHomeBudget] = useState('');

  const navigateTo = (view, filters = {}) => {
    setSearchFilters(filters);
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const viewPropertyDetails = (id) => {
    setSelectedPropertyId(id);
    setCurrentView('details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleFavorite = (id) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const featuredProperties = [
    {
      _id: '65e012345678901234567101',
      title: "3 BHK Luxury Apartment in Rajarampuri",
      locality: "Rajarampuri 4th Lane, Kolhapur",
      type: "Flat / Apartment",
      price: "₹68.50 Lakhs",
      pricePerSqFt: "₹4,890 / sq.ft",
      bhk: "3 BHK",
      baths: 3,
      area: "1,400 sq.ft",
      parking: "Covered Parking",
      status: "Ready to Move",
      ownerType: "Direct Owner",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
    },
    {
      _id: '65e012345678901234567102',
      title: "2 BHK Premium Garden Flat in Tarabai Park",
      locality: "Tarabai Park Main Road, Kolhapur",
      type: "Flat / Apartment",
      price: "₹49.00 Lakhs",
      pricePerSqFt: "₹5,150 / sq.ft",
      bhk: "2 BHK",
      baths: 2,
      area: "950 sq.ft",
      parking: "Reserved Stilt",
      status: "Possession in 3 Mo",
      ownerType: "Verified Builder",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
    },
    {
      _id: '65e012345678901234567103',
      title: "Independent 4 BHK Royal Villa with Garden",
      locality: "Nagala Park, Kolhapur",
      type: "Bungalow / Villa",
      price: "₹1.45 Crore",
      pricePerSqFt: "₹6,300 / sq.ft",
      bhk: "4 BHK",
      baths: 4,
      area: "2,300 sq.ft",
      parking: "2 Covered Garages",
      status: "Ready to Move",
      ownerType: "Direct Owner",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=800&q=80",
    },
    {
      _id: '65e012345678901234567104',
      title: "Commercial Retail Showroom on Main Station Road",
      locality: "Station Road, Shahupuri, Kolhapur",
      type: "Commercial Space",
      price: "₹85.00 Lakhs",
      pricePerSqFt: "₹9,440 / sq.ft",
      bhk: "Shop",
      baths: 1,
      area: "900 sq.ft",
      parking: "Customer Parking",
      status: "High Footfall",
      ownerType: "Verified Agent",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    },
    {
      _id: '65e012345678901234567105',
      title: "2 BHK Riverfront View Apartment",
      locality: "Kasba Bawada, Kolhapur",
      type: "Flat / Apartment",
      price: "₹36.00 Lakhs",
      pricePerSqFt: "₹3,780 / sq.ft",
      bhk: "2 BHK",
      baths: 2,
      area: "950 sq.ft",
      parking: "Open Parking",
      status: "Ready to Move",
      ownerType: "Direct Owner",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
    },
    {
      _id: '65e012345678901234567106',
      title: "Collector NA Sanctioned Residential Plot",
      locality: "Ruikar Colony, Kolhapur",
      type: "Residential Plot",
      price: "₹42.00 Lakhs",
      pricePerSqFt: "₹2,100 / sq.ft",
      bhk: "Plot",
      baths: 0,
      area: "2,000 sq.ft",
      parking: "40ft Frontage",
      status: "Clear Title",
      ownerType: "Direct Owner",
      image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Navbar currentView={currentView} onNavigate={navigateTo} />

      <main className="flex-1">
        {/* Render View Based on State */}
        {currentView === 'home' && (
          <div>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-b from-sky-50 via-white to-slate-50 pt-12 pb-20 border-b border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
                  RealEstate Hub: <br />
                  <span className="text-sky-600">
                    Platform for Buyers and Sellers
                  </span>
                </h1>
                <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
                  Buy, rent, or sell verified residential flats, bungalows, plots, and commercial properties across Kolhapur and Western Maharashtra.
                </p>

                {/* Interactive Search Box */}
                <div className="mt-8 max-w-4xl mx-auto bg-white rounded-2xl shadow-xl shadow-slate-200/80 border border-slate-200 overflow-hidden text-left">
                  <div className="flex border-b border-slate-100 bg-slate-50/70 p-1.5 gap-1 text-sm font-semibold">
                    {[
                      { key: 'buy', label: 'Buy Properties' },
                      { key: 'rent', label: 'Rent / Lease' },
                      { key: 'commercial', label: 'Commercial' },
                      { key: 'plots', label: 'Plots / Land' }
                    ].map(tab => (
                      <button
                        key={tab.key}
                        onClick={() => setHomeTab(tab.key)}
                        className={`px-5 py-2.5 rounded-xl transition cursor-pointer ${
                          homeTab === tab.key
                            ? 'bg-white text-sky-700 shadow-xs border border-slate-200 font-bold'
                            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>

                  <div className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-4 gap-4 items-center">
                    <div className="border border-slate-200 rounded-xl p-2.5 bg-slate-50/50 hover:bg-white focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-500 transition">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">Locality in Kolhapur</label>
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                        <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
                        <select 
                          value={homeLocality}
                          onChange={(e) => setHomeLocality(e.target.value)}
                          className="w-full bg-transparent focus:outline-none cursor-pointer text-slate-800 text-sm"
                        >
                          <option value="">All Localities</option>
                          <option value="Rajarampuri">Rajarampuri</option>
                          <option value="Tarabai Park">Tarabai Park</option>
                          <option value="Shahupuri">Shahupuri</option>
                          <option value="Nagala Park">Nagala Park</option>
                          <option value="Kasba Bawada">Kasba Bawada</option>
                          <option value="Ruikar Colony">Ruikar Colony</option>
                        </select>
                      </div>
                    </div>

                    <div className="border border-slate-200 rounded-xl p-2.5 bg-slate-50/50 hover:bg-white focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-500 transition">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">Property Type</label>
                      <select 
                        value={homeType}
                        onChange={(e) => setHomeType(e.target.value)}
                        className="w-full bg-transparent focus:outline-none cursor-pointer text-slate-800 text-sm font-semibold"
                      >
                        <option value="">All Types</option>
                        <option value="Flat / Apartment">Flat / Apartment</option>
                        <option value="Bungalow / Villa">Bungalow / Villa</option>
                        <option value="Row House">Row House</option>
                        <option value="Commercial Space">Commercial Space</option>
                        <option value="Residential Plot">Residential Plot</option>
                      </select>
                    </div>

                    <div className="border border-slate-200 rounded-xl p-2.5 bg-slate-50/50 hover:bg-white focus-within:bg-white focus-within:ring-2 focus-within:ring-sky-500 transition">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">Budget Range</label>
                      <select 
                        value={homeBudget}
                        onChange={(e) => setHomeBudget(e.target.value)}
                        className="w-full bg-transparent focus:outline-none cursor-pointer text-slate-800 text-sm font-semibold"
                      >
                        <option value="">Any Budget</option>
                        <option value="3000000">Under ₹30 Lakhs</option>
                        <option value="5000000">Under ₹50 Lakhs</option>
                        <option value="7500000">Under ₹75 Lakhs</option>
                        <option value="10000000">Under ₹1.0 Crore</option>
                      </select>
                    </div>

                    <div>
                      <button 
                        onClick={() => navigateTo('search', {
                          locality: homeLocality,
                          propertyType: homeType,
                          maxPrice: homeBudget,
                          listingType: homeTab === 'rent' ? 'Rent' : 'Sale'
                        })}
                        className="w-full h-13 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-md shadow-sky-600/30 transition text-sm cursor-pointer"
                      >
                        <Search className="w-4 h-4" />
                        <span>Search Properties</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Trust Stats */}
                <div className="mt-12 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
                  <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-xs">
                    <div className="text-xl sm:text-2xl font-black text-slate-900">1,450+</div>
                    <div className="text-xs text-slate-500 font-medium">Verified Listings</div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-xs">
                    <div className="text-xl sm:text-2xl font-black text-slate-900">320+</div>
                    <div className="text-xs text-slate-500 font-medium">Registered Owners</div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-xs">
                    <div className="text-xl sm:text-2xl font-black text-slate-900">100% Free</div>
                    <div className="text-xs text-slate-500 font-medium">Direct Inquiries</div>
                  </div>
                  <div className="p-3 bg-white rounded-xl border border-slate-200/80 shadow-xs">
                    <div className="text-xl sm:text-2xl font-black text-slate-900">Kolhapur & MH</div>
                    <div className="text-xs text-slate-500 font-medium">Regional Network</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Explore by Category */}
            <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Explore by Category</h2>
                  <p className="text-sm text-slate-500 mt-1">Browse verified properties catering to every budget and need</p>
                </div>
                <button 
                  onClick={() => navigateTo('search')}
                  className="text-sky-600 font-bold text-sm hover:underline flex items-center gap-1 mt-2 sm:mt-0 cursor-pointer"
                >
                  View All Listings <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {[
                  { title: "Residential Flats", desc: "1, 2 & 3 BHK Apartments", count: "680+ Available", icon: Building2, type: 'Flat / Apartment' },
                  { title: "Villas & Bungalows", desc: "Independent luxury homes", count: "190+ Available", icon: Home, type: 'Bungalow / Villa' },
                  { title: "Residential Plots", desc: "NA sanctioned plots", count: "240+ Available", icon: Compass, type: 'Residential Plot' },
                  { title: "Commercial Spaces", desc: "Shops, showrooms & offices", count: "140+ Available", icon: Store, type: 'Commercial Space' }
                ].map((cat, idx) => {
                  const IconComp = cat.icon;
                  return (
                    <div 
                      key={idx} 
                      onClick={() => navigateTo('search', { propertyType: cat.type })}
                      className="bg-white p-5 rounded-2xl border border-slate-200 hover:border-sky-300 hover:shadow-lg transition cursor-pointer group"
                    >
                      <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4 group-hover:bg-sky-600 group-hover:text-white transition">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-base text-slate-900 group-hover:text-sky-600 transition">{cat.title}</h3>
                      <p className="text-xs text-slate-500 mt-0.5">{cat.desc}</p>
                      <div className="mt-3 text-xs font-semibold text-sky-600">{cat.count}</div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Featured Properties Grid */}
            <section id="properties" className="py-14 bg-slate-100/70 border-y border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Fresh on Market</span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Featured Listings in Kolhapur</h2>
                    <p className="text-sm text-slate-500 mt-1">Hand-picked, verified properties with accurate location details</p>
                  </div>
                  <button 
                    onClick={() => navigateTo('search')}
                    className="px-4 py-2 bg-sky-600 text-xs font-bold text-white hover:bg-sky-700 rounded-xl transition mt-3 sm:mt-0 cursor-pointer"
                  >
                    View All Properties
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {featuredProperties.map((property) => (
                    <div 
                      key={property._id} 
                      className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between group"
                    >
                      <div>
                        <div className="relative h-52 overflow-hidden bg-slate-200">
                          <img 
                            src={property.image} 
                            alt={property.title} 
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-500" 
                          />
                          <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                            <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 shadow-sm">
                              <CheckCircle2 className="w-3 h-3" /> Verified
                            </span>
                            <span className="px-2.5 py-1 rounded-md bg-slate-900/80 text-white text-[11px] font-semibold backdrop-blur-xs">
                              {property.ownerType}
                            </span>
                          </div>

                          <button 
                            onClick={() => toggleFavorite(property._id)}
                            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-700 hover:text-rose-600 flex items-center justify-center shadow-md transition cursor-pointer"
                          >
                            <Heart 
                              className={`w-5 h-5 ${favorites.includes(property._id) ? 'fill-rose-500 text-rose-500' : ''}`} 
                            />
                          </button>

                          <div className="absolute bottom-2.5 left-3 text-[11px] font-medium text-white bg-slate-900/70 px-2 py-0.5 rounded backdrop-blur-xs">
                            {property.status}
                          </div>
                        </div>

                        <div className="p-5">
                          <div className="flex items-baseline justify-between mb-1.5">
                            <span className="text-2xl font-black text-slate-900">{property.price}</span>
                            <span className="text-xs font-semibold text-slate-500">{property.pricePerSqFt}</span>
                          </div>

                          <h3 className="font-bold text-slate-900 text-base line-clamp-1 group-hover:text-sky-600 transition">
                            {property.title}
                          </h3>

                          <p className="flex items-center gap-1 text-xs text-slate-500 mt-1 mb-4">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span className="line-clamp-1">{property.locality}</span>
                          </p>

                          <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-100 text-xs text-slate-600 mb-2">
                            <div className="flex items-center gap-1.5">
                              <BedDouble className="w-4 h-4 text-sky-600" />
                              <span className="font-medium">{property.bhk}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Bath className="w-4 h-4 text-sky-600" />
                              <span className="font-medium">{property.baths} Baths</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Maximize2 className="w-4 h-4 text-sky-600" />
                              <span className="font-medium">{property.area}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="p-5 pt-0 flex items-center gap-2">
                        <button 
                          onClick={() => viewPropertyDetails(property._id)}
                          className="flex-1 py-2.5 px-3 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                        >
                          <Phone className="w-3.5 h-3.5" />
                          <span>Contact Owner</span>
                        </button>
                        <button 
                          onClick={() => viewPropertyDetails(property._id)}
                          className="py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition cursor-pointer"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Interactive Geospatial Map Section */}
            <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Location Intelligence</span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">Explore Kolhapur Localities</h2>
              </div>
              <PropertyMap onSelectLocality={(loc) => navigateTo('search', { locality: loc })} />
            </section>

            {/* Valuation Callout */}
            <section className="py-14 bg-sky-900 text-white relative overflow-hidden">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="max-w-xl text-center md:text-left">
                  <span className="inline-block px-3 py-1 rounded-full bg-sky-800 text-sky-300 text-xs font-bold uppercase tracking-wider mb-3">
                    Free AI Valuation Tool
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                    Curious what your Kolhapur property is worth today?
                  </h2>
                  <p className="mt-2 text-sm text-sky-200">
                    Estimate market price instantly based on locality trends, floor area, property age, and recent registry transactions.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3">
                  <button 
                    onClick={() => navigateTo('valuation')}
                    className="px-6 py-3.5 bg-amber-400 hover:bg-amber-500 text-slate-950 font-bold rounded-xl shadow-lg transition text-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-slate-950" />
                    <span>Estimate Property Value</span>
                  </button>
                  <button 
                    onClick={() => navigateTo('auth')}
                    className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition text-sm cursor-pointer"
                  >
                    List Property for Sale
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {currentView === 'search' && (
          <SearchPage initialFilters={searchFilters} />
        )}

        {currentView === 'details' && (
          <PropertyDetailsPage 
            propertyId={selectedPropertyId} 
            onBack={() => setCurrentView('search')} 
          />
        )}

        {currentView === 'valuation' && (
          <ValuationPage />
        )}

        {currentView === 'compare' && (
          <ComparePage />
        )}

        {currentView === 'favorites' && (
          <FavoritesPage onViewProperty={viewPropertyDetails} />
        )}

        {currentView === 'auth' && (
          <AuthPage onLoginSuccess={() => setCurrentView('home')} />
        )}

        {currentView === 'seller-dashboard' && (
          <SellerDashboard />
        )}

        {currentView === 'admin-dashboard' && (
          <AdminDashboard />
        )}
      </main>

      {/* Floating AI Real Estate Assistant Chatbot */}
      <ChatbotWidget />

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainAppContent />
    </AuthProvider>
  );
}
