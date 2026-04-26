import { Link } from 'react-router-dom';
import { Scissors, Instagram, Facebook, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-luxury-charcoal border-t border-gold/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 border border-gold flex items-center justify-center rounded-sm">
              <Scissors className="w-4 h-4 text-gold" />
            </div>
            <span className="text-xl font-serif tracking-tighter uppercase gold-text-gradient font-bold">
              Aureum
            </span>
          </Link>
          <p className="text-gray-400 text-sm leading-relaxed">
            Redefining luxury grooming and wellness. Our mission is to provide an unparalleled sanctuary for self-care and refinement.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="p-2 border border-gold/20 hover:border-gold text-gray-400 hover:text-gold transition-all">
              <Instagram size={18} />
            </a>
            <a href="#" className="p-2 border border-gold/20 hover:border-gold text-gray-400 hover:text-gold transition-all">
              <Facebook size={18} />
            </a>
            <a href="#" className="p-2 border border-gold/20 hover:border-gold text-gray-400 hover:text-gold transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gold font-serif uppercase tracking-widest text-sm mb-6">Explore</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><Link to="/services" className="hover:text-white transition-colors">Our Services</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">The Salon Story</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition-colors">Portfolio Gallery</Link></li>
            <li><Link to="/booking" className="hover:text-white transition-colors">Book Appointment</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-gold font-serif uppercase tracking-widest text-sm mb-6">Services</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li><a href="#" className="hover:text-white transition-colors">Designer Haircuts</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Clinical Skincare</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Aromatherapy Spa</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Executive Grooming</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-gold font-serif uppercase tracking-widest text-sm mb-6">Atelier</h4>
          <ul className="space-y-4 text-sm text-gray-400">
            <li className="flex items-start space-x-3">
              <MapPin size={18} className="text-gold shrink-0" />
              <span>Shop 42, Malcha Marg Shopping Centre, Chanakyapuri, New Delhi 110021</span>
            </li>
            <li className="flex items-center space-x-3">
              <Phone size={18} className="text-gold shrink-0" />
              <span>+91 011 4165 7777</span>
            </li>
            <li className="flex items-center space-x-3">
              <Mail size={18} className="text-gold shrink-0" />
              <span>atelier@aureiumsalon.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:row justify-between items-center space-y-4 md:space-y-0">
        <p className="text-gray-500 text-xs uppercase tracking-widest">
          © 2026 Aureum Luxury Salon. All rights reserved.
        </p>
        <div className="flex space-x-8 text-xs uppercase tracking-widest text-gray-500">
          <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
