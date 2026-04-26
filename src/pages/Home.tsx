import Hero from '../components/Hero';
import FeaturedServices from '../components/FeaturedServices';
import Testimonials from '../components/Testimonials';
import Layout from '../components/Layout';
import { motion } from 'motion/react';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <FeaturedServices />
      
      {/* About Section Preview */}
      <section className="py-24 bg-luxury-black border-y border-gold/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] overflow-hidden border border-gold/20 p-2">
              <img 
                src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=1000" 
                alt="Expert Handling" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </div>
            {/* Decorative frames */}
            <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-gold/30 -z-10" />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-gold/30 -z-10" />
          </div>

          <div className="space-y-8">
            <h2 className="text-gold uppercase tracking-[0.3em] text-sm">The Aureum Philosophy</h2>
            <h3 className="text-4xl md:text-6xl font-serif leading-tight">Mastery in Every <span className="italic text-gold">Movement</span></h3>
            <p className="text-gray-400 text-lg font-light leading-relaxed">
              We believe grooming is not just a service, but a ritual of transformation. Our team of world-class artisans has been dedicated to the pursuit of perfection, blending traditional craftsmanship with avant-garde innovation.
            </p>
            <div className="grid grid-cols-2 gap-8 text-center border-y border-gold/10 py-8">
              <div>
                <span className="text-3xl font-serif text-gold block mb-2">12+</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Years of Excellence</span>
              </div>
              <div>
                <span className="text-3xl font-serif text-gold block mb-2">15k+</span>
                <span className="text-xs uppercase tracking-widest text-gray-500 font-semibold">Refined Clients</span>
              </div>
            </div>
            <Link to="/about" className="inline-block">
              <Button variant="outline">Learn Our Story</Button>
            </Link>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* Final CTA */}
      <section className="py-24 bg-luxury-black relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=2000')] bg-fixed bg-center opacity-10" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Ready for Your Next <span className="gold-text-gradient italic">Evolution</span>?</h2>
          <p className="text-gray-400 mb-12 max-w-xl mx-auto tracking-wide">
            Appointments at our atelier are highly sought-after. Secure your place in our schedule to experience legendary service.
          </p>
          <Link to="/booking">
            <Button size="lg" className="px-12">Book Your Session</Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}
