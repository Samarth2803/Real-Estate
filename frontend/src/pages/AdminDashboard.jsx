import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Users, 
  Building2, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  TrendingUp, 
  Trash2,
  MapPin,
  RefreshCw
} from 'lucide-react';
import api from '../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [properties, setProperties] = useState([]);
  const [anomalies, setAnomalies] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);

  const loadAdminData = async () => {
    setLoading(true);
    try {
      const [sRes, pRes, aRes, uRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/properties'),
        api.get('/admin/anomalies'),
        api.get('/admin/users'),
      ]);

      if (sRes.success) setStats(sRes.data);
      if (pRes.success) setProperties(pRes.data);
      if (aRes.success) setAnomalies(aRes.data);
      if (uRes.success) setUsers(uRes.data);
    } catch (err) {
      console.error('Failed to load admin telemetry:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdminData();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/admin/properties/${id}/status`, { status });
      loadAdminData();
    } catch (err) {
      alert('Failed to update property status.');
    }
  };

  const pendingListings = properties.filter(p => p.status === 'pending');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-600 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4" /> Administration & Moderation Console
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Platform Management & Moderation
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            RealEstate Hub Kolhapur Operations · Anomaly Detection & Listing Approvals
          </p>
        </div>

        <button
          onClick={loadAdminData}
          className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-xl text-xs flex items-center gap-1.5 self-start sm:self-auto transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-400 uppercase">Total Properties</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{stats?.totalProperties || properties.length}</div>
          <div className="text-[11px] text-emerald-600 font-semibold mt-1">
            {stats?.approvedListings || properties.filter(p => p.status === 'approved').length} Active Live
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-400 uppercase">Registered Users</div>
          <div className="text-2xl font-black text-slate-900 mt-1">{stats?.totalUsers || users.length}</div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">
            {stats?.buyers || 1} Buyers · {stats?.sellers || 1} Sellers
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-400 uppercase">Pending Approvals</div>
          <div className="text-2xl font-black text-amber-600 mt-1">{pendingListings.length}</div>
          <div className="text-[11px] text-slate-500 font-medium mt-1">Awaiting moderation</div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div className="text-xs font-bold text-slate-400 uppercase">Flagged Anomalies</div>
          <div className="text-2xl font-black text-rose-600 mt-1">{anomalies.length}</div>
          <div className="text-[11px] text-rose-600 font-semibold mt-1">Suspicious Pricing</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex border-b border-slate-200 mb-6 gap-2 text-xs font-bold">
        {[
          { key: 'overview', label: `Pending Approvals (${pendingListings.length})` },
          { key: 'anomalies', label: `Anomaly Detection Alerts (${anomalies.length})` },
          { key: 'all-properties', label: `All Properties (${properties.length})` },
          { key: 'users', label: `Users Directory (${users.length})` },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setActiveTab(t.key)}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === t.key
                ? 'border-sky-600 text-sky-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab: Pending Approvals */}
      {activeTab === 'overview' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">Listing Moderation Queue</h3>
            <span className="text-xs text-slate-500">{pendingListings.length} items to review</span>
          </div>

          {pendingListings.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-xs">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
              <p className="font-bold text-sm text-slate-700">All listings are moderated!</p>
              <p className="text-slate-400 mt-0.5">No pending properties waiting for review.</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 text-xs">
              {pendingListings.map(p => (
                <div key={p._id} className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 text-sm">{p.title}</span>
                      <span className="px-2 py-0.5 bg-amber-100 text-amber-800 rounded font-bold text-[10px]">
                        Pending
                      </span>
                    </div>
                    <div className="text-slate-500 mt-1 flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{p.locality} · ₹{(p.price / 100000).toFixed(2)} Lakhs (₹{p.pricePerSqFt}/sq.ft) · {p.bhk}</span>
                    </div>
                    {p.isSuspicious && (
                      <div className="mt-2 p-2 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 font-semibold text-[11px] flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{p.suspiciousReason}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 self-end md:self-center">
                    <button
                      onClick={() => handleUpdateStatus(p._id, 'approved')}
                      className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition flex items-center gap-1 shadow-xs"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve</span>
                    </button>
                    <button
                      onClick={() => handleUpdateStatus(p._id, 'rejected')}
                      className="px-3.5 py-2 bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold rounded-xl transition flex items-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Reject</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Tab: Anomaly Alerts */}
      {activeTab === 'anomalies' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-5 border-b border-slate-100 bg-rose-50/40">
            <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2 text-rose-900">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              Automated Anomaly & Fraud Detection Engine
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Listings automatically flagged for severe price/sq.ft divergence from Kolhapur locality benchmarks
            </p>
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {anomalies.map(p => (
              <div key={p._id} className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{p.title}</h4>
                  <span className="font-black text-rose-600">₹{(p.price / 100000).toFixed(2)} Lakhs</span>
                </div>
                <div className="text-slate-500">
                  Locality: <strong>{p.locality}</strong> · Area: <strong>{p.area} sq.ft</strong> · Price/sq.ft: <strong className="text-rose-600">₹{p.pricePerSqFt}</strong>
                </div>
                <div className="p-3 bg-rose-50 rounded-xl border border-rose-200 text-rose-800 font-medium">
                  <strong>Anomaly Diagnostic:</strong> {p.suspiciousReason || 'Unusual price variance flagged against locality benchmarks.'}
                </div>
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => handleUpdateStatus(p._id, 'approved')}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg"
                  >
                    Clear Flag & Approve
                  </button>
                  <button
                    onClick={() => handleUpdateStatus(p._id, 'rejected')}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg"
                  >
                    Confirm Scam / Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: All Properties */}
      {activeTab === 'all-properties' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="divide-y divide-slate-100 text-xs">
            {properties.map(p => (
              <div key={p._id} className="p-4 flex items-center justify-between gap-4">
                <div>
                  <div className="font-bold text-slate-900">{p.title}</div>
                  <div className="text-slate-500">{p.locality} · ₹{(p.price / 100000).toFixed(2)} Lac · Status: {p.status}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                  p.status === 'approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                }`}>
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab: Users Directory */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="divide-y divide-slate-100 text-xs">
            {users.map(u => (
              <div key={u._id} className="p-4 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">{u.name}</div>
                  <div className="text-slate-500">{u.email} · {u.city}</div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 font-bold uppercase text-[10px]">
                  {u.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
