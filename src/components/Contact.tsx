import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { motion } from 'motion/react';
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
    <section id="contact" className="py-24 bg-[#0a0a0a] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-block bg-red-600/10 text-red-500 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest font-mono">
            Get In Touch
          </div>
          <h2 className="font-sans font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
            CONNECT WITH <span className="text-red-600">COACHING</span> TEAM
          </h2>
          <p className="text-zinc-400 text-base">
            Have queries regarding customized schedules, diet plans, or pricing options? Drop us a line and our front desk will respond immediately.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Gym Details Block */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-zinc-950 p-8 sm:p-10 rounded-2xl border border-zinc-800 space-y-8">
            <div className="space-y-6">
              <h3 className="font-sans font-extrabold text-2xl text-white tracking-tight">
                MS FITNESS GYM
              </h3>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Our facilities are armed with professional trainers, industry-standard machinery, and separate locker spaces for maximum comfort and training efficiency.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <a href={`tel:${settings.phone}`} className="flex items-start space-x-4 group">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 text-red-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-mono font-bold">Call Center</h4>
                  <p className="text-white text-base font-semibold font-sans mt-0.5">{settings.phone}</p>
                </div>
              </a>

              {/* Email */}
              <a href={`mailto:${settings.email}`} className="flex items-start space-x-4 group">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 text-red-500 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-600 group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-mono font-bold">Email Queries</h4>
                  <p className="text-white text-base font-semibold font-sans mt-0.5">{settings.email}</p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-zinc-900 border border-zinc-800 text-red-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs uppercase tracking-widest text-zinc-500 font-mono font-bold">Location</h4>
                  <p className="text-zinc-300 text-sm font-sans mt-0.5 leading-relaxed">{settings.address}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Trigger */}
            <div className="pt-4 border-t border-zinc-900">
              <a 
                href={`https://wa.me/${settings.whatsapp.replace(/\D/g, '')}`}
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 w-full bg-green-600 hover:bg-green-700 text-white font-sans font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-green-600/10 text-sm uppercase tracking-wider"
              >
                <MessageSquare size={16} />
                <span>CHAT VIA WHATSAPP</span>
              </a>
            </div>
          </div>

          {/* Contact Form Block */}
          <div className="lg:col-span-7 bg-zinc-950 p-8 sm:p-10 rounded-2xl border border-zinc-800 flex flex-col justify-between">
            {isSuccess ? (
              <div className="text-center py-16 space-y-6 flex-grow flex flex-col justify-center items-center">
                <CheckCircle2 size={56} className="text-green-500 animate-pulse" />
                <div className="space-y-2">
                  <h4 className="font-sans font-bold text-xl text-white">MESSAGE TRANSMITTED</h4>
                  <p className="text-zinc-400 text-sm max-w-sm">
                    Thank you! We have received your inquiry. A MS Fitness coordinator will contact you shortly.
                  </p>
                </div>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white px-6 py-2.5 rounded-lg text-sm"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5 flex-grow">
                
                <h3 className="font-sans font-bold text-xl text-white mb-2 tracking-tight">
                  SEND AN INSTANT MESSAGE
                </h3>

                {error && (
                  <div className="bg-red-600/10 border border-red-500/20 text-red-500 text-xs py-3 px-4 rounded-lg">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold font-mono">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-3 text-sm text-white focus:outline-none"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-1">
                    <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold font-mono">Phone Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. 555-0199"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-3 text-sm text-white focus:outline-none"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold font-mono">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-3 text-sm text-white focus:outline-none"
                  />
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label className="text-xs uppercase tracking-wider text-zinc-400 font-semibold font-mono">Your Message *</label>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Write your custom requests, coaching questions, or slot availability queries here..."
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-red-500 rounded-lg px-4 py-3 text-sm text-white focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-sans font-bold py-4 rounded-xl flex items-center justify-center space-x-2 cursor-pointer shadow-lg shadow-red-600/10 text-sm uppercase tracking-wider"
                >
                  <Send size={15} />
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
