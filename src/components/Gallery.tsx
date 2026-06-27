import React from 'react';
import { Camera } from 'lucide-react';
import { motion } from 'motion/react';
import { GalleryPhoto } from '../types';

interface GalleryProps {
  photos: GalleryPhoto[];
}

export default function Gallery({ photos }: GalleryProps) {
  return (
    <section id="gallery" className="py-24 bg-[#080808] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-red-600/10 text-red-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest font-mono">
            Gym Showcase
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            ELITE FITNESS <span className="text-red-600">ARENA</span>
          </h2>
          <p className="text-zinc-400 text-base">
            Take a visual tour through our premium strength zones, fully stocked cardio decks, and energetic functional coaching floors.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={photo.id || index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 aspect-4/3 cursor-pointer"
            >
              <img 
                src={photo.url} 
                alt={photo.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />
              
              {/* Text contents */}
              <div className="absolute bottom-0 left-0 right-0 p-5 z-10 translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="flex items-center space-x-2 text-red-500 mb-1">
                  <Camera size={14} />
                  <span className="text-[10px] uppercase font-bold tracking-widest font-mono">MS Showcase</span>
                </div>
                <h4 className="font-sans font-bold text-lg text-white">
                  {photo.title}
                </h4>
              </div>

              {/* Static tiny indicator for non-hovered mobile */}
              <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-zinc-800/80 rounded px-2.5 py-1 text-[10px] uppercase tracking-wider font-mono font-bold text-zinc-400 group-hover:opacity-0 transition-opacity">
                Facility
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
