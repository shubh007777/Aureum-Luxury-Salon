import Layout from '../components/Layout';
import { TEAM } from '../constants';
import { motion } from 'motion/react';

export default function About() {
  return (
    <Layout>
      {/* Intro Header */}
      <section className="pt-40 pb-20 bg-luxury-black text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif mb-8">The Auric <span className="italic gold-text-gradient">Heritage</span></h1>
            <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
              Aureum was born from a desire to combine the precision of high-jewelry craftsmanship with the intimate art of grooming.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Sections */}
      <section className="py-24 bg-luxury-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center mb-32">
            <div className="order-2 md:order-1 space-y-6">
              <h2 className="text-gold uppercase tracking-widest text-sm font-semibold">Our Mission</h2>
              <h3 className="text-3xl font-serif">Excellence Without Compromise</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                At Aureum, we don't just follow trends—we define them. Our mission is to provide an environment where every detail, from the aroma of our signature oils to the angle of 
                a blade, is engineered for your refinement. We believe that true luxury lies in the unseen details.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <img 
                src="https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=1000" 
                alt="Craftsmanship" 
                className="w-full grayscale hover:grayscale-0 transition-all duration-700 border border-gold/10 p-2"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1605497788044-5a32c7078486?auto=format&fit=crop&q=80&w=1000" 
                alt="Innovation" 
                className="w-full grayscale hover:grayscale-0 transition-all duration-700 border border-gold/10 p-2"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-gold uppercase tracking-widest text-sm font-semibold">Our Vision</h2>
              <h3 className="text-3xl font-serif">The Blueprint of Modern Luxury</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                We envision a world where luxury grooming is accessible as an essential ritual for the modern individual. By continuously evolving our techniques and Curating the highest quality products globaly, we set the standard for what a multi-disciplinary salon can be.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-gold uppercase tracking-widest text-sm mb-4">The Artisans</h2>
            <h3 className="text-4xl font-serif italic">Meet the Masters</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {TEAM.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="aspect-[3/4] overflow-hidden mb-6 border border-gold/20 p-1 bg-luxury-charcoal">
                  <img 
                    src={member.imageUrl} 
                    alt={member.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale" 
                  />
                </div>
                <h4 className="text-2xl font-serif text-white group-hover:text-gold transition-colors">{member.name}</h4>
                <p className="text-gold uppercase tracking-[0.2em] text-[10px] font-bold mb-4">{member.role}</p>
                <p className="text-gray-500 text-sm leading-relaxed font-light">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
