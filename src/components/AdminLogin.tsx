import React, { useState } from 'react';
import { X, ShieldCheck, ShieldAlert, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AdminLoginProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: () => void;
}

export default function AdminLogin({ isOpen, onClose, onLoginSuccess }: AdminLoginProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError('');

    // Check credentials as per user specification: manav20 / 2020
    if (username === 'manav20' && password === '2020') {
      setTimeout(() => {
        setIsLoggingIn(false);
        onLoginSuccess();
        onClose();
        // Reset fields
        setUsername('');
        setPassword('');
      }, 500);
    } else {
      setTimeout(() => {
        setIsLoggingIn(false);
        setError('Invalid administrator credentials.');
      }, 300);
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
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative w-full max-w-sm overflow-hidden rounded-2xl bg-zinc-950 border border-zinc-800 p-6 sm:p-8 text-white shadow-2xl z-10 space-y-6"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="text-red-500 w-5 h-5" />
                <h3 className="font-sans font-extrabold text-base uppercase tracking-wider text-white">
                  ADMIN SIGN-IN
                </h3>
              </div>
              <button 
                onClick={onClose} 
                className="text-zinc-500 hover:text-white p-1 rounded bg-zinc-900 border border-zinc-900 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {error && (
                <div className="flex items-center space-x-2 bg-red-600/10 border border-red-500/20 text-red-500 text-xs py-3 px-4 rounded-lg">
                  <ShieldAlert size={14} className="flex-shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-bold">Admin Username</label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="manav20"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-3 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-bold">Secret Password</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••"
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-lg px-3.5 py-3 text-xs text-white focus:outline-none focus:border-red-500 font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-800 text-white font-sans font-bold py-3 rounded-lg text-xs tracking-wider uppercase transition-colors cursor-pointer flex items-center justify-center space-x-1.5 shadow-lg shadow-red-600/10"
              >
                <Key size={12} />
                <span>{isLoggingIn ? 'Verifying authority...' : 'PROCEED TO CONSOLE'}</span>
              </button>
            </form>

            <div className="text-center pt-2 border-t border-zinc-900 text-[10px] text-zinc-500 font-mono">
              Authorized personnel only. Sessions are audited.
            </div>

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
