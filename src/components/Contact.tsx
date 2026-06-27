import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { GymSettings, FormResponse } from '../types';
import { DataService } from '../services/dataService';

interface ContactProps {
  settings: GymSettings;
}

export default function Contact({ settings }: ContactProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');

    if (!name || !email || !message) {
      setError('Please fill in Name, Email, and Message.');
      setIsSubmitting(false);
      return;
    }

    const responseData: FormResponse = {
      id: 'resp-' + Date.now() + Math.random().toString(36).substr(2, 4),
      name,
      phone,
      email,
      message,
      createdAt: new Date().toISOString()
    };

    try {
      await DataService.submitContactForm(responseData);
      setIsSuccess(true);
      setName('');
      setPhone('');
      setEmail('');
      setMessage('');
    } catch (err: any) {
      console.error(err);
      setError('Failed to submit message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-black relative border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-left max-w-3xl mb-16 space-y-2">
          <span className="text-red-500 font-mono font-bold text-xs uppercase tracking-widest block">
            05 / CONTACT CHANNEL
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tighter uppercase">
            CONNECT WITH COACHING TEAM
          </h2>
          <div className="w-16 h-1 bg-red-600 mt-2" />
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed pt-4 max-w-2xl">
            Have queries about custom schedules, body-composition slots, or membership plans? Drop us a line and our front desk will reply instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto items-stretch">
          
          {/* Gym Details Block */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#0a0a0a] p-8 sm:p-10 rounded-sm border border-zinc-900 space-y-8">
            <div className="space-y-6">
              <h3 className="font-display font-black text-xl text-white tracking-tight uppercase">
                MS FITNESS WORLDWIDE
              </h3>
              <p className="text-zinc-500 text-xs sm:text-sm leading-relaxed">
                Armed with competitive training professionals, heavy-duty plates, and designated training decks for maximum athletic output.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <a href={`tel:${settings.phone}`} className="flex items-start space-x-4 group">
                <div className="w-10 h-10 bg-black border border-zinc-900 text-red-500 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Phone size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-bold">Call Center</h4>
                  <p className="text-white text-sm sm:text-base font-semibold font-mono mt-0.5">{settings.phone}</p>
                </div>
              </a>

              {/* Email */}
              <a href={`mailto:${settings.email}`} className="flex items-start space-x-4 group">
                <div className="w-10 h-10 bg-black border border-zinc-900 text-red-500 rounded-sm flex items-center justify-center flex-shrink-0 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Mail size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-bold">Email Queries</h4>
                  <p className="text-white text-sm sm:text-base font-semibold font-mono mt-0.5">{settings.email}</p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-black border border-zinc-900 text-red-500 rounded-sm flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest text-zinc-500 font-mono font-bold">Location</h4>
                  <p className="text-zinc-400 text-xs sm:text-sm font-sans mt-0.5 leading-relaxed">{settings.address}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Trigger */}
            <div className="pt-4 border-t border-zinc-900">
              <a 
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full bg-green-600 hover:bg-green-700 text-white font-sans font-bold py-3.5 rounded-sm transition-all shadow-md shadow-green-600/10 text-xs uppercase tracking-widest"
              >
                <MessageSquare size={14} />
                <span>CHAT VIA WHATSAPP</span>
              </a>
            </div>
          </div>

          {/* Contact Form Block */}
          <div className="lg:col-span-7 bg-[#0a0a0a] p-8 sm:p-10 rounded-sm border border-zinc-900 flex flex-col justify-between">
            {isSuccess ? (
              <div className="text-center py-16 space-y-6 flex-grow flex flex-col justify-center items-center">
                <CheckCircle2 size={48} className="text-green-500 animate-pulse" />
                <div className="space-y-2">
                  <h4 className="font-display font-bold text-lg text-white uppercase tracking-tight">MESSAGE TRANSMITTED</h4>
                  <p className="text-zinc-500 text-xs sm:text-sm max-w-sm leading-relaxed">
                    Thank you! We have received your inquiry. A MS Fitness coordinator will reach out shortly.
                  </p>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white px-6 py-2.5 rounded-sm text-xs tracking-wider uppercase font-bold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 flex-grow">
                
                <h3 className="font-display font-bold text-lg text-white mb-2 tracking-tight uppercase">
                  SEND AN INSTANT MESSAGE
                </h3>

                {error && (
                  <div className="bg-red-600/10 border border-red-500/20 text-red-500 text-xs py-3 px-4 rounded-sm">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-black border border-zinc-900 focus:border-red-600 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 transition-colors"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 555-0199"
                      className="w-full bg-black border border-zinc-900 focus:border-red-600 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full bg-black border border-zinc-900 focus:border-red-600 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold font-mono">Your Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your custom requests, coaching questions, or slot availability queries here..."
                    className="w-full bg-black border border-zinc-900 focus:border-red-600 rounded-sm px-4 py-3 text-xs sm:text-sm text-white focus:outline-none focus:ring-0 resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-sans font-bold py-4 rounded-sm flex items-center justify-center space-x-2 cursor-pointer transition-all text-xs uppercase tracking-widest"
                >
                  <Send size={14} />
                  <span>{isSubmitting ? 'SENDING INQUIRY...' : 'TRANSMIT QUERY'}</span>
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
