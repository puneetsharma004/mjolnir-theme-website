import { motion } from 'framer-motion';

export default function HeroSection() {
  return (
    <section className="relative h-[150vh] w-full pt-[30vh] px-8 md:px-24 pointer-events-none">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
        className="max-w-xl"
      >
        <h2 className="text-brand-accent tracking-[0.3em] text-sm uppercase mb-6 font-inter font-medium">The Hammer of Legends</h2>
        <h1 className="text-7xl md:text-9xl font-cinzel text-brand-primary mb-8 tracking-wider">MJOLNIR</h1>
        
        <p className="text-brand-secondary text-lg md:text-xl font-cormorant leading-relaxed max-w-md">
          Forged in the heart of a dying star.<br />
          Wielded by gods.<br />
          Desired by heroes.<br />
          Lifted by the worthy.
        </p>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-12 px-8 py-4 bg-transparent border border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-bg transition-colors duration-300 tracking-widest font-cinzel text-sm pointer-events-auto"
        >
          BEGIN THE JOURNEY
        </motion.button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 2 }}
        className="absolute bottom-32 left-8 md:left-24 text-brand-secondary text-xs tracking-[0.3em] font-inter uppercase flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-12 bg-brand-secondary/50 animate-pulse" />
        Scroll to Explore
      </motion.div>
    </section>
  );
}
