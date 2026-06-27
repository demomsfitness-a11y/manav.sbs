import React, { useState } from 'react';
import { Menu, X, LogIn, LogOut, User, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut, User as FirebaseUser } from 'firebase/auth';
import { GymSettings } from '../types';

interface HeaderProps {
  user: FirebaseUser | null;
  isAdmin: boolean;
  onNavigate: (page: string) => void;
  currentPage: string;
  onOpenJoinModal: () => void;
  settings: GymSettings;
}

export default function Header({ 
  user, 
  isAdmin, 
  onNavigate, 
  currentPage, 
  onOpenJoinModal,
  settings
}: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleGoogleSignIn = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Google sign-in error:", error);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      onNavigate('home');
    } catch (error) {
      console.error("Sign-out error:", error);
    }
  };

  const menuItems = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Plans', id: 'plans' },
    { label: 'Gallery', id: 'gallery' },
    { label: 'Contact', id: 'contact' }
  ];

  return (
    <div className="sticky top-0 z-50">
      {/* Top Contact Bar */}
      <div className="h-10 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-4 sm:px-6 text-[11px] uppercase tracking-widest text-zinc-400 font-medium">
        <div className="flex gap-4 sm:gap-6 overflow-hidden text-ellipsis whitespace-nowrap">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> 
            <span className="hidden sm:inline">{settings.address}</span>
            <span className="inline sm:hidden">MS FITNESS</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> 
            <span>{settings.phone}</span>
          </span>
        </div>
        <div className="flex gap-4 flex-shrink-0">
          <button onClick={() => onNavigate('contact')} className="hover:text-white uppercase transition-colors">SUPPORT</button>
          <a 
            href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-white font-bold text-red-500 underline decoration-2 underline-offset-4 uppercase transition-all"
          >
            WHATSAPP LIVE
          </a>
        </div>
      </div>

      {/* Sticky Navbar */}
      <nav className="h-16 flex items-center justify-between px-4 sm:px-8 bg-black/80 backdrop-blur-md border-b border-zinc-900">
        <div 
          onClick={() => onNavigate('home')} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-black italic text-white group-hover:bg-red-500 transition-colors">
            MS
          </div>
          <span className="text-xl font-black tracking-tighter text-white">
            MS <span className="text-red-600 italic">FITNESS</span>
          </span>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 text-[13px] font-semibold tracking-wide">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`transition-colors uppercase cursor-pointer ${
                currentPage === item.id 
                  ? 'text-white border-b-2 border-red-600 pb-1 font-bold' 
                  : 'text-zinc-500 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Right Action buttons */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-3">
              <button
                onClick={() => onNavigate('user-panel')}
                className={`flex items-center space-x-1.5 px-4 py-1.5 rounded-sm border border-zinc-700 hover:bg-zinc-900 transition-all cursor-pointer text-[12px] font-bold uppercase ${
                  currentPage === 'user-panel' ? 'bg-zinc-800 border-red-500 text-red-500' : 'text-zinc-200'
                }`}
              >
                <User size={12} />
                <span>Dashboard</span>
              </button>

              {isAdmin && (
                <button
                  onClick={() => onNavigate('admin-panel')}
                  className={`flex items-center space-x-1 px-4 py-1.5 rounded-sm bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-600/30 transition-all cursor-pointer text-[12px] font-bold uppercase ${
                    currentPage === 'admin-panel' ? 'bg-red-600 text-white' : ''
                  }`}
                >
                  <ShieldAlert size={12} />
                  <span>Admin</span>
                </button>
              )}

              <button
                onClick={handleSignOut}
                className="flex items-center space-x-1 text-zinc-400 hover:text-white text-[12px] font-bold uppercase border border-transparent hover:border-zinc-800 px-3 py-1.5 rounded cursor-pointer transition-all"
                title="Sign Out"
              >
                <LogOut size={12} />
                <span>Exit</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <button
                onClick={() => onNavigate('plans')}
                className="px-5 py-2 text-[12px] font-bold border border-zinc-700 rounded-sm hover:bg-zinc-900 hover:text-white text-zinc-300 transition-all cursor-pointer"
              >
                VIEW PLANS
              </button>
              <button
                onClick={onOpenJoinModal}
                className="px-5 py-2 text-[12px] font-bold bg-red-600 hover:bg-red-700 text-white rounded-sm transition-all cursor-pointer"
              >
                JOIN NOW
              </button>
              <button
                onClick={handleGoogleSignIn}
                className="text-zinc-400 hover:text-white text-[11px] font-semibold flex items-center gap-1 cursor-pointer uppercase tracking-wider"
                title="Member Sign In"
              >
                <LogIn size={12} />
                <span>LOGIN</span>
              </button>
            </div>
          )}
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center space-x-2">
          {user && (
            <button
              onClick={() => onNavigate('user-panel')}
              className={`p-1.5 rounded-sm border border-zinc-800 text-zinc-300 hover:text-white ${
                currentPage === 'user-panel' ? 'bg-zinc-800 text-red-500 border-red-500' : ''
              }`}
            >
              <User size={16} />
            </button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-1.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0d0d0d] border-b border-zinc-800 px-4 pt-2 pb-6 space-y-3"
          >
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsOpen(false);
                }}
                className={`block w-full text-left py-2 text-base font-medium transition-colors uppercase tracking-wider ${
                  currentPage === item.id ? 'text-red-500' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="border-t border-zinc-800 pt-4 space-y-3">
              {user ? (
                <div className="space-y-2">
                  <div className="text-zinc-400 text-xs px-2 mb-1">Logged in as {user.displayName || user.email}</div>
                  
                  {isAdmin && (
                    <button
                      onClick={() => {
                        onNavigate('admin-panel');
                        setIsOpen(false);
                      }}
                      className="flex items-center space-x-2 w-full text-left py-2 text-zinc-200 hover:text-white"
                    >
                      <ShieldAlert size={16} className="text-red-500" />
                      <span>Admin Panel</span>
                    </button>
                  )}
                  
                  <button
                    onClick={() => {
                      onNavigate('user-panel');
                      setIsOpen(false);
                    }}
                    className="flex items-center space-x-2 w-full text-left py-2 text-zinc-200 hover:text-white"
                  >
                    <User size={16} className="text-zinc-400" />
                    <span>Member Dashboard</span>
                  </button>

                  <button
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                    className="flex items-center space-x-2 w-full text-left py-2 text-zinc-400 hover:text-red-500"
                  >
                    <LogOut size={16} />
                    <span>Sign Out</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      handleGoogleSignIn();
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-center space-x-1.5 bg-zinc-900 border border-zinc-800 text-zinc-300 py-2.5 rounded-lg text-sm font-semibold"
                  >
                    <LogIn size={15} />
                    <span>Login</span>
                  </button>
                  <button
                    onClick={() => {
                      onOpenJoinModal();
                      setIsOpen(false);
                    }}
                    className="bg-red-600 text-white text-center py-2.5 rounded-lg text-sm font-semibold"
                  >
                    JOIN NOW
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
