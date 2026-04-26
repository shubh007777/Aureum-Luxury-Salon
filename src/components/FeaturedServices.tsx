import { motion } from 'motion/react';
import { SERVICES } from '../constants';
import Button from './Button';
import { Link } from 'react-router-dom';

export default function FeaturedServices() {
  const featured = SERVICES.slice(0, 3);

  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-gold/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:row items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-gold uppercase tracking-widest text-sm mb-4">Curated Experiences</h2>
            <h3 className="text-4xl md:text-5xl font-serif">Signature Treatments</h3>
          </div>
          <Link to="/services">
            <Button variant="ghost" className="group">
              View All Services 
              <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">→</span>
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[500px] overflow-hidden border border-gold/10"
            >
              <img
                src={service.imageUrl}
                alt={service.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/20 to-transparent" />
              
              <div className="absolute bottom-0 left-0 w-full p-8 translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-gold text-xs uppercase tracking-widest mb-2 block">{service.category}</span>
                <h4 className="text-2xl font-serif mb-4">{service.name}</h4>
                <p className="text-gray-400 text-sm mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 leading-relaxed">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-gold font-serif text-xl">{service.price}</span>
                  <Link to="/booking">
                    <Button size="sm" variant="outline" className="opacity-0 group-hover:opacity-100 transition-all duration-500">Reserve</Button>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
