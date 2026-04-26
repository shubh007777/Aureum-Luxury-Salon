import Layout from '../components/Layout';
import { SERVICES, Service } from '../constants';
import { motion } from 'motion/react';
import Button from '../components/Button';
import { useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import AuthModal from '../components/AuthModal';
import BookingModal from '../components/BookingModal';

export default function Services() {
  const { user } = useAuth();
  const [activeCategory, setActiveCategory] = useState<'Hair' | 'Skin' | 'Spa' | 'Grooming' | 'Beauty' | 'Nails' | 'Yoga' | 'Studio' | 'All'>('All');
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMessage, setAuthModalMessage] = useState('');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  const filteredServices = SERVICES.filter(s => activeCategory === 'All' || s.category === activeCategory);

  const categories: ('All' | 'Hair' | 'Skin' | 'Spa' | 'Grooming' | 'Beauty' | 'Nails' | 'Yoga' | 'Studio')[] = ['All', 'Hair', 'Skin', 'Spa', 'Grooming', 'Beauty', 'Nails', 'Yoga', 'Studio'];

  const handleReserve = (service: Service) => {
    setSelectedService(service);
    if (!user) {
      setAuthModalMessage('First sign up then booking luxury experience will be possible');
      setIsAuthModalOpen(true);
    } else {
      setIsBookingModalOpen(true);
    }
  };

  return (
    <Layout>
      <section className="pt-40 pb-20 bg-luxury-black text-center relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-[120px] -z-10" />
        
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Curated <span className="gold-text-gradient not-italic">Rites</span></h1>
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Explore our comprehensive range of high-performance grooming and spa treatments.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-y border-gold/10 bg-luxury-charcoal/50 sticky top-[72px] z-30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-4 md:gap-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`text-sm uppercase tracking-[0.3em] transition-all relative ${
                activeCategory === cat ? 'text-gold font-bold' : 'text-gray-500 hover:text-white'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div layoutId="underline" className="absolute -bottom-2 left-0 w-full h-0.5 bg-gold" />
              )}
            </button>
          ))}
        </div>
      </section>

      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group border border-gold/10 bg-luxury-charcoal hover:border-gold/30 transition-all p-6 flex flex-col h-full"
              >
                <div className="relative aspect-[16/9] overflow-hidden mb-8 border border-white/5">
                  <img 
                    src={service.imageUrl} 
                    alt={service.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-luxury-black/80 backdrop-blur-sm border border-gold/20 px-3 py-1">
                    <span className="text-gold font-serif text-lg">{service.price}</span>
                  </div>
                </div>
                <div className="flex-grow space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gold uppercase tracking-widest text-[10px] font-bold">{service.category}</span>
                    <span className="text-gray-500 text-[10px] uppercase tracking-widest">{service.duration}</span>
                  </div>
                  <h4 className="text-2xl font-serif group-hover:text-gold transition-colors">{service.name}</h4>
                  <p className="text-gray-500 text-sm font-light leading-relaxed">{service.description}</p>
                </div>
                <div className="mt-8">
                  <Button 
                    variant="outline" 
                    className="w-full py-4 text-xs tracking-[0.2em]"
                    onClick={() => handleReserve(service)}
                  >
                    Reserve This Service
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => {
          setIsAuthModalOpen(false);
          setAuthModalMessage('');
        }} 
        message={authModalMessage}
        onSuccess={() => setIsBookingModalOpen(true)}
      />

      <BookingModal 
        isOpen={isBookingModalOpen} 
        onClose={() => setIsBookingModalOpen(false)} 
        service={selectedService}
      />

      {/* Special Offer / Membership */}
      <section className="py-24 bg-gradient-to-b from-luxury-black to-gold/5 border-t border-gold/10">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-gold font-serif text-3xl md:text-5xl mb-8 italic">The Guild Membership</h3>
          <p className="text-gray-400 mb-12 font-light text-lg">
            Elevate your lifestyle with priority bookings, exclusive masterclasses, and complimentary refreshments. Inquire within for a private invitation.
          </p>
          <Button className="px-12" onClick={() => !user ? setIsAuthModalOpen(true) : null}>Inquire Privately</Button>
        </div>
      </section>
    </Layout>
  );
}
