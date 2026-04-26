import Layout from '../components/Layout';
import { motion } from 'motion/react';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter, Clock } from 'lucide-react';
import Button from '../components/Button';

export default function Contact() {
  return (
    <Layout>
      <section className="pt-40 pb-20 bg-luxury-black text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 rounded-full blur-[100px] -z-10" />
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">The <span className="gold-text-gradient not-italic">Atelier</span></h1>
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Our doors are open to those who value the exceptional. Connect with us to reserve your experience.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Info Cards */}
            <div className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass p-8 border-l-4 border-gold group hover:bg-gold/5 transition-colors">
                  <Phone className="text-gold mb-6 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Concierge Line</h4>
                  <p className="text-lg font-serif">+91 011 4165 7777</p>
                </div>
                <div className="glass p-8 border-l-4 border-gold group hover:bg-gold/5 transition-colors">
                  <Mail className="text-gold mb-6 group-hover:scale-110 transition-transform" />
                  <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Direct Inquiry</h4>
                  <p className="text-lg font-serif">atelier@aureumsalon.com</p>
                </div>
              </div>

              <div className="glass p-8 space-y-6">
                <div className="flex items-start space-x-6">
                  <MapPin size={24} className="text-gold shrink-0 mt-1" />
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Location</h4>
                    <p className="text-xl font-serif leading-relaxed">
                      Shop 42, Malcha Marg Shopping Centre<br />
                      Chanakyapuri, New Delhi 110021
                    </p>
                  </div>
                </div>
              </div>

              <div className="glass p-8">
                <div className="flex items-start space-x-6">
                  <div className="w-6 h-6 shrink-0 mt-1 overflow-hidden rounded-full border border-gold/40">
                    <img 
                      src="https://9b07a84f56.clvaw-cdnwnd.com/a126780fe9a7519572215e2b3319160c/200000277-3e2d13e2d2/08%3D%20%20%206024%20hell-4.jpg?ph=9b07a84f56" 
                      alt="Hours Icon" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase tracking-widest text-gray-500 font-bold mb-2">Artistry Hours</h4>
                    <ul className="text-gray-400 space-y-2 font-light">
                      <li className="flex justify-between w-64"><span>Mon — Fri</span> <span className="text-white">10:00 AM – 8:00 PM</span></li>
                      <li className="flex justify-between w-64"><span>Saturday</span> <span className="text-white">9:00 AM – 6:00 PM</span></li>
                      <li className="flex justify-between w-64"><span>Sunday</span> <span className="text-gold italic font-medium">By Special Request</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Embed */}
            <div className="relative h-[600px] lg:h-full min-h-[400px] border border-gold/20 p-1 overflow-hidden group bg-luxury-charcoal">
              <iframe
                title="Google Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.2045548058!2d77.18244243952636!3d28.6139391!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd173c38ca89%3A0x6b77a760b146440f!2sMalcha%20Marg%20Market!5e0!3m2!1sen!2sin!4v1714107164821!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(0.6) contrast(1.2)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute top-4 left-4 right-4 flex justify-between items-start">
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Shop+42+Malcha+Marg+Shopping+Centre+Chanakyapuri+New+Delhi+110021" 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-3 glass border border-gold/40 hover:border-gold transition-colors text-white flex items-center space-x-2"
                >
                  <MapPin size={16} className="text-gold" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Open Maps</span>
                </a>
                
                <div className="p-4 glass border border-gold/20 text-right">
                  <h4 className="text-gold font-serif italic text-lg">Central Atelier</h4>
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest">Main Diplomatic Enclave</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </Layout>
  );
}
