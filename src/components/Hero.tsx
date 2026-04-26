import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/7750120/pexels-photo-7750120.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-luxury-black/40 to-luxury-black" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-8xl font-serif mb-8 leading-tight">
            The Art of <br />
            <span className="gold-text-gradient italic">Pure Refinement</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light tracking-wide leading-relaxed">
            Experience an unparalleled sanctuary where luxury meets artistry. 
            Tailored grooming for those who demand excellence.
          </p>
          <div className="flex flex-col sm:row items-center justify-center gap-6">
            <Link to="/booking">
              <Button size="lg" className="min-w-[240px]">Book Your Atelier</Button>
            </Link>
            <Link to="/services">
              <Button variant="outline" size="lg" className="min-w-[240px]">Explore Services</Button>
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-4">
        <span className="text-[10px] uppercase tracking-[0.3em] text-gold/40">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-16 bg-gradient-to-b from-gold via-gold/50 to-transparent"
        />
      </div>
    </section>
  );
}
