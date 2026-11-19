import React, { useState, useEffect } from 'react';
import { 
  PlusCircle, 
  Building2, 
  Eye, 
  MessageSquare, 
  TrendingUp, 
  Edit2, 
  Trash2, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  X,
  MapPin
} from 'lucide-react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function SellerDashboard() {
  const { user } = useAuth();
  const [myListings, setMyListings] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);

  // New property form state
  const [newProp, setNewProp] = useState({
    title: '',
    description: '',
    propertyType: 'Flat / Apartment',
    listingType: 'Sale',
    price: '',
    locality: 'Rajarampuri',
    address: '',
    area: '',
    bhk: '2 BHK',
    bathrooms: 2,
    propertyAge: 'New (0-1 yrs)',
    furnishing: 'Semi-Furnished',
  });
  const [submitting, setSubmitting] = useState(false);
  const [postMsg, setPostMsg] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const listRes = await api.get('/properties/seller/my-listings');
      if (listRes.success) setMyListings(listRes.data);

      const inqRes = await api.get('/inquiries');
      if (inqRes.success) setInquiries(inqRes.data);
    } catch (err) {
      console.error('Error loading seller dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleAddProperty = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setPostMsg('');

    try {
      const res = await api.post('/properties', newProp);
      if (res.success) {
        setPostMsg(res.message);
        setTimeout(() => {
          setShowAddModal(false);
          setPostMsg('');
          loadData();
        }, 1500);
      }
    } catch (err) {
      alert(err.parsedMessage || 'Failed to publish property.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to remove this property listing?')) return;
    try {
      await api.delete(`/properties/${id}`);
      loadData();
    } catch (err) {
      alert('Delete failed.');
    }
  };

  const totalViews = myListings.reduce((sum, p) => sum + (p.viewsCount || 0), 0);
  const totalInquiriesCount = inquiries.length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Welcome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600">Seller Control Panel</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Welcome, {user?.name || 'Property Partner'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">Manage your active Kolhapur properties and view buyer inquiries</p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-md shadow-sky-600/30 transition self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Add New Property</span>
        </button>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase">My Listings</span>
            <Building2 className="w-4 h-4 text-sky-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{myListings.length}</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Total Views</span>
            <Eye className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{totalViews}</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Buyer Leads</span>
            <MessageSquare className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{totalInquiriesCount}</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-slate-500 uppercase">Account Status</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded inline-block">
            Verified Partner
          </div>
        </div>
      </div>

      {/* Listings Table / Cards */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden mb-10">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900 text-sm">My Listed Properties</h3>
          <span className="text-xs text-slate-500 font-semibold">{myListings.length} Total</span>
        </div>

        {myListings.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            <Building2 className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-semibold">No listings found yet</p>
            <p className="text-xs text-slate-400 mt-1">Click "Add New Property" to post your first listing!</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 text-xs">
            {myListings.map((p) => (
              <div key={p._id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition">
                <div className="flex items-center gap-3">
                  <img
                    src={p.images?.[0] || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=200&q=80'}
                    alt={p.title}
                    className="w-16 h-14 rounded-xl object-cover shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{p.title}</h4>
                    <p className="text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-400" />
                      <span>{p.locality} · {p.bhk} · {p.area} sq.ft</span>
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="font-extrabold text-slate-900">
                        ₹{(p.price / 100000).toFixed(2)} Lakhs
                      </span>
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        p.status === 'approved' 
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' 
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}>
                        {p.status?.toUpperCase()}
                      </span>
                      {p.isSuspicious && (
                        <span className="px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200 text-[10px] font-bold">
                          Review Required
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-xs font-semibold self-end sm:self-center">
                  <span className="text-slate-500">{p.viewsCount || 0} views</span>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                    title="Delete listing"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Inquiries Received */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm">Recent Buyer Inquiries</h3>
        </div>

        {inquiries.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-xs">
            No inquiries received yet. They will appear here when prospective buyers reach out.
          </div>
        ) : (
          <div className="divide-y divide-slate-100 text-xs">
            {inquiries.map((inq) => (
              <div key={inq._id} className="p-4 sm:p-5 flex flex-col sm:flex-row justify-between gap-3 hover:bg-slate-50 transition">
                <div>
                  <div className="font-bold text-slate-900">{inq.name}</div>
                  <div className="text-slate-500 mt-0.5">{inq.phone} · {inq.email}</div>
                  <p className="text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200/80 mt-2 italic">
                    "{inq.message}"
                  </p>
                </div>
                <div className="text-[11px] text-slate-400 whitespace-nowrap self-start">
                  {new Date(inq.createdAt).toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add Property Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <h3 className="text-base font-bold text-slate-900">Post New Property Listing</h3>
              <button onClick={() => setShowAddModal(false)} className="p-1 rounded-lg hover:bg-slate-100">
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            {postMsg ? (
              <div className="p-6 bg-emerald-50 text-emerald-800 rounded-xl text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
                <h4 className="font-bold text-sm">Listing Created Successfully!</h4>
                <p className="text-xs mt-1">{postMsg}</p>
              </div>
            ) : (
              <form onSubmit={handleAddProperty} className="space-y-3.5 text-xs">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">Listing Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Spacious 2 BHK Flat near Takala Chowk"
                    value={newProp.title}
                    onChange={(e) => setNewProp({ ...newProp, title: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Locality in Kolhapur</label>
                    <select
                      value={newProp.locality}
                      onChange={(e) => setNewProp({ ...newProp, locality: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
                    >
                      <option value="Rajarampuri">Rajarampuri</option>
                      <option value="Tarabai Park">Tarabai Park</option>
                      <option value="Shahupuri">Shahupuri</option>
                      <option value="Nagala Park">Nagala Park</option>
                      <option value="Kasba Bawada">Kasba Bawada</option>
                      <option value="Ruikar Colony">Ruikar Colony</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Property Type</label>
                    <select
                      value={newProp.propertyType}
                      onChange={(e) => setNewProp({ ...newProp, propertyType: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
                    >
                      <option value="Flat / Apartment">Flat / Apartment</option>
                      <option value="Bungalow / Villa">Bungalow / Villa</option>
                      <option value="Row House">Row House</option>
                      <option value="Commercial Space">Commercial Space</option>
                      <option value="Residential Plot">Residential Plot</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Price in INR (₹)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 5200000"
                      value={newProp.price}
                      onChange={(e) => setNewProp({ ...newProp, price: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Super Area (sq.ft)</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 1100"
                      value={newProp.area}
                      onChange={(e) => setNewProp({ ...newProp, area: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">BHK</label>
                    <select
                      value={newProp.bhk}
                      onChange={(e) => setNewProp({ ...newProp, bhk: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
                    >
                      <option value="1 BHK">1 BHK</option>
                      <option value="2 BHK">2 BHK</option>
                      <option value="3 BHK">3 BHK</option>
                      <option value="4 BHK">4 BHK</option>
                      <option value="Plot">Plot</option>
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Furnishing</label>
                    <select
                      value={newProp.furnishing}
                      onChange={(e) => setNewProp({ ...newProp, furnishing: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 font-semibold"
                    >
                      <option value="Unfurnished">Unfurnished</option>
                      <option value="Semi-Furnished">Semi-Furnished</option>
                      <option value="Fully Furnished">Fully Furnished</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">Detailed Description</label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Describe rooms, natural ventilation, road frontage, building amenities..."
                    value={newProp.description}
                    onChange={(e) => setNewProp({ ...newProp, description: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                  ></textarea>
                </div>

                <div className="flex gap-2 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 py-2.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-xs"
                  >
                    {submitting ? 'Publishing...' : 'Publish Listing'}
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
