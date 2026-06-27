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
        return { label: 'Kickstarter', icon: Award, color: 'text-zinc-400 bg-zinc-800/50' };
      case 'quarterly':
        return { label: 'Power Builder', icon: Flame, color: 'text-orange-500 bg-orange-500/10' };
      case 'yearly':
        return { label: 'Elite Athlete', icon: Trophy, color: 'text-red-500 bg-red-500/10 border border-red-500/20' };
      default:
        return { label: 'Special Plan', icon: Award, color: 'text-zinc-300 bg-zinc-800' };
    }
  };

  return (
    <section id="plans" className="py-24 bg-[#080808] relative">
      {/* Decorative Blur */}
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-red-600/10 text-red-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest font-mono">
            Pricing Models
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            INVEST IN YOUR <span className="text-red-600">PHYSICAL</span> FUTURE
          </h2>
          <p className="text-zinc-400 text-base">
            Choose a plan that fits your tempo. No hidden enrollment fees, simple cancelation policies, and direct, premium gym access.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {plans.map((plan) => {
            const badge = getPlanBadge(plan.id);
            const isPopular = plan.id === 'yearly';
            const BadgeIcon = badge.icon;

            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`relative flex flex-col justify-between rounded-2xl bg-zinc-950 p-8 sm:p-10 border transition-all ${
                  isPopular 
                    ? 'border-red-600 shadow-2xl shadow-red-600/10 md:-translate-y-2' 
                    : 'border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {/* Popular Tag */}
                {isPopular && (
                  <span className="absolute top-0 right-1/2 transform translate-x-1/2 -translate-y-1/2 bg-red-600 text-white font-mono text-xs font-bold uppercase px-3 py-1 rounded-full tracking-wider">
                    Most Popular / Best Value
                  </span>
                )}

                <div>
                  {/* Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold font-mono ${badge.color}`}>
                      <BadgeIcon size={12} />
                      <span className="uppercase">{badge.label}</span>
                    </div>
                  </div>

                  {/* Plan Name */}
                  <h3 className="font-sans font-extrabold text-2xl text-white tracking-tight mb-2">
                    {plan.name}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline mb-2">
                    <span className="text-white text-5xl font-sans font-extrabold tracking-tight">
                      {plan.price}
                    </span>
                    <span className="text-zinc-500 text-sm ml-2 font-mono">
                      / {plan.id === 'monthly' ? 'mo' : plan.id === 'quarterly' ? '3 mos' : 'yr'}
                    </span>
                  </div>
                  <p className="text-zinc-500 text-xs uppercase tracking-widest font-mono mb-8">
                    {plan.billing}
                  </p>

                  <div className="border-t border-zinc-800/60 my-6" />

                  {/* Features List */}
                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-sm text-zinc-300">
                        <Check size={16} className="text-red-500 mr-2.5 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA Button */}
                <button
                  onClick={() => onJoinPlan(plan.id)}
                  className={`w-full py-4 rounded-xl font-sans font-bold uppercase text-sm tracking-wider cursor-pointer transition-all hover:scale-[1.01] ${
                    isPopular 
                      ? 'bg-red-600 text-white hover:bg-red-700 shadow-lg shadow-red-600/20' 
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
