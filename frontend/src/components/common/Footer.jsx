import React from 'react';
import { Building2, Phone, Mail, MapPin, ShieldCheck, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand & Address */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5 text-white font-extrabold text-xl">
              <div className="w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center text-white">
                <Building2 className="w-5 h-5" />
              </div>
              <span>RealEstate<span className="text-sky-400">Hub</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Connecting verified property buyers, owners, and licensed real estate consultants across Kolhapur and Western Maharashtra. Search flats, bungalows, commercial shops, and residential plots with zero hassle.
            </p>
            <div className="space-y-2 text-xs text-slate-400 pt-1">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Station Road, Shahupuri, Kolhapur - 416001, Maharashtra</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>+91 98220 12345 / 0231-2654321</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0" />
                <span>support@realestatehub.in</span>
              </div>
            </div>
          </div>

          {/* Kolhapur Localities */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Kolhapur Localities
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#rajarampuri" className="hover:text-white transition">Flats in Rajarampuri</a></li>
              <li><a href="#tarabaipark" className="hover:text-white transition">Properties in Tarabai Park</a></li>
              <li><a href="#shahupuri" className="hover:text-white transition">Commercial in Shahupuri</a></li>
              <li><a href="#nagalapark" className="hover:text-white transition">Bungalows in Nagala Park</a></li>
              <li><a href="#kasbabawada" className="hover:text-white transition">Plots in Kasba Bawada</a></li>
              <li><a href="#ruikarcolony" className="hover:text-white transition">Homes in Ruikar Colony</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Property Services
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#buy" className="hover:text-white transition">Buy Residential Property</a></li>
              <li><a href="#rent" className="hover:text-white transition">Rental Flats & Homes</a></li>
              <li><a href="#post" className="hover:text-white transition">Post Free Property Ad</a></li>
              <li><a href="#valuation" className="hover:text-white transition">Property Rate Estimator</a></li>
              <li><a href="#compare" className="hover:text-white transition">Compare Listings</a></li>
              <li><a href="#emi" className="hover:text-white transition">Home Loan & EMI Calculator</a></li>
            </ul>
          </div>

          {/* Regional Network */}
          <div>
            <h4 className="text-white font-bold text-xs uppercase tracking-wider mb-4">
              Maharashtra Network
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#pune" className="hover:text-white transition">Pune Real Estate</a></li>
              <li><a href="#mumbai" className="hover:text-white transition">Mumbai Property Network</a></li>
              <li><a href="#sangli" className="hover:text-white transition">Sangli & Miraj Properties</a></li>
              <li><a href="#satara" className="hover:text-white transition">Satara Listings</a></li>
              <li><a href="#karad" className="hover:text-white transition">Karad Real Estate</a></li>
              <li><a href="#ichalkaranji" className="hover:text-white transition">Ichalkaranji Textile City</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} RealEstate Hub India. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#privacy" className="hover:text-slate-400 transition">Privacy Policy</a>
            <a href="#terms" className="hover:text-slate-400 transition">Terms of Service</a>
            <a href="#disclaimer" className="hover:text-slate-400 transition">Valuation Disclaimer</a>
            <a href="#sitemap" className="hover:text-slate-400 transition">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
