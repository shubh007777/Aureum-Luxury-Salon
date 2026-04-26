import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

export default function Testimonials() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-luxury-charcoal relative">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Quote className="w-12 h-12 text-gold/20 mx-auto mb-8" />
        <h2 className="text-gold uppercase tracking-[0.3em] text-xs mb-4">Client Chronicles</h2>
        <h3 className="text-4xl font-serif mb-16 italic">Whispers of Satisfaction</h3>

        <div className="relative h-[200px]">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ 
                opacity: active === index ? 1 : 0,
                x: active === index ? 0 : -20,
                scale: active === index ? 1 : 0.95
              }}
              transition={{ duration: 0.5 }}
              className={active === index ? 'absolute inset-0' : 'hidden'}
            >
              <div className="flex justify-center space-x-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed mb-8">
                "{testimonial.text}"
              </p>
              <span className="text-gold uppercase tracking-widest text-sm font-semibold">
                — {testimonial.name}
              </span>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center space-x-3 mt-12">
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                active === i ? 'bg-gold w-8' : 'bg-gold/20'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
