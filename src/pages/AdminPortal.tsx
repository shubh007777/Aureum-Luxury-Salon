import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Clock, User, Mail, Search, Filter, 
  Trash2, CheckCircle, Clock3, Plus, X, 
  ChevronRight, Phone, IndianRupee, Database
} from 'lucide-react';
import { useAuth } from '../lib/AuthContext';
import { 
  collection, query, getDocs, orderBy, 
  updateDoc, deleteDoc, doc, addDoc, serverTimestamp 
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SERVICES } from '../constants';
import Button from '../components/Button';
import Layout from '../components/Layout';

interface Booking {
  id: string;
  serviceName: string;
  serviceId: string;
  date: string;
  time: string;
  price: string;
  status: 'confirmed' | 'pending' | 'completed' | 'cancelled';
  userName: string;
  userEmail: string;
  userId: string;
  createdAt: any;
}

export default function AdminPortal() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');
  const [isNewBookingModalOpen, setIsNewBookingModalOpen] = useState(false);
  
  // New Booking Form State
  const [newBooking, setNewBooking] = useState({
    serviceId: SERVICES[0].id,
    userName: '',
    userEmail: '',
    date: '',
    time: '10:00 AM'
  });

  const adminEmails = ['kumarshubh8750@gmail.com'];
  const isAdmin = user?.email ? adminEmails.includes(user.email.toLowerCase()) : false;

  const fetchBookings = async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, 'bookings'));
      const querySnapshot = await getDocs(q);
      const fetchedBookings: Booking[] = [];
      querySnapshot.forEach((doc) => {
        const data = doc.data();
        fetchedBookings.push({ 
          id: doc.id, 
          ...data,
          createdAt: data.createdAt?.toDate?.() || new Date()
        } as Booking);
      });
      console.log(`Successfully fetched ${fetchedBookings.length} bookings`);
      setBookings(fetchedBookings);
    } catch (err: any) {
      console.error('Error fetching all bookings:', err);
      // Detailed error for admins to diagnose permission issues
      if (err.code === 'permission-denied') {
        setError(`Access Denied: Your account (${user?.email}) does not have sufficient registry clearance. Please verify Admin status in security rules.`);
      } else {
        setError(err.message || 'Failed to connect to the ritual registry.');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    console.log('User status changed:', { 
      email: user?.email, 
      isAdmin, 
      uid: user?.uid 
    });
    if (isAdmin) {
      fetchBookings();
    }
  }, [isAdmin, user]);

  const handleUpdateStatus = async (bookingId: string, newStatus: string) => {
    try {
      setError(null);
      await updateDoc(doc(db, 'bookings', bookingId), { 
        status: newStatus,
        updatedAt: serverTimestamp()
      });
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: newStatus as any } : b));
    } catch (err: any) {
      console.error('Error updating status:', err);
      setError(`Update Failed: ${err.message}`);
    }
  };

  const handleDeleteBooking = async (bookingId: string) => {
    if (!window.confirm('Are you sure you want to delete this booking?')) return;
    try {
      await deleteDoc(doc(db, 'bookings', bookingId));
      setBookings(bookings.filter(b => b.id !== bookingId));
    } catch (error) {
      console.error('Error deleting booking:', error);
    }
  };

  const handleCreateBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const service = SERVICES.find(s => s.id === newBooking.serviceId);
    if (!service) return;

    try {
      await addDoc(collection(db, 'bookings'), {
        ...newBooking,
        serviceName: service.name,
        price: service.price,
        status: 'confirmed',
        userId: 'admin-created', // Place holder for admin created
        createdAt: serverTimestamp()
      });
      setIsNewBookingModalOpen(false);
      fetchBookings();
    } catch (error) {
      console.error('Error creating booking:', error);
    }
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = 
      booking.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.serviceName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.userEmail?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFilter = filterStatus === 'all' || booking.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  if (!isAdmin) {
    return (
      <Layout>
        <div className="min-h-screen bg-luxury-black flex items-center justify-center pt-20 px-4">
          <div className="text-center p-8 glass border border-red-500/30">
            <Database className="w-16 h-16 text-red-500 mx-auto mb-6" />
            <h2 className="text-3xl font-serif text-white mb-4">Access Denied</h2>
            <p className="text-gray-400 mb-8">This portal is reserved for high-level ritual administrators only.</p>
            <a href="/" className="text-gold uppercase tracking-widest font-bold border-b border-gold">Return to Sanctuary</a>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-luxury-black pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Database className="text-gold" size={24} />
              <span className="text-gold uppercase tracking-[0.3em] text-xs font-bold font-mono">Administrative Portal</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-serif text-white mb-4">Command Center</h1>
            <div className="h-[2px] w-32 bg-gold"></div>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
              <input
                type="text"
                placeholder="Search rituals or seekers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-white/5 border border-gold/20 text-white pl-12 pr-6 py-3 focus:border-gold outline-none w-full md:w-64"
              />
            </div>
            <button 
              onClick={() => setIsNewBookingModalOpen(true)}
              className="bg-gold hover:bg-white text-luxury-black font-bold px-8 py-3 transition-all flex items-center space-x-2"
            >
              <Plus size={20} />
              <span>Record New Ritual</span>
            </button>
          </div>
        </header>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
                { label: 'Total Rituals', value: bookings.length, icon: Database },
                { label: 'Pending', value: bookings.filter(b => b.status === 'pending').length, icon: Clock3 },
                { label: 'Confirmed', value: bookings.filter(b => b.status === 'confirmed').length, icon: CheckCircle },
                { label: 'Completed', value: bookings.filter(b => b.status === 'completed').length, icon: Calendar },
            ].map((stat, i) => (
                <div key={i} className="bg-white/5 border border-gold/10 p-4 rounded-sm">
                    <div className="flex items-center justify-between mb-2">
                        <stat.icon className="text-gold/50" size={16} />
                        <span className="text-2xl font-serif text-white">{stat.value}</span>
                    </div>
                    <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</p>
                </div>
            ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex border-b border-gold/10 mb-8 overflow-x-auto no-scrollbar">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status as any)}
              className={`px-8 py-4 text-xs uppercase tracking-widest font-bold transition-all border-b-2 whitespace-nowrap ${
                filterStatus === status 
                ? 'text-gold border-gold' 
                : 'text-gray-500 border-transparent hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-12 h-12 border-t-2 border-gold rounded-full animate-spin"></div>
            <p className="text-gold font-medium tracking-widest uppercase text-xs">Accessing global registry...</p>
          </div>
        ) : error ? (
          <div className="text-center py-20 bg-white/5 border border-red-500/20 px-4">
            <Database className="w-12 h-12 text-red-500 mx-auto mb-4 opacity-50" />
            <h3 className="text-xl text-white mb-2">Registry Connection Error</h3>
            <p className="text-red-400 mb-6 text-sm max-w-md mx-auto">{error}</p>
            <Button onClick={fetchBookings} className="bg-red-500 hover:bg-red-600">Retry Fetch</Button>
          </div>
        ) : filteredBookings.length === 0 ? (
          <div className="text-center py-20 bg-white/5 border border-gold/10">
            <h3 className="text-xl text-white mb-2">Registry Empty</h3>
            <p className="text-gray-400">No rituals match your current parameters.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="border-b border-gold/20 text-gray-500 text-[10px] uppercase tracking-widest font-bold">
                  <th className="px-6 py-4">Client</th>
                  <th className="px-6 py-4">Ritual</th>
                  <th className="px-6 py-4">Date & Time</th>
                  <th className="px-6 py-4">Value</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-white divide-y divide-gold/5">
                {filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-6 py-6 font-medium">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold font-serif">
                          {booking.userName?.charAt(0) || <User size={16} />}
                        </div>
                        <div>
                          <p className="text-white text-sm">{booking.userName}</p>
                          <p className="text-gray-500 text-[10px] break-all">{booking.userEmail}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-sm font-serif italic text-gold">{booking.serviceName}</span>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col space-y-1">
                        <span className="text-sm text-gray-300 flex items-center space-x-2">
                          <Calendar size={12} className="text-gold" />
                          <span>{booking.date}</span>
                        </span>
                        <span className="text-xs text-gray-500 flex items-center space-x-2">
                          <Clock size={12} className="text-gold" />
                          <span>{booking.time}</span>
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <span className="text-gold font-serif">{booking.price}</span>
                    </td>
                    <td className="px-6 py-6">
                      <select 
                        value={booking.status || 'pending'}
                        onChange={(e) => handleUpdateStatus(booking.id, e.target.value)}
                        className={`text-[10px] uppercase tracking-widest px-3 py-1 rounded-sm bg-transparent border border-gold/20 outline-none focus:border-gold transition-colors ${
                          booking.status === 'confirmed' ? 'text-green-400' : 
                          booking.status === 'completed' ? 'text-blue-400' : 
                          booking.status === 'cancelled' ? 'text-red-400' :
                          'text-gold'
                        }`}
                      >
                        <option value="pending" className="bg-luxury-black">Pending</option>
                        <option value="confirmed" className="bg-luxury-black">Confirmed</option>
                        <option value="completed" className="bg-luxury-black">Completed</option>
                        <option value="cancelled" className="bg-luxury-black">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-6 text-right">
                      <div className="flex items-center justify-end space-x-4">
                        <button 
                          onClick={() => {
                            if (window.confirm('Are you sure you want to cancel this booking?')) {
                              handleUpdateStatus(booking.id, 'cancelled');
                            }
                          }}
                          className="text-gray-500 hover:text-red-400 transition-colors p-2"
                          title="Cancel Session"
                        >
                          <X size={18} />
                        </button>
                        <button 
                          onClick={() => handleDeleteBooking(booking.id)}
                          className="text-gray-500 hover:text-red-500 transition-colors p-2"
                          title="Delete Session"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* New Ritual Modal */}
      <AnimatePresence>
        {isNewBookingModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-luxury-black/95 backdrop-blur-md"
              onClick={() => setIsNewBookingModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass border border-gold/30 p-8"
            >
              <button 
                onClick={() => setIsNewBookingModalOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gold transition-colors"
              >
                <X size={24} />
              </button>

              <h2 className="text-3xl font-serif text-white mb-2">Manual Entry</h2>
              <p className="text-gray-400 text-sm mb-8 uppercase tracking-[0.2em]">Record an offline or telephone ritual</p>

              <form onSubmit={handleCreateBooking} className="space-y-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Guest Name</label>
                    <input
                      required
                      type="text"
                      value={newBooking.userName}
                      onChange={(e) => setNewBooking({...newBooking, userName: e.target.value})}
                      className="w-full bg-white/5 border border-gold/20 text-white px-4 py-3 outline-none focus:border-gold transition-colors"
                      placeholder="Enter guest name"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Contact Details</label>
                    <input
                      required
                      type="email"
                      value={newBooking.userEmail}
                      onChange={(e) => setNewBooking({...newBooking, userEmail: e.target.value})}
                      className="w-full bg-white/5 border border-gold/20 text-white px-4 py-3 outline-none focus:border-gold transition-colors"
                      placeholder="guest@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Selected Ritual</label>
                    <select
                      value={newBooking.serviceId}
                      onChange={(e) => setNewBooking({...newBooking, serviceId: e.target.value})}
                      className="w-full bg-white/5 border border-gold/20 text-white px-4 py-3 outline-none focus:border-gold transition-colors appearance-none"
                    >
                      {SERVICES.map(service => (
                        <option key={service.id} value={service.id} className="bg-luxury-black">
                          {service.name} ({service.price})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Date</label>
                      <input
                        required
                        type="date"
                        value={newBooking.date}
                        onChange={(e) => setNewBooking({...newBooking, date: e.target.value})}
                        className="w-full bg-white/5 border border-gold/20 text-white px-4 py-3 outline-none focus:border-gold transition-colors [color-scheme:dark]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-gold font-bold mb-2">Time</label>
                      <input
                        required
                        type="text"
                        value={newBooking.time}
                        onChange={(e) => setNewBooking({...newBooking, time: e.target.value})}
                        className="w-full bg-white/5 border border-gold/20 text-white px-4 py-3 outline-none focus:border-gold transition-colors"
                        placeholder="10:00 AM"
                      />
                    </div>
                  </div>
                </div>

                <Button type="submit" className="w-full mt-4">Confirm Entry</Button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  </Layout>
);
}
