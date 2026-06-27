import React from 'react';
import { Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { GalleryPhoto } from '../types';

interface GalleryProps {
  photos: GalleryPhoto[];
}

export default function Gallery({ photos }: GalleryProps) {
  return (
    <section id="gallery" className="py-24 bg-black relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left max-w-3xl mb-16 space-y-2">
          <span className="text-red-500 font-mono font-bold text-xs uppercase tracking-widest block">
            03 / INSTANT FACILITY PREVIEWS
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tighter uppercase">
            ELITE FITNESS ARENA
          </h2>
          <div className="w-16 h-1 bg-red-600 mt-2" />
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed pt-4 max-w-2xl">
            Take a visual tour through our dedicated strength decks, fully loaded heavy cardio bays, and athletic conditioning sectors.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id || index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-sm border border-zinc-900 bg-zinc-950 aspect-4/3 cursor-pointer"
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
              
              {/* Text contents */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex items-center space-x-2 text-red-500 mb-1">
                  <Camera size={12} />
                  <span className="text-[9px] uppercase font-bold tracking-widest font-mono">MS Showcase</span>
                </div>
                <h4 className="font-display font-bold text-base text-white uppercase tracking-tight">
                  {photo.title}
                </h4>
              </div>

              {/* Static tiny indicator for non-hovered mobile */}
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-zinc-900/80 rounded-sm px-2 py-0.5 text-[9px] uppercase tracking-widest font-mono font-bold text-zinc-400 group-hover:opacity-0 transition-opacity">
                Facility
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
