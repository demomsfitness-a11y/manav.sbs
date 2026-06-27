import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Dumbbell, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from '../firebase';
import { DataService } from '../services/dataService';
import { MembershipPlan, MembershipRequest } from '../types';

interface MembershipFormProps {
  isOpen: boolean;
  onClose: () => void;
  plans: MembershipPlan[];
  selectedPlanId: string;
}

export default function MembershipForm({ 
  isOpen, 
  onClose, 
  plans, 
  selectedPlanId 
}: MembershipFormProps) {
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [planId, setPlanId] = useState('');
  const [fitnessGoal, setFitnessGoal] = useState('Muscle Gain');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  // Sync planId state when prop changes
  useEffect(() => {
    if (selectedPlanId) {
      setPlanId(selectedPlanId);
    } else if (plans.length > 0) {
      setPlanId(plans[0].id);
    }
  }, [selectedPlanId, plans]);

  // Prefill logged in user email & name if available
  useEffect(() => {
    const currentUser = auth.currentUser;
    if (currentUser) {
      if (currentUser.email) setEmail(currentUser.email);
      if (currentUser.displayName) setFullName(currentUser.displayName);
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    // Validations
    if (!fullName || !mobile || !email || !age || !planId) {
      setError('Please fill in all required fields.');
      setIsSubmitting(false);
      return;
    }

    const requestData: MembershipRequest = {
      id: 'req-' + Date.now() + Math.random().toString(36).substr(2, 4),
      fullName,
      mobile,
      email,
      age: parseInt(age) || 18,
      gender,
      planId,
      fitnessGoal,
      address,
      message,
      status: 'pending',
      createdAt: new Date().toISOString(),
      userId: auth.currentUser?.uid || undefined
    };

    try {
      await DataService.submitMembershipRequest(requestData);
      setIsSuccess(true);
      
      // Reset
      setFullName('');
      setMobile('');
      setAge('');
      setAddress('');
      setMessage('');
    } catch (err: any) {
      console.error(err);
      setError('Failed to submit. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-y-auto">
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm" onClick={onClose} />

        <div className="flex min-h-screen items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative w-full max-w-2xl overflow-hidden rounded-sm bg-[#0a0a0a] border border-zinc-900 p-6 sm:p-8 text-white shadow-2xl z-10"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4 mb-6">
              <div className="flex items-center space-x-2">
                <Dumbbell className="text-red-500 w-5 h-5" />
                <h3 className="font-display font-black text-lg tracking-tight text-white uppercase">
                  MEMBERSHIP REGISTRATION
                </h3>
              </div>
              <button 
                onClick={onClose} 
                className="text-zinc-500 hover:text-white p-1 rounded-sm bg-black border border-zinc-900 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {isSuccess ? (
              <div className="text-center py-12 space-y-6">
                <div className="flex justify-center">
                  <CheckCircle2 size={56} className="text-green-500 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h4 className="font-display font-black text-xl text-white uppercase tracking-tight">REGISTRATION FILED!</h4>
                  <p className="text-zinc-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                    Your application is registered. Standard response time is within 4-12 hours. Check your inbox or User Panel for updates!
                  </p>
                </div>
                {auth.currentUser ? (
                  <p className="text-xs text-red-500 font-mono uppercase tracking-wider font-semibold">
                    Track requests inside your Member Dashboard.
                  </p>
                ) : (
                  <p className="text-xs text-zinc-600 font-semibold uppercase tracking-wider">
                    Sign in with Google to track status inside your customized User Portal.
                  </p>
                )}
                <div className="pt-4">
                  <button
                    onClick={() => {
                      setIsSuccess(false);
                      onClose();
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs tracking-widest uppercase px-8 py-3.5 rounded-sm cursor-pointer"
                  >
                    CONTINUE
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {error && (
                  <div className="flex items-center space-x-2 bg-red-600/10 border border-red-500/20 text-red-500 text-xs px-4 py-3 rounded-sm">
                    <ShieldAlert size={14} />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. John Doe"
                      className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 transition-colors"
                    />
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Mobile Number *</label>
                    <input
                      type="tel"
                      required
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      placeholder="e.g. 555-0199"
                      className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {/* Email */}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. john@gmail.com"
                      className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 transition-colors"
                    />
                  </div>

                  {/* Age */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Age *</label>
                    <input
                      type="number"
                      required
                      min="10"
                      max="100"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      placeholder="e.g. 24"
                      className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  {/* Gender */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Gender</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 transition-colors"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Plan */}
                  <div className="space-y-1 col-span-2">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Membership Plan *</label>
                    <select
                      value={planId}
                      onChange={(e) => setPlanId(e.target.value)}
                      className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 transition-colors"
                    >
                      {plans.map(p => (
                        <option key={p.id} value={p.id}>{p.name} ({p.price})</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Fitness Goal */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Primary Fitness Goal</label>
                  <select
                    value={fitnessGoal}
                    onChange={(e) => setFitnessGoal(e.target.value)}
                    className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 transition-colors"
                  >
                    <option value="Strength Training">Strength & Power Gains</option>
                    <option value="Muscle Gain">Lean Muscle Hypertrophy</option>
                    <option value="Cardio Fitness">High Stamina / Cardio</option>
                    <option value="Weight Loss">Weight Reduction / Caloric Deficit</option>
                    <option value="Zumba CrossFit">Zumba, CrossFit & Group Dance</option>
                  </select>
                </div>

                {/* Address */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Residential Address</label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="e.g. 45 Muscle Street, Apt 2C"
                    className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Personal Message / Injuries</label>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={2}
                    placeholder="e.g. Any specific coaching desires, physical injuries, or queries..."
                    className="w-full bg-black border border-zinc-900 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 focus:border-red-600 resize-none transition-colors"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-900 text-white font-sans font-bold py-4 rounded-sm mt-4 cursor-pointer transition-all text-xs uppercase tracking-widest"
                >
                  {isSubmitting ? 'Registering Request...' : 'SUBMIT REGISTRATION'}
                </button>

              </form>
            )}

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
