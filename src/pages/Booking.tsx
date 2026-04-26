import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { useSearchParams } from 'react-router-dom';
import { SERVICES } from '../constants';
import Button from '../components/Button';
import { CheckCircle2, Calendar as CalendarIcon, Clock, Scissors, User, Mail, Phone, Loader2 } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../lib/AuthContext';
import { createBooking, getUserBookings, BookingData } from '../services/bookingService';
import AuthModal from '../components/AuthModal';

export default function Booking() {
  const { user, loading: authLoading } = useAuth();
  const [searchParams] = useSearchParams();
  const preSelectedService = searchParams.get('service');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceId: preSelectedService || '',
    date: '',
    time: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [userBookings, setUserBookings] = useState<any[]>([]);
  const [loadingBookings, setLoadingBookings] = useState(false);

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.displayName || '',
        email: user.email || ''
      }));
      fetchBookings();
    }
  }, [user]);

  useEffect(() => {
    if (preSelectedService) {
      setFormData(prev => ({ ...prev, serviceId: preSelectedService }));
    }
  }, [preSelectedService]);

  const fetchBookings = async () => {
    if (!user) return;
    setLoadingBookings(true);
    try {
      const bookings = await getUserBookings(user.uid);
      setUserBookings(bookings);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }

    setIsSubmitting(true);
    const selectedService = SERVICES.find(s => s.id === formData.serviceId);
    
    try {
      await createBooking({
        serviceId: formData.serviceId,
        serviceName: selectedService?.name || 'Custom Service',
        userId: user.uid,
        userEmail: user.email || formData.email,
        userName: user.displayName || formData.name,
        date: formData.date,
        time: formData.time,
        price: selectedService?.price || '₹0'
      });
      setIsSuccess(true);
      fetchBookings();
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedService = SERVICES.find(s => s.id === formData.serviceId);

  if (authLoading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader2 className="animate-spin text-gold" size={48} />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <section className="pt-40 pb-24 bg-luxury-black min-h-[90vh]">
        <div className="max-w-7xl mx-auto px-6 w-full space-y-24">
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
            {/* Reservation Copy */}
            <div className="space-y-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Securing Your <span className="gold-text-gradient not-italic">Sanctuary</span></h1>
                <p className="text-gray-400 text-lg font-light leading-relaxed">
                  Luxury is time personified. Select your desired treatment and preferred window of indulgence. Our concierge will confirm your atelier session within the hour.
                </p>
              </motion.div>

              <div className="space-y-8">
                <div className="flex items-center space-x-6 p-6 border-l-2 border-gold/30 bg-luxury-charcoal/30">
                  <Scissors className="text-gold w-8 h-8" />
                  <div>
                    <h4 className="text-gold uppercase tracking-widest text-xs font-bold mb-1">Unmatched Artistry</h4>
                    <p className="text-gray-500 text-sm">Every session is handled by a master of the craft.</p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 p-6 border-l-2 border-gold/30 bg-luxury-charcoal/30">
                  <CheckCircle2 className="text-gold w-8 h-8" />
                  <div>
                    <h4 className="text-gold uppercase tracking-widest text-xs font-bold mb-1">Private Consultations</h4>
                    <p className="text-gray-500 text-sm">Bespoke results tailored to your unique biology.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-8 md:p-12 relative overflow-hidden"
            >
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {!user && (
                      <div className="p-4 bg-gold/5 border border-gold/20 mb-6">
                        <p className="text-xs text-gold uppercase tracking-widest leading-relaxed text-center">
                          Sign in to access your existing account and save your booking preferences.
                        </p>
                        <button 
                          type="button"
                          onClick={() => setIsAuthModalOpen(true)}
                          className="w-full mt-4 text-xs font-bold text-white uppercase tracking-widest hover:text-gold transition-colors underline underline-offset-4"
                        >
                          Sign In / Sign Up
                        </button>
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Your Name</label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <input
                            required
                            type="text"
                            placeholder="Lord/Lady Name"
                            className="w-full bg-luxury-black/50 border border-gold/20 py-4 pl-12 pr-4 text-sm focus:border-gold outline-none transition-all placeholder:text-gray-700 font-light"
                            value={formData.name}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Contact Number</label>
                        <div className="relative">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <input
                            required
                            type="tel"
                            placeholder="+91 00000 00000"
                            className="w-full bg-luxury-black/50 border border-gold/20 py-4 pl-12 pr-4 text-sm focus:border-gold outline-none transition-all placeholder:text-gray-700 font-light"
                            value={formData.phone}
                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Electronic Mail</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <input
                          required
                          type="email"
                          placeholder="excellence@domain.com"
                          className="w-full bg-luxury-black/50 border border-gold/20 py-4 pl-12 pr-4 text-sm focus:border-gold outline-none transition-all placeholder:text-gray-700 font-light"
                          value={formData.email}
                          onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Desired Treatment</label>
                      <div className="relative">
                        <Scissors className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                        <select
                          required
                          className="w-full bg-luxury-black/50 border border-gold/20 py-4 pl-12 pr-4 text-sm focus:border-gold outline-none transition-all appearance-none font-light"
                          value={formData.serviceId}
                          onChange={e => setFormData({ ...formData, serviceId: e.target.value })}
                        >
                          <option value="" disabled className="bg-luxury-black">Select Your Artistry</option>
                          {SERVICES.map(s => (
                            <option key={s.id} value={s.id} className="bg-luxury-black">{s.name} — {s.price}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Reservation Date</label>
                        <div className="relative">
                          <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <input
                            required
                            type="date"
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full bg-luxury-black/50 border border-gold/20 py-4 pl-12 pr-4 text-sm focus:border-gold outline-none transition-all font-light"
                            style={{ colorScheme: 'dark' }}
                            value={formData.date}
                            onChange={e => setFormData({ ...formData, date: e.target.value })}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Preferred Slot</label>
                        <div className="relative">
                          <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                          <select
                            required
                            className="w-full bg-luxury-black/50 border border-gold/20 py-4 pl-12 pr-4 text-sm focus:border-gold outline-none transition-all appearance-none font-light"
                            value={formData.time}
                            onChange={e => setFormData({ ...formData, time: e.target.value })}
                          >
                            <option value="" disabled className="bg-luxury-black">Select Time</option>
                            {['10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'].map(t => (
                              <option key={t} value={t} className="bg-luxury-black">{t}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6">
                      <Button 
                        type="submit" 
                        className="w-full py-5 font-bold" 
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center">
                            <motion.span 
                              animate={{ rotate: 360 }} 
                              transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                              className="mr-3 w-4 h-4 border-2 border-luxury-black/30 border-t-luxury-black rounded-full"
                            />
                            Processing...
                          </span>
                        ) : 'Confirm Reservation Request'}
                      </Button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12 space-y-8"
                  >
                    <div className="w-20 h-20 bg-gold/10 border border-gold rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={40} className="text-gold" />
                    </div>
                    <div>
                      <h3 className="text-3xl font-serif mb-4 italic">Request Received</h3>
                      <p className="text-gray-400 font-light max-w-sm mx-auto">
                        Thank you, <span className="text-white font-semibold">{formData.name}</span>. 
                        Our concierge is reviewing your request for <span className="text-gold font-bold">{selectedService?.name}</span>.
                        Expect a confirmation shortly.
                      </p>
                    </div>
                    <Button 
                      variant="outline" 
                      onClick={() => setIsSuccess(false)}
                      className="mt-8"
                    >
                      Make Another Booking
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* User Bookings Section */}
          {user && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="pt-24 border-t border-gold/10"
            >
              <h2 className="text-4xl font-serif italic mb-12 text-center underline decoration-gold/30 underline-offset-8">My <span className="not-italic gold-text-gradient">Indulgences</span></h2>
              
              {loadingBookings ? (
                <div className="flex justify-center py-12">
                   <Loader2 className="animate-spin text-gold" size={32} />
                </div>
              ) : userBookings.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {userBookings.map((booking: any) => (
                    <div key={booking.id} className="glass p-6 border border-gold/10 hover:border-gold/30 transition-all flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between mb-4">
                          <span className={cn(
                            "px-2 py-1 text-[8px] uppercase tracking-widest font-bold border",
                            booking.status === 'confirmed' ? "border-green-500/50 text-green-500" : 
                            booking.status === 'cancelled' ? "border-red-500/50 text-red-500" : "border-gold/50 text-gold"
                          )}>
                            {booking.status}
                          </span>
                          <span className="text-gray-500 text-[10px] uppercase tracking-widest">{booking.price}</span>
                        </div>
                        <h4 className="text-xl font-serif mb-4">{booking.serviceName}</h4>
                        <div className="space-y-2 text-xs text-gray-400 font-light">
                          <div className="flex items-center space-x-2">
                            <CalendarIcon size={14} className="text-gold/60" />
                            <span>{new Date(booking.date).toLocaleDateString(undefined, { weekday: 'short', month: 'long', day: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Clock size={14} className="text-gold/60" />
                            <span>{booking.time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 border border-gold/10 border-dashed">
                  <p className="text-gray-500 text-sm italic">You have no scheduled indulgences at this time.</p>
                </div>
              )}
            </motion.div>
          )}

        </div>
      </section>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </Layout>
  );
}
