import React from 'react';
import { Bell, Calendar, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { Announcement } from '../types';

interface AnnouncementsProps {
  announcements: Announcement[];
}

export default function Announcements({ announcements }: AnnouncementsProps) {
  return (
    <section className="py-24 bg-black border-b border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left max-w-3xl mb-16 space-y-2">
          <span className="text-red-500 font-mono font-bold text-xs uppercase tracking-widest flex items-center gap-1.5">
            <Bell size={12} className="animate-pulse" />
            <span>04 / OFFICIAL BROADCASTS</span>
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tighter uppercase">
            ANNOUNCEMENTS & NEWS
          </h2>
          <div className="w-16 h-1 bg-red-600 mt-2" />
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed pt-4 max-w-2xl">
            Keep pace with scheduling updates, advanced masterclasses, nutritional forums, or holiday timing shifts.
          </p>
        </div>

        {/* List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {announcements.map((ann, idx) => (
            <motion.div
              key={`${ann.id || 'ann'}-${idx}`}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-[#0a0a0a] rounded-sm p-6 border border-zinc-900 hover:border-zinc-800 transition-all flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center space-x-1.5 text-zinc-500">
                    <Calendar size={12} className="text-red-500" />
                    <span>{ann.date}</span>
                  </div>
                  <span className="bg-red-500/10 text-red-500 border border-red-500/20 px-2.5 py-0.5 rounded-sm font-bold uppercase text-[9px] tracking-wider">
                    BULLETIN
                  </span>
                </div>

                <h3 className="font-display font-bold text-base text-white uppercase tracking-tight">
                  {ann.title}
                </h3>

                <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                  {ann.content}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-900/60 mt-6 text-[10px] uppercase font-bold tracking-widest font-mono text-zinc-600 flex items-center space-x-1">
                <Flame size={10} className="text-red-500" />
                <span>OFFICIAL ANNOUNCEMENT</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
