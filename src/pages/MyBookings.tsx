import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, MapPin, ChevronRight, CheckCircle2, Clock3, ArrowLeft, X, Scissors, User, IndianRupee } from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { collection, query, where, getDocs, updateDoc, doc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Link } from 'react-router-dom';
import Layout from '../components/Layout';

interface Booking {
  id: string;
  serviceName: string;
  date: string;
  time: string;
  price: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  createdAt: any;
  userName?: string;
  userEmail?: string;
}

export default function MyBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelling, setCancelling] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const fetchBookings = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const q = query(
        collection(db, 'bookings'),
        where('userId', '==', user.uid)
      );
      
      const querySnapshot = await getDocs(q);
      const fetchedBookings: Booking[] = [];
      querySnapshot.forEach((doc) => {
        fetchedBookings.push({ id: doc.id, ...doc.data() } as Booking);
      });
      
      // Sort by date/time (newest first)
      fetchedBookings.sort((a, b) => {
        const dateA = new Date(`${a.date} ${a.time}`).getTime();
        const dateB = new Date(`${b.date} ${b.time}`).getTime();
        return dateB - dateA;
      });
      
      setBookings(fetchedBookings);
    } catch (err: any) {
      console.error('Error fetching bookings:', err);
      setError('Could not load your bookings. Please ensure your database is active.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (bookingId: string) => {
    if (!window.confirm('Are you sure you want to cancel this ritual?')) return;
    
    setCancelling(true);
    setError(''); // Clear previous errors
    try {
      console.log('Attempting to cancel booking:', bookingId);
      const bookingRef = doc(db, 'bookings', bookingId);
      await updateDoc(bookingRef, {
        status: 'cancelled',
        updatedAt: serverTimestamp()
      });
      
      console.log('Booking cancelled successfully');
      // Update local state
      setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
      if (selectedBooking?.id === bookingId) {
        setSelectedBooking(prev => prev ? { ...prev, status: 'cancelled' } : null);
      }
      
    } catch (err: any) {
      console.error('Error cancelling booking:', err);
      setError(`Failed to cancel: ${err.message}. If you are using a custom Firebase project, please ensure the security rules are deployed.`);
    } finally {
      setCancelling(false);
    }
  };

  const isMoreThan24HoursAway = (dateStr: string, timeStr: string) => {
    try {
      // Parse "2026-04-30" and "06:00 PM"
      const appointmentDate = new Date(`${dateStr} ${timeStr}`);
      const now = new Date();
      const diffInHours = (appointmentDate.getTime() - now.getTime()) / (1000 * 60 * 60);
      return diffInHours > 24;
    } catch (e) {
      return false;
    }
  };

  if (!user) {
    return (
      <Layout>
        <div className="min-h-screen bg-luxury-black flex items-center justify-center pt-20 px-4">
          <div className="text-center">
            <h2 className="text-2xl font-serif text-white mb-4">Please sign in to view your bookings</h2>
            <p className="text-gray-400 mb-8">You need an account to track your luxury ritual reservations.</p>
            <Link to="/" className="text-gold uppercase tracking-widest font-bold border-b border-gold">Return to Sanctuary</Link>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-luxury-black pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <header className="mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link to="/" className="inline-flex items-center space-x-2 text-gold/60 hover:text-gold transition-colors mb-8 uppercase tracking-widest text-[10px] font-bold">
                <ArrowLeft size={14} />
                <span>Back to Sanctuary</span>
              </Link>
              <h1 className="text-4xl sm:text-5xl font-serif text-white mb-4">My Bookings</h1>
              <div className="h-[2px] w-24 bg-gold mb-6"></div>
              <p className="text-gray-400">View and manage your upcoming rituals at Aureum.</p>
            </motion.div>
          </header>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <div className="w-12 h-12 border-t-2 border-gold rounded-full animate-spin"></div>
              <p className="text-gold font-medium tracking-widest uppercase text-xs">Retrieving your rituals...</p>
            </div>
          ) : error ? (
            <div className="bg-red-900/20 border border-red-500/50 p-6 text-center">
              <p className="text-red-400 mb-2">{error}</p>
              <p className="text-gray-500 text-sm">Check your internet connection or try again later.</p>
            </div>
          ) : bookings.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 bg-white/5 border border-gold/10"
            >
              <Calendar className="w-12 h-12 text-gold/30 mx-auto mb-4" />
              <h3 className="text-xl text-white mb-2">No bookings found</h3>
              <p className="text-gray-400 mb-8">You haven't scheduled any rituals yet.</p>
              <Link 
                to="/services" 
                className="inline-block bg-gold hover:bg-white text-luxury-black font-bold px-8 py-3 transition-colors"
              >
                Explore Services
              </Link>
            </motion.div>
          ) : (
            <div className="space-y-6">
              {bookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white/5 border border-gold/10 hover:border-gold/30 transition-all duration-300 overflow-hidden"
                >
                  <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                         <span className={`text-[10px] uppercase tracking-widest px-2 py-1 ${
                          booking.status === 'confirmed' ? 'bg-green-500/10 text-green-400' : 
                          booking.status === 'completed' ? 'bg-blue-500/10 text-blue-400' : 
                          booking.status === 'cancelled' ? 'bg-red-500/10 text-red-400' :
                          'bg-gold/10 text-gold'
                        }`}>
                          {booking.status || 'Pending'}
                        </span>
                        <span className="text-gold/50 text-xs font-mono">#{booking.id.slice(-6).toUpperCase()}</span>
                      </div>
                      <h3 className="text-2xl font-serif text-white mb-4 group-hover:text-gold transition-colors">
                        {booking.serviceName}
                      </h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center text-gray-300 space-x-3">
                          <Calendar size={16} className="text-gold" />
                          <span className="text-sm">{booking.date}</span>
                        </div>
                        <div className="flex items-center text-gray-300 space-x-3">
                          <Clock size={16} className="text-gold" />
                          <span className="text-sm">{booking.time}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 sm:mt-0 sm:ml-8 flex flex-col items-start sm:items-end w-full sm:w-auto border-t sm:border-t-0 border-gold/10 pt-6 sm:pt-0">
                      <div className="text-3xl font-serif text-gold mb-2">{booking.price}</div>
                      <p className="text-[10px] text-gray-500 tracking-widest uppercase mb-4">Total Amount Paid</p>
                      <button 
                        onClick={() => {
                          setError('');
                          setSelectedBooking(booking);
                        }}
                        className="text-gold hover:text-white transition-colors flex items-center space-x-2 text-sm uppercase tracking-widest font-bold"
                      >
                        <span>View Details</span>
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          <div className="mt-16 text-center">
              <p className="text-gray-500 text-xs uppercase tracking-[0.2em] mb-4">Need to reschedule?</p>
              <p className="text-gray-400 text-sm">
                  Contact our concierge at <span className="text-gold">+91 011 4165 7777</span> for immediate assistance.
              </p>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-luxury-black/95 backdrop-blur-md"
              onClick={() => setSelectedBooking(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass border border-gold/30 p-8"
            >
              <button 
                onClick={() => setSelectedBooking(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gold transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex items-center space-x-3 mb-6">
                <Scissors className="text-gold" size={24} />
                <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold">Ritual Overview</span>
              </div>

              <h2 className="text-4xl font-serif text-white mb-2">{selectedBooking.serviceName}</h2>
              <div className="flex items-center space-x-3 mb-8">
                <span className={`text-[10px] uppercase tracking-widest px-2 py-0.5 ${
                  selectedBooking.status === 'confirmed' ? 'bg-green-500/10 text-green-400' : 
                  selectedBooking.status === 'cancelled' ? 'bg-red-500/10 text-red-400' :
                  'bg-gold/10 text-gold'
                }`}>
                  {selectedBooking.status || 'Pending'}
                </span>
                <span className="text-gray-500 text-xs font-mono">ID: {selectedBooking.id}</span>
              </div>

              {error && (
                <div className="mb-6 p-4 bg-red-900/20 border border-red-500/30 text-red-200 text-xs text-center font-bold">
                  {error}
                </div>
              )}

              <div className="space-y-6 mb-8">
                <div className="grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gold/50 font-bold mb-2">Schedule</p>
                    <div className="space-y-2">
                       <div className="flex items-center text-white space-x-3">
                        <Calendar size={14} className="text-gold" />
                        <span className="text-sm">{selectedBooking.date}</span>
                      </div>
                      <div className="flex items-center text-white space-x-3">
                        <Clock size={14} className="text-gold" />
                        <span className="text-sm">{selectedBooking.time}</span>
                      </div>
                    </div>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-widest text-gold/50 font-bold mb-2">Investment</p>
                    <div className="flex items-center text-3xl font-serif text-white">
                      <IndianRupee size={20} className="text-gold mr-1" />
                      <span>{selectedBooking.price.replace('₹', '')}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-widest text-gold/50 font-bold mb-2">Guest Profile</p>
                  <div className="bg-white/5 p-4 border border-gold/10">
                    <div className="flex items-center space-x-3 mb-2">
                      <User size={14} className="text-gold" />
                      <span className="text-sm text-white">{selectedBooking.userName || user.displayName || 'Luxury Guest'}</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin size={14} className="text-gold" />
                      <span className="text-sm text-gray-400">Aureum Luxury Salon, Studio 7</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gold/5 border border-gold/20 text-center mb-6">
                <p className="text-xs text-gold/80 italic">Please arrive 15 minutes prior to your ritual for a complimentary aromatherapy welcome.</p>
              </div>

              {selectedBooking.status !== 'cancelled' && selectedBooking.status !== 'completed' && (
                <div className="mb-6">
                  {isMoreThan24HoursAway(selectedBooking.date, selectedBooking.time) ? (
                    <button 
                      onClick={() => handleCancelBooking(selectedBooking.id)}
                      disabled={cancelling}
                      className="w-full border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white transition-all py-3 flex items-center justify-center space-x-2 uppercase tracking-widest text-[10px] font-bold disabled:opacity-50"
                    >
                      {cancelling ? (
                        <span>Processing Cancellation...</span>
                      ) : (
                        <>
                          <X size={14} />
                          <span>Cancel Ritual</span>
                        </>
                      )}
                    </button>
                  ) : (
                    <div className="p-3 bg-red-900/10 border border-red-900/20 rounded text-center">
                      <p className="text-[10px] text-red-400/80 uppercase tracking-widest">Cancellation window expired</p>
                      <p className="text-[9px] text-gray-500 mt-1 italic">Rituals cannot be cancelled within 24 hours of the appointment.</p>
                    </div>
                  )}
                </div>
              )}

              <button 
                onClick={() => setSelectedBooking(null)}
                className="w-full bg-gold hover:bg-white text-luxury-black font-bold py-4 transition-all uppercase tracking-[0.2em] text-xs"
              >
                Close Overview
              </button>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
