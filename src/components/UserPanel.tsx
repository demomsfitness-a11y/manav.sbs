import React, { useEffect, useState } from 'react';
import { User, CreditCard, CalendarCheck, Bell, MessageSquare, Phone, Mail, MapPin, Sparkles, CheckCircle2 } from 'lucide-react';
import { auth } from '../firebase';
import { GymMember, Announcement, GymSettings, MembershipPlan } from '../types';
import { DataService } from '../services/dataService';

interface UserPanelProps {
  settings: GymSettings;
  announcements: Announcement[];
  plans: MembershipPlan[];
  onOpenJoinModal: () => void;
}

export default function UserPanel({ 
  settings, 
  announcements, 
  plans, 
  onOpenJoinModal 
}: UserPanelProps) {
  const [member, setMember] = useState<GymMember | null>(null);
  const [loading, setLoading] = useState(true);
  const [activePlan, setActivePlan] = useState<MembershipPlan | null>(null);
  const currentUser = auth.currentUser;

  useEffect(() => {
    async function loadMemberData() {
      if (!currentUser) return;
      try {
        const m = await DataService.getMemberByUserId(currentUser.uid);
        setMember(m);
        if (m) {
          const plan = plans.find(p => p.id === m.planId);
          if (plan) setActivePlan(plan);
        }
      } catch (err) {
        console.error("Error loading user panel data:", err);
      } finally {
        setLoading(false);
      }
    }
    loadMemberData();
  }, [currentUser, plans]);

  if (!currentUser) {
    return (
      <div className="py-24 bg-black min-h-[70vh] flex items-center justify-center">
        <div className="max-w-md w-full bg-[#0a0a0a] p-8 rounded-sm border border-zinc-900 text-center space-y-6">
          <User size={40} className="mx-auto text-zinc-700 animate-pulse" />
          <div className="space-y-2">
            <h3 className="font-display font-black text-xl text-white uppercase tracking-tight">ACCESS RESTRICTED</h3>
            <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
              You must be signed in with a verified Google Account to view your customized athletic metrics and operations.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-black min-h-screen py-16 border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-zinc-900 pb-6">
          <div>
            <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tighter uppercase">
              MEMBER <span className="text-red-500">PORTAL</span>
            </h1>
            <p className="text-zinc-500 text-xs sm:text-sm">
              Verify your membership credentials, attendance benchmarks, and real-time announcements.
            </p>
          </div>
          <div className="flex items-center space-x-3 bg-[#0a0a0a] border border-zinc-900 px-4 py-2.5 rounded-sm">
            {currentUser.photoURL ? (
              <img src={currentUser.photoURL} alt="Profile" className="w-8 h-8 rounded-full border border-zinc-800" referrerPolicy="no-referrer" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold text-white text-xs font-mono">
                {currentUser.displayName?.substring(0, 2).toUpperCase() || 'U'}
              </div>
            )}
            <div className="text-left">
              <div className="text-white text-xs font-bold leading-tight">{currentUser.displayName || 'Gym Member'}</div>
              <div className="text-zinc-500 text-[10px] leading-tight font-mono">{currentUser.email}</div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-24">
            <div className="w-10 h-10 border-2 border-red-600 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mt-4">Retrieving custom profile metrics...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left Main Module: Profile & Subscription */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Profile Card */}
              <div className="bg-[#0a0a0a] rounded-sm border border-zinc-900 p-6 sm:p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-red-500 font-mono text-[10px] font-bold uppercase tracking-widest">
                      <Sparkles size={12} className="animate-pulse" />
                      <span>Welcome back</span>
                    </div>
                    <h2 className="font-display font-bold text-2xl text-white uppercase tracking-tight">
                      {currentUser.displayName || 'Gym Member'}
                    </h2>
                  </div>
                  
                  {member ? (
                    <div className="flex items-center space-x-1.5 bg-green-600/10 border border-green-600/20 text-green-500 px-3 py-1 rounded-sm text-[10px] font-mono font-bold uppercase tracking-wider">
                      <CheckCircle2 size={12} />
                      <span>Active Member</span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-1.5 bg-yellow-600/10 border border-yellow-600/20 text-yellow-500 px-3 py-1 rounded-sm text-[10px] font-mono font-bold uppercase tracking-wider">
                      <span>No Active Plan</span>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-zinc-900">
                  {/* Item 1 */}
                  <div className="space-y-1 bg-black p-4 rounded-sm border border-zinc-900/60">
                    <div className="flex items-center space-x-2 text-zinc-500 text-[10px] uppercase tracking-wider font-bold font-mono">
                      <CreditCard size={12} className="text-red-500" />
                      <span>Membership</span>
                    </div>
                    <div className="text-white text-base font-bold uppercase tracking-tight">
                      {activePlan ? activePlan.name : 'Not Enrolled'}
                    </div>
                    {!member && (
                      <button 
                        onClick={onOpenJoinModal}
                        className="text-[10px] uppercase font-bold tracking-wider text-red-500 hover:underline block pt-1"
                      >
                        Submit Request →
                      </button>
                    )}
                  </div>

                  {/* Item 2 */}
                  <div className="space-y-1 bg-black p-4 rounded-sm border border-zinc-900/60">
                    <div className="flex items-center space-x-2 text-zinc-500 text-[10px] uppercase tracking-wider font-bold font-mono">
                      <CreditCard size={12} className="text-red-500" />
                      <span>Payment Status</span>
                    </div>
                    <div className="text-white text-base font-bold">
                      {member ? (
                        <span className={`px-2 py-0.5 rounded-sm text-[9px] font-mono font-bold uppercase ${
                          member.paymentStatus === 'Paid' ? 'bg-green-600/10 border border-green-600/20 text-green-500' : 'bg-yellow-600/10 border border-yellow-600/20 text-yellow-500'
                        }`}>
                          {member.paymentStatus}
                        </span>
                      ) : (
                        <span className="text-zinc-600 text-sm">--</span>
                      )}
                    </div>
                  </div>

                  {/* Item 3 */}
                  <div className="space-y-1 bg-black p-4 rounded-sm border border-zinc-900/60">
                    <div className="flex items-center space-x-2 text-zinc-500 text-[10px] uppercase tracking-wider font-bold font-mono">
                      <CalendarCheck size={12} className="text-red-500" />
                      <span>Attendance</span>
                    </div>
                    <div className="text-white text-base font-bold">
                      {member ? (
                        <span className={`px-2 py-0.5 rounded-sm text-[9px] font-mono font-bold uppercase ${
                          member.attendanceStatus === 'Present' ? 'bg-green-600/10 border border-green-600/20 text-green-500' : 'bg-red-600/10 border border-red-600/20 text-red-500'
                        }`}>
                          {member.attendanceStatus}
                        </span>
                      ) : (
                        <span className="text-zinc-600 text-sm">--</span>
                      )}
                    </div>
                  </div>
                </div>

                {activePlan && (
                  <div className="mt-6 bg-black border border-zinc-900/60 p-5 rounded-sm">
                    <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-bold mb-3">Included Benefits</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activePlan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-xs text-zinc-400">
                          <CheckCircle2 size={12} className="text-red-500 mr-2 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Gym Announcements Block */}
              <div className="bg-[#0a0a0a] rounded-sm border border-zinc-900 p-6 sm:p-8 space-y-6">
                <div className="flex items-center space-x-2 border-b border-zinc-900 pb-4">
                  <Bell className="text-red-500" size={18} />
                  <h3 className="font-display font-bold text-lg text-white uppercase tracking-tight">
                    LATEST BROADCASTS
                  </h3>
                </div>

                <div className="space-y-4">
                  {announcements.slice(0, 2).map((ann, idx) => (
                    <div key={idx} className="p-5 bg-black border border-zinc-900/60 rounded-sm space-y-2">
                      <div className="flex items-center justify-between text-[10px] text-zinc-500 font-mono uppercase tracking-wider">
                        <span>{ann.date}</span>
                        <span className="bg-red-500/10 border border-red-500/20 text-red-500 px-2 py-0.5 rounded-sm font-bold">
                          Bulletin
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-sm sm:text-base text-white uppercase tracking-tight">{ann.title}</h4>
                      <p className="text-zinc-500 text-xs leading-relaxed">{ann.content}</p>
                    </div>
                  ))}
                  {announcements.length === 0 && (
                    <p className="text-zinc-600 text-xs italic font-mono uppercase">No current broadcasts active.</p>
                  )}
                </div>
              </div>

            </div>

            {/* Right Sidebar: Gym Contact info */}
            <div className="lg:col-span-4 space-y-8">
              
              <div className="bg-[#0a0a0a] rounded-sm border border-zinc-900 p-6 space-y-6">
                <h3 className="font-display font-bold text-base text-white border-b border-zinc-900 pb-3 uppercase tracking-tight">
                  GYM DETAILS
                </h3>

                <div className="space-y-5">
                  <div className="flex items-start space-x-3">
                    <Phone size={14} className="text-red-500 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-[9px] uppercase text-zinc-500 font-mono font-bold">Call Center</div>
                      <a href={`tel:${settings.phone}`} className="text-white text-xs sm:text-sm font-semibold hover:underline block font-mono">{settings.phone}</a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <Mail size={14} className="text-red-500 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-[9px] uppercase text-zinc-500 font-mono font-bold">Desk Email</div>
                      <a href={`mailto:${settings.email}`} className="text-white text-xs sm:text-sm font-semibold hover:underline block font-mono">{settings.email}</a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <MapPin size={14} className="text-red-500 mt-1 flex-shrink-0" />
                    <div>
                      <div className="text-[9px] uppercase text-zinc-500 font-mono font-bold">Location</div>
                      <p className="text-zinc-400 text-xs leading-relaxed">{settings.address}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-900">
                  <a 
                    href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center space-x-2 w-full bg-green-600 hover:bg-green-700 text-white font-sans font-bold py-3 rounded-sm text-[10px] tracking-widest uppercase transition-colors"
                  >
                    <MessageSquare size={13} />
                    <span>WhatsApp desk</span>
                  </a>
                </div>
              </div>

              {/* Gym Operating Hours */}
              <div className="bg-[#0a0a0a] rounded-sm border border-zinc-900 p-6 space-y-4">
                <h3 className="font-display font-bold text-base text-white border-b border-zinc-900 pb-3 uppercase tracking-tight">
                  OPERATING HOURS
                </h3>
                <div className="space-y-2.5 text-xs font-mono uppercase tracking-wider font-semibold text-zinc-500">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="text-white">6:00 AM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="text-white">7:00 AM - 8:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-red-500">8:00 AM - 2:00 PM</span>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
