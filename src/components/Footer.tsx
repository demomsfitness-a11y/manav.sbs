import React from 'react';
import { ShieldAlert, Phone, Mail, MapPin } from 'lucide-react';
import { GymSettings } from '../types';

interface FooterProps {
  settings: GymSettings;
  onNavigate: (page: string) => void;
  onOpenAdminLogin: () => void;
}

export default function Footer({ settings, onNavigate, onOpenAdminLogin }: FooterProps) {
  return (
    <footer className="bg-black border-t border-zinc-900 text-zinc-500 py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded-sm flex items-center justify-center font-black italic text-white">
              MS
            </div>
            <span className="text-lg font-black tracking-tighter text-white uppercase">
              MS <span className="text-red-600 italic">FITNESS</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">
            Crush limits, build legacy. Our elite facility is armed with leading training systems, progressive overload metrics, and nutritional masterclasses.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider">Quick Navigation</h3>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer uppercase">
                Home Arena
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors cursor-pointer uppercase">
                Coaching Services
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('plans')} className="hover:text-white transition-colors cursor-pointer uppercase">
                Membership Plans
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('gallery')} className="hover:text-white transition-colors cursor-pointer uppercase">
                Gym Showcase
              </button>
            </li>
          </ul>
        </div>

        {/* Operating Hours */}
        <div className="space-y-4">
          <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider">Gym Operating Hours</h3>
          <ul className="space-y-2 text-xs font-mono uppercase tracking-wider font-semibold">
            <li className="flex justify-between">
              <span>Mon - Fri</span>
              <span className="text-zinc-300">06:00 AM - 10:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Saturday</span>
              <span className="text-zinc-300">07:00 AM - 08:00 PM</span>
            </li>
            <li className="flex justify-between">
              <span>Sunday</span>
              <span className="text-red-500">08:00 AM - 02:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Support Coordinates */}
        <div className="space-y-4">
          <h3 className="font-display font-bold text-xs text-white uppercase tracking-wider">Connect Details</h3>
          <ul className="space-y-3 text-xs leading-relaxed font-semibold">
            <li className="flex items-center space-x-2">
              <Phone size={12} className="text-red-500 flex-shrink-0" />
              <span>{settings.phone}</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail size={12} className="text-red-500 flex-shrink-0" />
              <span>{settings.email}</span>
            </li>
            <li className="flex items-start space-x-2">
              <MapPin size={12} className="text-red-500 mt-0.5 flex-shrink-0" />
              <span>{settings.address}</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Sub Footer with Copyright and Admin Login */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-zinc-900 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase font-mono tracking-widest font-bold">
        <p className="text-zinc-700 text-center sm:text-left">{settings.footerDetails}</p>
        
        <button
          onClick={onOpenAdminLogin}
          className="flex items-center space-x-1.5 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 text-zinc-600 hover:text-red-500 px-3 py-1.5 rounded-sm transition-all cursor-pointer"
        >
          <ShieldAlert size={11} />
          <span>Admin Portal</span>
        </button>
      </div>
    </footer>
  );
}
