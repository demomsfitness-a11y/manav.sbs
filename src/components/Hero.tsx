import React from 'react';
import { ArrowRight, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { GymSettings } from '../types';

interface HeroProps {
  settings: GymSettings;
  onOpenJoinModal: () => void;
  onNavigate: (page: string) => void;
}

export default function Hero({ settings, onOpenJoinModal, onNavigate }: HeroProps) {
  return (
    <div className="relative bg-black overflow-hidden min-h-[85vh] flex flex-col justify-center">
      
      {/* Background Graphic Grid / Ambient Lights */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/20 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=1600" 
          alt="Gym Background" 
          className="w-full h-full object-cover opacity-20 object-center"
        />
        {/* Soft Red Radial glow matching the theme */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#201010_0%,_transparent_50%)] opacity-55 pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="max-w-3xl space-y-8 text-left">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2 text-red-600 font-bold tracking-[0.2em] text-xs sm:text-sm uppercase font-mono"
          >
            <Activity size={14} className="animate-pulse" />
            <span>ESTABLISHED 2024 • ELEET ATHLETICS</span>
          </motion.div>

          <div className="space-y-6">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display font-black text-5xl sm:text-7xl lg:text-8xl tracking-tighter text-white leading-[0.95] uppercase"
            >
              FORGE YOUR<br />
              <span className="text-transparent border-b-4 border-red-600 inline-block" style={{ WebkitTextStroke: '1px white' }}>ULTIMATE</span> LEGACY
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-zinc-400 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed"
            >
              Experience our premium training facility. Personal fitness coaching, elite strength machinery, and a focused community built to help you dominate your targets.
            </motion.p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <button
              onClick={onOpenJoinModal}
              className="group bg-red-600 hover:bg-red-700 text-white font-sans font-bold text-xs tracking-wider uppercase px-8 py-4 rounded-sm transition-all flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-red-600/10"
            >
              <span>JOIN TODAY</span>
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('plans')}
              className="border border-zinc-700 hover:bg-zinc-900 text-white font-sans font-bold text-xs tracking-wider uppercase px-8 py-4 rounded-sm transition-all cursor-pointer"
            >
              VIEW MEMBERSHIPS
            </button>
          </motion.div>

          {/* Stats quick view with exact design mockup classes */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-wrap gap-8 sm:gap-12 items-center pt-8 border-t border-zinc-900/80 max-w-lg"
          >
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black italic text-white tracking-tight">2.5K+</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold">Active Members</span>
            </div>
            <div className="w-px h-8 bg-zinc-800" />
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black italic text-white tracking-tight">14</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold">Elite Coaches</span>
            </div>
            <div className="w-px h-8 bg-zinc-800" />
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black italic text-white tracking-tight">24/7</span>
              <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono font-semibold">Global Access</span>
            </div>
          </motion.div>

        </div>
      </div>

      {/* Subtle bottom line gradient */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-zinc-900 via-zinc-800 to-zinc-900" />
    </div>
  );
}
