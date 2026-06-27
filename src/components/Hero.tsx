import React from 'react';
import { Phone, Mail, MapPin, ArrowRight, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { GymSettings } from '../types';

interface HeroProps {
  settings: GymSettings;
  onOpenJoinModal: () => void;
  onNavigate: (page: string) => void;
}

export default function Hero({ settings, onOpenJoinModal, onNavigate }: HeroProps) {
  return (
    <div className="relative bg-[#0d0d0d] overflow-hidden min-h-[90vh] flex flex-col justify-between">
      
      {/* Background Graphic Grid / Ambient Lights */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10" />
        <img 
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1600" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-30 object-center"
        />
        {/* Soft Red Radial glow */}
        <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* Top Contact Bar */}
      <div className="relative z-20 border-b border-zinc-800 bg-black/60 backdrop-blur-sm py-3 text-xs text-zinc-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6">
            <a href={`tel:${settings.phone}`} className="flex items-center space-x-1.5 hover:text-white transition-colors">
              <Phone size={13} className="text-red-500" />
              <span>{settings.phone}</span>
            </a>
            <a href={`mailto:${settings.email}`} className="flex items-center space-x-1.5 hover:text-white transition-colors">
              <Mail size={13} className="text-red-500" />
              <span>{settings.email}</span>
            </a>
            <div className="flex items-center space-x-1.5">
              <MapPin size={13} className="text-red-500" />
              <span>{settings.address}</span>
            </div>
          </div>
          <div>
            <a 
              href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center space-x-1.5 bg-green-600/10 hover:bg-green-600/20 text-green-500 border border-green-600/20 px-3 py-1 rounded-full transition-all hover:scale-105"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.97C16.528 2.012 14.077.99 11.97.99c-5.441 0-9.866 4.372-9.87 9.802 0 1.76.464 3.479 1.34 5.006L2.347 21.6l5.8-.846zm11.303-7.863c-.302-.15-.178-.25-.3-.413-.122-.163-.122-.947-.563-1.848-.401-.82-.827-.869-1.046-.889-.219-.02-.47-.02-.721-.02-.251 0-.658.093-.102.742.556.649.956 1.433 1.144 1.761.188.329.376.658.125.964-.251.306-1.503 1.843-1.503 1.843s-.125.153-.251.306c-.125.153-.251.153-.501-.001-.251-.153-1.066-.393-2.032-1.254-.75-.67-1.257-1.5-1.404-1.75-.147-.251-.016-.387.11-.513.111-.113.251-.291.376-.437.125-.146.166-.251.251-.418.084-.167.042-.313-.021-.438-.063-.125-.563-1.354-.771-1.854-.202-.483-.408-.413-.563-.42-.147-.007-.314-.008-.481-.008-.167 0-.439.063-.669.313-.23.25-1.129 1.104-1.129 2.688 0 1.583 1.15 3.117 1.313 3.325.163.208 2.261 3.45 5.481 4.843.766.331 1.363.528 1.83.676.77.244 1.471.21 2.025.128.619-.092 1.848-.755 2.11-1.485.262-.73.262-1.354.184-1.485-.079-.13-.29-.21-.592-.36z" />
              </svg>
              <span className="font-semibold">WhatsApp Chat</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-grow flex items-center py-16">
        <div className="max-w-3xl space-y-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-red-600/10 border border-red-500/30 px-3 py-1.5 rounded-full text-red-500 text-xs font-bold uppercase tracking-wider skew-x-3"
          >
            <Activity size={13} className="animate-pulse" />
            <span>Premium Fitness Destination</span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-tight text-white leading-none"
            >
              CRUSH <span className="text-red-600">LIMITS</span> <br />
              BUILD <span className="relative inline-block">
                LEGACY
                <span className="absolute left-0 bottom-1 w-full h-1.5 bg-red-600 skew-x-3" />
              </span>
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-zinc-400 text-base sm:text-lg max-w-xl leading-relaxed"
            >
              Step into MS Fitness. We offer elite personal training, dynamic CrossFit setups, and cutting-edge cardio machinery designed to transform your mind and sculpt your body.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={onOpenJoinModal}
              className="group bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-base px-8 py-4 rounded-lg shadow-xl shadow-red-600/30 transition-all transform hover:scale-[1.02] flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>JOIN TODAY</span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('plans')}
              className="border border-zinc-700 hover:border-white text-white font-sans font-semibold text-base px-8 py-4 rounded-lg hover:bg-white/5 transition-colors cursor-pointer"
            >
              VIEW MEMBERSHIPS
            </button>
          </motion.div>

          {/* Stats quick view */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="grid grid-cols-3 gap-6 sm:gap-10 pt-8 border-t border-zinc-800 max-w-lg"
          >
            <div>
              <div className="font-bold text-2xl sm:text-3xl text-white">10k+ sq.ft</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Premium Gym</div>
            </div>
            <div>
              <div className="font-bold text-2xl sm:text-3xl text-white">12+</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Elite Coaches</div>
            </div>
            <div>
              <div className="font-bold text-2xl sm:text-3xl text-white">24/7</div>
              <div className="text-xs text-zinc-500 uppercase tracking-widest font-mono">Active Support</div>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Decorative slant overlay */}
      <div className="absolute right-0 bottom-0 w-1/3 h-16 bg-red-600 skew-y-3 transform origin-bottom-right z-10 pointer-events-none opacity-20" />
    </div>
  );
}
