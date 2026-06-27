import React from 'react';
import { Dumbbell, Flame, UserCheck, Scale, Award, Zap } from 'lucide-react';
import { motion } from 'motion/react';

const SERVICES = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Elite level plates, free weights, heavy barbells, and ergonomic strength machines built for serious performance and gains.',
    color: 'from-red-600/20 to-zinc-900'
  },
  {
    icon: Flame,
    title: 'High-Intensity Cardio',
    description: 'Interactive smart treadmills, rowers, assault bikes, and stairmasters configured to incinerate calories and boost heart health.',
    color: 'from-orange-600/20 to-zinc-900'
  },
  {
    icon: UserCheck,
    title: 'Personal Coaching',
    description: 'Work 1-on-1 with certified, results-oriented training professionals who customize everything to your anatomy and metabolism.',
    color: 'from-red-600/20 to-zinc-900'
  },
  {
    icon: Scale,
    title: 'Weight Management',
    description: 'Advanced metabolic testing, body composition tracking, and continuous caloric adjustments to drop fat safely and sustain it.',
    color: 'from-orange-600/20 to-zinc-900'
  },
  {
    icon: Award,
    title: 'Muscle Hypertrophy',
    description: 'Programmed hypertrophy tracking, optimal progressive overload models, and recovery plans to target premium quality lean mass.',
    color: 'from-red-600/20 to-zinc-900'
  },
  {
    icon: Zap,
    title: 'Zumba & CrossFit Studio',
    description: 'Electric group classes combining dance rhythms or functional high-intensity training with massive group energy and community.',
    color: 'from-orange-600/20 to-zinc-900'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-red-600/10 text-red-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest font-mono">
            Premium Offerings
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            PUSH PAST YOUR <span className="text-red-600">LIMITATIONS</span>
          </h2>
          <p className="text-zinc-400 text-base">
            Everything we provide is engineered to deliver results. No shortcuts, just pure premium coaching and peak-performance facilities.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className={`relative group overflow-hidden bg-gradient-to-br ${service.color} p-8 rounded-xl border border-zinc-800 hover:border-zinc-700 hover:shadow-2xl hover:shadow-red-600/5 transition-all`}
              >
                {/* Accent glow on hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="w-12 h-12 bg-red-600 text-white rounded-lg flex items-center justify-center mb-6 shadow-lg shadow-red-600/20 transform group-hover:rotate-6 transition-transform">
                  <IconComponent size={24} />
                </div>

                <h3 className="font-sans font-bold text-xl text-white mb-3 tracking-tight group-hover:text-red-500 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-zinc-400 text-sm leading-relaxed">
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
