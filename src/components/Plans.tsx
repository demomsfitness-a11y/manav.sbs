import React from 'react';
import { Check, Flame, Trophy, Award } from 'lucide-react';
import { motion } from 'motion/react';
import { MembershipPlan } from '../types';

interface PlansProps {
  plans: MembershipPlan[];
  onJoinPlan: (planId: string) => void;
}

export default function Plans({ plans, onJoinPlan }: PlansProps) {
  // Map icons based on plan ID
  const getPlanBadge = (id: string) => {
    switch (id) {
      case 'monthly':
        return { label: 'Kickstarter', icon: Award, color: 'text-zinc-400 bg-zinc-900 border border-zinc-800' };
      case 'quarterly':
        return { label: 'Power Builder', icon: Flame, color: 'text-red-400 bg-red-950/20 border border-red-900/40' };
      case 'yearly':
        return { label: 'Elite Athlete', icon: Trophy, color: 'text-red-500 bg-red-600/10 border border-red-600/30' };
      default:
        return { label: 'Special Plan', icon: Award, color: 'text-zinc-300 bg-zinc-900' };
    }
  };

  return (
    <section id="plans" className="py-24 bg-[#050505] relative border-b border-zinc-900">
      {/* Soft dark red background spot */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-950/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-left max-w-3xl mb-16 space-y-2">
          <span className="text-red-500 font-mono font-bold text-xs uppercase tracking-widest block">
            02 / PRICING & TIERS
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tighter uppercase">
            MEMBERSHIP TIERS
          </h2>
          <div className="w-16 h-1 bg-red-600 mt-2" />
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed pt-4 max-w-2xl">
            Unrestricted access to the premier fitness ecosystem. Zero registration penalties, simple cancelations, and real high-performance results.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch max-w-6xl mx-auto">
          {plans.map((plan) => {
            const badge = getPlanBadge(plan.id);
            const isPopular = plan.id === 'yearly';
            const BadgeIcon = badge.icon;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className={`relative flex flex-col justify-between bg-black p-8 sm:p-10 border rounded-sm transition-all ${
                  isPopular 
                    ? 'border-red-600 shadow-xl shadow-red-600/5 md:-translate-y-2' 
                    : 'border-zinc-900 hover:border-zinc-800'
                }`}
              >
                {/* Popular Tag */}
                {isPopular && (
                  <span className="absolute top-0 right-8 transform -translate-y-1/2 bg-red-600 text-white font-mono text-[10px] font-bold uppercase px-3 py-1 rounded-sm tracking-wider">
                    BEST VALUE
                  </span>
                )}

                <div>
                  {/* Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-sm text-[10px] font-bold font-mono uppercase tracking-wider ${badge.color}`}>
                      <BadgeIcon size={12} />
                      <span>{badge.label}</span>
                    </div>
                  </div>

                  {/* Plan Name */}
                  <h3 className="font-display font-black text-xl text-white tracking-tight mb-2 uppercase">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline mb-1">
                    <span className="text-white text-5xl font-display font-black tracking-tighter">
                      {plan.price}
                    </span>
                    <span className="text-zinc-500 text-xs ml-2 font-mono uppercase tracking-widest">
                      / {plan.id === 'monthly' ? 'mo' : plan.id === 'quarterly' ? '3 mos' : 'yr'}
                    </span>
                  </div>
                  <p className="text-zinc-500 text-[10px] uppercase tracking-widest font-mono font-semibold">
                    {plan.billing}
                  </p>

                  <div className="border-t border-zinc-900 my-6" />

                  {/* Features List */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-xs sm:text-sm text-zinc-400">
                        <Check size={14} className="text-red-500 mr-2.5 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onJoinPlan(plan.id)}
                  className={`w-full py-4 rounded-sm font-sans font-bold uppercase text-xs tracking-wider cursor-pointer transition-all ${
                    isPopular 
                      ? 'bg-red-600 text-white hover:bg-red-700 shadow-md shadow-red-600/10' 
                      : 'bg-zinc-900 text-zinc-300 hover:text-white hover:bg-zinc-800 border border-zinc-800'
                  }`}
                >
                  SELECT & JOIN NOW
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
