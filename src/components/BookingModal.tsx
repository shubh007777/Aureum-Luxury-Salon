import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { X, Calendar, Clock, CheckCircle2, Loader2, AlertCircle } from 'lucide-react';
import { Service } from '../constants';
import { useAuth } from '../lib/AuthContext';
import { createBooking } from '../services/bookingService';
import { testConnection } from '../lib/firebase';
import Button from './Button';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Service | null;
}

export default function BookingModal({ isOpen, onClose, service }: BookingModalProps) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    date: '',
    time: ''
  });

  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !service || loading) return;

    setLoading(true);
    setError('');

    try {
      // Step 1: Detect connectivity issues early
      const connectionTest = await testConnection();
      if (connectionTest !== true) {
        throw new Error(`Database connection failed: ${connectionTest}. Please check if Firestore is initialized in your Firebase Console and the project is active.`);
      }

      // Step 2: Create the booking
      await createBooking({
        serviceId: service.id,
        serviceName: service.name,
        userId: user.uid,
        userEmail: user.email || '',
        userName: user.displayName || 'Anonymous',
        date: formData.date,
        time: formData.time,
        price: service.price
      });
      
      setSuccess(true);
      setTimeout(() => {
        onSuccessClose();
      }, 3000);
    } catch (err: any) {
      console.error('Booking Error:', err);
      let friendlyMessage = err.message;
      if (err.code === 'permission-denied') {
        friendlyMessage = 'Access Denied: Please check your Firestore Security Rules.';
      }
      setError(friendlyMessage || 'Failed to create booking. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const onSuccessClose = () => {
    setSuccess(false);
    setError('');
    setFormData({ date: '', time: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-lg glass border border-gold/20 p-8"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-gold transition-colors"
            >
              <X size={24} />
            </button>

            {success ? (
              <div className="text-center py-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                  <CheckCircle2 size={48} className="text-gold" />
                </motion.div>
                <h2 className="text-3xl font-serif italic mb-4 gold-text-gradient">Booking Confirmed</h2>
                <p className="text-gray-400 mb-8 max-w-xs mx-auto">
                  Your appointment for {service?.name} has been received. You can track all your rituals in the "My Bookings" section.
                </p>
                <div className="space-y-4">
                  <Button 
                    onClick={() => {
                      onSuccessClose();
                      navigate('/my-bookings');
                    }} 
                    className="w-full"
                  >
                    View My Bookings
                  </Button>
                  <button 
                    onClick={onSuccessClose}
                    className="text-xs uppercase tracking-widest text-gray-500 hover:text-gold transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <span className="text-gold uppercase tracking-widest text-[10px] font-bold">Reserving Ritual</span>
                  <h2 className="text-3xl font-serif italic mb-2 gold-text-gradient">{service?.name}</h2>
                  <div className="flex items-center space-x-4 text-xs text-gray-500 uppercase tracking-widest">
                    <span>{service?.duration}</span>
                    <span className="text-gold">•</span>
                    <span>{service?.price}</span>
                  </div>
                </div>

                {error && (
                  <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-[10px] uppercase tracking-widest font-bold text-center">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Preferred Date</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                      <input
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full bg-luxury-black/50 border border-gold/10 px-10 py-3 text-white text-sm focus:border-gold/50 outline-none transition-all appearance-none"
                        value={formData.date}
                        style={{ colorScheme: 'dark' }} // Native date picker styling
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 font-bold mb-3">Preferred Time</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                      <select
                        required
                        className="w-full bg-luxury-black/50 border border-gold/10 px-10 py-3 text-white text-sm focus:border-gold/50 outline-none transition-all appearance-none cursor-pointer"
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                      >
                        <option value="">Select Time Slot</option>
                        {['10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM', '07:00 PM'].map(t => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gold hover:bg-white text-luxury-black font-bold py-4 transition-colors relative flex items-center justify-center space-x-2"
                    >
                      {loading && <Loader2 className="animate-spin" size={18} />}
                      <span>Confirm Reservation</span>
                    </button>
                    <p className="text-center text-[10px] text-gray-500 uppercase tracking-widest mt-4">
                      By clicking you agree to our 24h cancellation policy
                    </p>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
