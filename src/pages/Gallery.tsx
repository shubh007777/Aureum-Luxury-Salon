import Layout from '../components/Layout';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { X, Search } from 'lucide-react';

const IMAGES = [
  { id: 1, url: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800', title: 'Luxury Interior' },
  { id: 2, url: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800', title: 'Styling Session' },
  { id: 3, url: 'https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&q=80&w=800', title: 'Aromatherapy Room' },
  { id: 4, url: 'https://images.unsplash.com/photo-1582095133179-bfd08e2fc6b3?auto=format&fit=crop&q=80&w=800', title: 'Precision Cut' },
  { id: 5, url: 'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&q=80&w=800', title: 'Lounge Area' },
  { id: 6, url: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&q=80&w=800', title: 'Grooming Products' },
  { id: 7, url: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800', title: 'Facial Treatment' },
  { id: 8, url: 'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800', title: 'Coloring Suite' },
  { id: 9, url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800', title: 'Spa Entrance' },
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  const selectedImage = IMAGES.find(img => img.id === selected);

  return (
    <Layout>
      <section className="pt-40 pb-20 bg-luxury-black text-center">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl font-serif mb-8 italic">Visual <span className="gold-text-gradient not-italic">Verses</span></h1>
            <p className="text-gray-400 text-lg font-light max-w-2xl mx-auto">
              A glimpse into the sanctuary of style and the artistry of our masters.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {IMAGES.map((img) => (
              <motion.div
                key={img.id}
                whileHover={{ y: -5 }}
                className="relative group cursor-pointer overflow-hidden border border-gold/10 p-1 bg-luxury-charcoal"
                onClick={() => setSelected(img.id)}
              >
                <img 
                  src={img.url} 
                  alt={img.title} 
                  className="w-full h-auto grayscale group-hover:grayscale-0 transition-all duration-700" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-luxury-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                  <div className="text-center">
                    <Search className="text-gold mx-auto mb-2" size={24} />
                    <span className="text-white text-xs uppercase tracking-[0.3em] font-light">{img.title}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-luxury-black/95 flex items-center justify-center p-6 backdrop-blur-xl"
            onClick={() => setSelected(null)}
          >
            <button 
              className="absolute top-10 right-10 text-gold hover:text-white transition-colors"
              onClick={() => setSelected(null)}
            >
              <X size={40} strokeWidth={1} />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={selectedImage?.url} 
                alt={selectedImage?.title} 
                className="w-full h-auto max-h-[80vh] object-contain border border-gold/20 shadow-2xl shadow-gold/10" 
                referrerPolicy="no-referrer"
              />
              <div className="mt-8 text-center">
                <h4 className="text-3xl font-serif italic gold-text-gradient">{selectedImage?.title}</h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
