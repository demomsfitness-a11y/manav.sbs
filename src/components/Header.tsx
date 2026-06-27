import React, { useState } from 'react';
import { Menu, X, LogIn, LogOut, User, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { auth, googleProvider } from '../firebase';
import { signInWithPopup, signOut, User as FirebaseUser } from 'firebase/auth';

interface HeaderProps {
  user: FirebaseUser | null;
  isAdmin: boolean;
  onNavigate: (page: string) => void;
  currentPage: string;
  onOpenJoinModal: () => void;
}

export default function Header({ 
  user, 
  isAdmin, 
  onNavigate, 
  currentPage, 
  onOpenJoinModal 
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
    <nav className="sticky top-0 z-50 bg-[#0d0d0d]/90 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div 
            onClick={() => onNavigate('home')} 
            className="flex items-center space-x-2 cursor-pointer group"
          >
            <div className="w-10 h-10 bg-red-600 rounded flex items-center justify-center font-bold text-xl text-white tracking-tighter skew-x-3 group-hover:bg-red-500 transition-colors">
              MS
            </div>
            <span className="font-sans font-bold text-2xl tracking-tight text-white">
              FITNESS
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`font-sans font-medium text-sm transition-colors uppercase tracking-wider cursor-pointer ${
                  currentPage === item.id 
                    ? 'text-red-500 font-semibold' 
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Action buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onNavigate('user-panel')}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border border-zinc-700 hover:bg-zinc-800 transition-all cursor-pointer text-xs uppercase tracking-wider ${
                    currentPage === 'user-panel' ? 'bg-zinc-800 border-red-500 text-red-500' : 'text-zinc-200'
                  }`}
                >
                  <User size={14} />
                  <span>Dashboard</span>
                </button>

                {isAdmin && (
                  <button
                    onClick={() => onNavigate('admin-panel')}
                    className={`flex items-center space-x-1 px-3 py-1.5 rounded-full bg-red-600/10 hover:bg-red-600/20 text-red-500 border border-red-600/30 transition-all cursor-pointer text-xs uppercase tracking-wider ${
                      currentPage === 'admin-panel' ? 'bg-red-600 text-white' : ''
                    }`}
                  >
                    <ShieldAlert size={14} />
                    <span>Admin</span>
                  </button>
                )}

                <button
                  onClick={handleSignOut}
                  className="flex items-center space-x-1 text-zinc-400 hover:text-white text-xs uppercase tracking-widest border border-transparent hover:border-zinc-800 px-3 py-1.5 rounded cursor-pointer transition-all"
                  title="Sign Out"
                >
                  <LogOut size={14} />
                  <span>Exit</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={handleGoogleSignIn}
                  className="flex items-center space-x-1.5 bg-zinc-900 border border-zinc-800 text-zinc-200 hover:text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-zinc-800 cursor-pointer transition-all"
                >
                  <LogIn size={15} />
                  <span>Member Login</span>
                </button>

                <button
                  onClick={onOpenJoinModal}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold text-sm px-5 py-2 rounded-lg cursor-pointer transition-all transform hover:scale-[1.02] shadow-lg shadow-red-600/20"
                >
                  JOIN NOW
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="md:hidden flex items-center space-x-2">
            {user && (
              <button
                onClick={() => onNavigate('user-panel')}
                className={`p-2 rounded border border-zinc-800 text-zinc-300 hover:text-white ${
                  currentPage === 'user-panel' ? 'bg-zinc-800 text-red-500 border-red-500' : ''
                }`}
              >
                <User size={18} />
              </button>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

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
    </nav>
  );
}
