import React from 'react';
import { Bell, Calendar, Flame } from 'lucide-react';
import { motion } from 'motion/react';
import { Announcement } from '../types';

interface AnnouncementsProps {
  announcements: Announcement[];
}

export default function Announcements({ announcements }: AnnouncementsProps) {
  return (
    <section className="py-20 bg-[#0a0a0a] border-t border-b border-zinc-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-1.5 text-red-500 text-xs font-bold font-mono uppercase tracking-widest">
              <Bell size={13} className="animate-bounce" />
              <span>Broadcasts</span>
            </div>
            <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight">
              GYM NEWS & <span className="text-red-600">SCHEDULES</span>
            </h2>
            <p className="text-zinc-400 text-sm max-w-xl">
              Stay in the loop with physical class shifts, metabolic clinics, coach masterclasses, or upcoming holiday timetables.
            </p>
          </div>
        </div>

        {/* List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {announcements.map((ann, idx) => (
            <motion.div
              key={ann.id || idx}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="bg-zinc-950 rounded-xl p-6 border border-zinc-900 hover:border-zinc-800 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-500">
                  <div className="flex items-center space-x-1.5">
                    <Calendar size={12} className="text-red-500" />
                    <span>{ann.date}</span>
                  </div>
                  <span className="bg-red-500/10 text-red-400 px-2.5 py-0.5 rounded-full font-bold uppercase text-[9px] tracking-wider">
                    Update
                  </span>
                </div>

                <h3 className="font-sans font-bold text-lg text-white group-hover:text-red-500 transition-colors">
                  {ann.title}
                </h3>

                <p className="text-zinc-400 text-sm leading-relaxed">
                  {ann.content}
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-900/40 mt-6 text-[10px] uppercase font-bold tracking-widest font-mono text-zinc-600 flex items-center space-x-1">
                <Flame size={10} className="text-red-500" />
                <span>MS Fitness Broadcast</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
