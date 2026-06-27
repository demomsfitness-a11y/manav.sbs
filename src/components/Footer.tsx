import React from 'react';
import { Dumbbell, ShieldAlert, Phone, Mail, MapPin } from 'lucide-react';
import { GymSettings } from '../types';

interface FooterProps {
  settings: GymSettings;
  onNavigate: (page: string) => void;
  onOpenAdminLogin: () => void;
}

export default function Footer({ settings, onNavigate, onOpenAdminLogin }: FooterProps) {
  return (
    <footer className="bg-black border-t border-zinc-900 text-zinc-400 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Column */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-white skew-x-3">
              MS
            </div>
            <span className="font-sans font-bold text-lg text-white tracking-tight">MS FITNESS</span>
          </div>
          <p className="text-sm text-zinc-500 leading-relaxed">
            Crush limits, build legacy. Our elite facility is armed with leading training systems and customized diet masterclasses.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="font-sans font-bold text-sm text-white uppercase tracking-wider">Quick Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
                Home Arena
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors cursor-pointer">
                Coaching Services
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('plans')} className="hover:text-white transition-colors cursor-pointer">
                Membership Plans
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('gallery')} className="hover:text-white transition-colors cursor-pointer">
                Gym Showcase
              </button>
            </li>
          </ul>
        </div>

        {/* Operating Hours */}
        <div className="space-y-4">
          <h3 className="font-sans font-bold text-sm text-white uppercase tracking-wider">Gym Operating Hours</h3>
          <ul className="space-y-2 text-xs font-mono">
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
          <h3 className="font-sans font-bold text-sm text-white uppercase tracking-wider">Connect Details</h3>
          <ul className="space-y-3 text-xs leading-relaxed">
            <li className="flex items-center space-x-2">
              <Phone size={14} className="text-red-500 flex-shrink-0" />
              <span>{settings.phone}</span>
            </li>
            <li className="flex items-center space-x-2">
              <Mail size={14} className="text-red-500 flex-shrink-0" />
              <span>{settings.email}</span>
            </li>
            <li className="flex items-start space-x-2">
              <MapPin size={14} className="text-red-500 mt-0.5 flex-shrink-0" />
              <span>{settings.address}</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Sub Footer with Copyright and Admin Login */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-zinc-900/60 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs">
        <p className="text-zinc-600 text-center sm:text-left">{settings.footerDetails}</p>
        
        <button
          onClick={onOpenAdminLogin}
          className="flex items-center space-x-1.5 bg-zinc-900/40 hover:bg-zinc-900 border border-zinc-900 hover:border-zinc-800 text-zinc-500 hover:text-red-500 px-3 py-1.5 rounded transition-all cursor-pointer font-mono text-[10px] uppercase tracking-wider"
        >
          <ShieldAlert size={12} />
          <span>Admin Portal</span>
        </button>
      </div>
    </footer>
  );
}
