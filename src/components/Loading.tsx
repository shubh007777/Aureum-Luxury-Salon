import { motion } from 'motion/react';

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[1000] bg-luxury-black flex items-center justify-center">
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-serif tracking-[0.5em] gold-text-gradient font-bold uppercase mb-4"
        >
          Aureum
        </motion.div>
        <div className="absolute -bottom-4 left-0 w-full h-[1px] bg-gold/20 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full bg-gold"
          />
        </div>
      </div>
    </div>
  );
}
