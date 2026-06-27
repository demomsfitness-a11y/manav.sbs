import React, { useState } from 'react';
import { X, ShieldCheck, ShieldAlert, Key } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DataService } from '../services/dataService';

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setError('');

    try {
      const creds = await DataService.getAdminCredentials();
      const targetUsername = creds.username || 'manav20';
      const targetPassword = creds.password || '2020';

      if (username === targetUsername && password === targetPassword) {
        setIsLoggingIn(false);
        onLoginSuccess();
        onClose();
        // Reset fields
        setUsername('');
        setPassword('');
      } else {
        setIsLoggingIn(false);
        setError('Invalid administrator credentials.');
      }
    } catch (err) {
      setIsLoggingIn(false);
      setError('Database connection error. Try again.');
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
            className="relative w-full max-w-sm overflow-hidden rounded-sm bg-[#0a0a0a] border border-zinc-900 p-6 sm:p-8 text-white shadow-2xl z-10 space-y-6"
          >
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-zinc-900 pb-4">
              <div className="flex items-center space-x-2">
                <ShieldCheck className="text-red-500 w-4 h-4" />
                <h3 className="font-display font-black text-sm uppercase tracking-widest text-white">
                  ADMIN SIGN-IN
                </h3>
              </div>
              <button 
                onClick={onClose} 
                className="text-zinc-500 hover:text-white p-1 rounded-sm bg-black border border-zinc-900 transition-colors cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {error && (
                <div className="flex items-center space-x-2 bg-red-600/10 border border-red-500/20 text-red-500 text-xs py-3 px-4 rounded-sm">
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
                  className="w-full bg-black border border-zinc-900 focus:border-red-600 rounded-sm px-3.5 py-3 text-xs text-white focus:outline-none focus:ring-0 font-mono transition-colors"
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
                  className="w-full bg-black border border-zinc-900 focus:border-red-600 rounded-sm px-3.5 py-3 text-xs text-white focus:outline-none focus:ring-0 font-mono transition-colors"
                />
              </div>

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full bg-red-600 hover:bg-red-700 disabled:bg-zinc-900 text-white font-sans font-bold py-3.5 rounded-sm text-xs tracking-widest uppercase transition-colors cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <Key size={12} />
                <span>{isLoggingIn ? 'Verifying authority...' : 'PROCEED TO CONSOLE'}</span>
              </button>
            </form>

            <div className="text-center pt-2 border-t border-zinc-900 text-[9px] text-zinc-600 font-mono uppercase tracking-wider">
              Authorized personnel only. Sessions are audited.
            </div>

          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
}
