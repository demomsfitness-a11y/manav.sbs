import React from 'react';
import { Dumbbell, Flame, UserCheck, Scale, Award, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const SERVICES = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Elite level plates, free weights, heavy barbells, and ergonomic strength machines built for serious performance and gains.',
    num: '01'
  },
  {
    icon: Flame,
    title: 'High-Intensity Cardio',
    description: 'Interactive smart treadmills, rowers, assault bikes, and stairmasters configured to incinerate calories and boost heart health.',
    num: '02'
  },
  {
    icon: UserCheck,
    title: 'Personal Coaching',
    description: 'Work 1-on-1 with certified, results-oriented training professionals who customize everything to your anatomy and metabolism.',
    num: '03'
  },
  {
    icon: Scale,
    title: 'Weight Management',
    description: 'Advanced metabolic testing, body composition tracking, and continuous caloric adjustments to drop fat safely and sustain it.',
    num: '04'
  },
  {
    icon: Award,
    title: 'Muscle Hypertrophy',
    description: 'Programmed hypertrophy tracking, optimal progressive overload models, and recovery plans to target premium quality lean mass.',
    num: '05'
  },
  {
    icon: Zap,
    title: 'Zumba & CrossFit Studio',
    description: 'Electric group classes combining dance rhythms or functional high-intensity training with massive group energy and community.',
    num: '06'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-black relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-left max-w-3xl mb-16 space-y-2">
          <span className="text-red-500 font-mono font-bold text-xs uppercase tracking-widest block">
            01 / OUR SERVICE PLATFORMS
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tighter uppercase">
            WHAT WE OFFER
          </h2>
          <div className="w-16 h-1 bg-red-600 mt-2" />
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed pt-4 max-w-2xl">
            Our platforms are optimized for results. No gimmicks, just premium-tier strength frameworks, conditioning zones, and expert instruction.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="border border-zinc-900 bg-[#0a0a0a] p-8 hover:border-zinc-800 transition-all rounded-sm relative overflow-hidden group"
              >
                {/* Accent large indicator number in background */}
                <div className="text-6xl font-black italic text-zinc-900 absolute right-6 top-4 select-none group-hover:text-red-950 transition-colors duration-300">
                  {service.num}
                </div>

                <div className="w-12 h-12 bg-red-600 text-white rounded-sm flex items-center justify-center mb-6 shadow-md shadow-red-600/10 transform group-hover:rotate-3 transition-transform">
                  <IconComponent size={22} />
                </div>

                <h3 className="font-display font-bold text-lg text-white mb-3 uppercase tracking-tight group-hover:text-red-500 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-zinc-500 text-sm leading-relaxed relative z-10 group-hover:text-zinc-400 transition-colors">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
