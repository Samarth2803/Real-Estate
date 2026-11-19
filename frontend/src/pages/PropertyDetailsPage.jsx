import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  MapPin, 
  BedDouble, 
  Bath, 
  Maximize2, 
  Car, 
  CheckCircle2, 
  Heart, 
  Phone, 
  TrendingUp, 
  ShieldCheck, 
  Share2, 
  Calendar, 
  ArrowLeft,
  Sparkles,
  Layers,
  Compass
} from 'lucide-react';
import api from '../services/api';

export default function PropertyDetailsPage({ propertyId, onBack }) {
  const [property, setProperty] = useState(null);
  const [investment, setInvestment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImage, setActiveImage] = useState(0);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryData, setInquiryData] = useState({ name: '', email: '', phone: '', message: '' });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const propRes = await api.get(`/properties/${propertyId}`);
        if (propRes.success) {
          setProperty(propRes.data);
        }

        const investRes = await api.get(`/analytics/investment/${propertyId}`);
        if (investRes.success) {
          setInvestment(investRes.data);
        }
      } catch (err) {
        console.error('Failed to load property details:', err);
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      fetchData();
    }
  }, [propertyId]);

  const handleInquiry = async (e) => {
    e.preventDefault();
    try {
      await api.post('/inquiries', {
        propertyId,
        ...inquiryData,
      });
      setInquirySent(true);
    } catch (err) {
      alert('Failed to send inquiry.');
    }
  };

  if (loading) {
    return (
      <div className="py-24 text-center">
        <span className="w-8 h-8 rounded-full border-4 border-sky-500 border-t-transparent animate-spin inline-block mb-3"></span>
        <p className="text-sm font-semibold text-slate-500">Loading property specifications...</p>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="py-24 text-center">
        <p className="text-base font-bold text-slate-700">Property not found</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-bold">
          Back to Listings
        </button>
      </div>
    );
  }

  const formatPrice = (p) => {
    if (p >= 10000000) return `₹${(p / 10000000).toFixed(2)} Crore`;
    return `₹${(p / 100000).toFixed(2)} Lakhs`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back button */}
      <button 
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-sky-600 transition"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Search Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
          {/* Title & Price Header */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified Listing
                </span>
                <span className="px-2.5 py-1 rounded-md bg-sky-100 text-sky-800 text-[11px] font-bold">
                  {property.propertyType}
                </span>
              </div>
              <div className="text-right">
                <div className="text-2xl sm:text-3xl font-black text-slate-900">
                  {property.listingType === 'Rent' ? `₹${property.price.toLocaleString('en-IN')}/mo` : formatPrice(property.price)}
                </div>
                <div className="text-xs text-slate-500 font-semibold">
                  ₹{property.pricePerSqFt?.toLocaleString('en-IN')} / sq.ft
                </div>
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-2">
              {property.title}
            </h1>
            <p className="flex items-center gap-1.5 text-xs text-slate-500 mt-2">
              <MapPin className="w-4 h-4 text-sky-600 shrink-0" />
              <span>{property.address}, {property.locality}, {property.city} - {property.pincode}</span>
            </p>
          </div>

          {/* Image Gallery */}
          <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-xs">
            <div className="relative h-72 sm:h-96 bg-slate-900">
              <img 
                src={property.images?.[activeImage] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'} 
                alt={property.title}
                className="w-full h-full object-cover"
              />
            </div>
            {property.images && property.images.length > 1 && (
              <div className="p-3 bg-slate-50 border-t border-slate-200 flex gap-2 overflow-x-auto">
                {property.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 transition ${
                      activeImage === i ? 'border-sky-600' : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Key Specifications Grid */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-4">
              Property Overview & Specifications
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-semibold block">Configuration</span>
                <span className="text-slate-900 font-bold text-sm mt-0.5 block">{property.bhk}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-semibold block">Super Area</span>
                <span className="text-slate-900 font-bold text-sm mt-0.5 block">{property.area} sq.ft</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-semibold block">Bathrooms</span>
                <span className="text-slate-900 font-bold text-sm mt-0.5 block">{property.bathrooms} Baths</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-semibold block">Parking</span>
                <span className="text-slate-900 font-bold text-sm mt-0.5 block">{property.parking}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-semibold block">Furnishing</span>
                <span className="text-slate-900 font-bold text-sm mt-0.5 block">{property.furnishing}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-semibold block">Property Age</span>
                <span className="text-slate-900 font-bold text-sm mt-0.5 block">{property.propertyAge}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-semibold block">Floor</span>
                <span className="text-slate-900 font-bold text-sm mt-0.5 block">{property.floor} of {property.totalFloors}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-xl">
                <span className="text-slate-400 font-semibold block">Ownership</span>
                <span className="text-slate-900 font-bold text-sm mt-0.5 block">{property.ownerType}</span>
              </div>
            </div>
          </div>

          {/* Detailed Description */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider mb-3">
              Description & Highlights
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
              {property.description}
            </p>

            {property.amenities && property.amenities.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-100">
                <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
                  Amenities & Facilities
                </h4>
                <div className="flex flex-wrap gap-2">
                  {property.amenities.map((item, idx) => (
                    <span 
                      key={idx}
                      className="px-3 py-1.5 rounded-lg bg-sky-50 text-sky-800 text-xs font-semibold border border-sky-100 flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-sky-600" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Investment Analytics Card */}
          {investment && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                  Investment & Rental Yield Analysis
                </h3>
                <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  {investment.riskAssessment?.overallRisk} Risk Profile
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <span className="text-slate-500 block">Gross Rental Yield</span>
                  <span className="text-base font-extrabold text-slate-900 mt-1 block">
                    {investment.rentalAnalytics?.grossRentalYield}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">
                    ~{investment.rentalAnalytics?.estimatedMonthlyRent} / month
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <span className="text-slate-500 block">Projected 5-Yr Gain</span>
                  <span className="text-base font-extrabold text-emerald-600 mt-1 block">
                    +{investment.capitalGrowth?.projected5YearGain}
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">
                    Based on {investment.capitalGrowth?.expectedCAGR}
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200/60">
                  <span className="text-slate-500 block">Locality Benchmark Rate</span>
                  <span className="text-base font-extrabold text-sky-600 mt-1 block">
                    ₹{investment.localityMedianRate?.toLocaleString('en-IN')}/sq.ft
                  </span>
                  <span className="text-[11px] text-slate-400 mt-0.5 block">
                    Variance: {investment.priceVarianceVsLocality}
                  </span>
                </div>
              </div>

              {investment.riskAssessment?.riskFactors && (
                <div className="pt-2">
                  <h5 className="font-bold text-[11px] text-slate-700 mb-1">Risk Factors & Insights:</h5>
                  <ul className="text-xs text-slate-500 space-y-1">
                    {investment.riskAssessment.riskFactors.map((r, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <span className="text-sky-500 font-bold">•</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Sidebar (4 cols) - Seller Contact Card */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-md sticky top-24">
            <h3 className="font-bold text-slate-900 text-sm mb-1">
              Contact Property Consultant
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Direct connection with verified owner / agent
            </p>

            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 mb-4">
              <div className="w-10 h-10 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center shrink-0">
                {property.sellerName?.charAt(0) || 'P'}
              </div>
              <div className="text-xs">
                <div className="font-bold text-slate-900">{property.sellerName}</div>
                <div className="text-slate-500">{property.ownerType} · Kolhapur</div>
              </div>
            </div>

            {inquirySent ? (
              <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl text-center text-xs">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto mb-1.5" />
                <div className="font-bold">Inquiry Sent!</div>
                <div className="text-slate-600 mt-1">The owner will contact you shortly.</div>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="space-y-3 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Patil"
                    value={inquiryData.name}
                    onChange={(e) => setInquiryData({ ...inquiryData, name: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98220 XXXXX"
                    value={inquiryData.phone}
                    onChange={(e) => setInquiryData({ ...inquiryData, phone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Email</label>
                  <input
                    type="email"
                    required
                    placeholder="rahul@gmail.com"
                    value={inquiryData.email}
                    onChange={(e) => setInquiryData({ ...inquiryData, email: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Message</label>
                  <textarea
                    rows={2}
                    value={inquiryData.message}
                    onChange={(e) => setInquiryData({ ...inquiryData, message: e.target.value })}
                    placeholder="I am interested in this listing. Please share details."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl shadow-xs transition"
                >
                  Contact Owner Now
                </button>
              </form>
            )}

            <div className="mt-4 pt-4 border-t border-slate-100 text-center">
              <a 
                href={`tel:${property.sellerPhone || '+919822012345'}`}
                className="text-xs font-bold text-slate-700 hover:text-sky-600 flex items-center justify-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5 text-sky-600" />
                <span>Call {property.sellerPhone || '+91 98220 12345'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
