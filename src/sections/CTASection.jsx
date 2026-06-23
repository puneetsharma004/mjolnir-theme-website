import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CTASection() {
  const [worthiness, setWorthiness] = useState(null); // null, 'checking', 'worthy', 'unworthy'

  const handleLift = () => {
    setWorthiness('checking');
    
    // Simulate check
    setTimeout(() => {
      const isWorthy = Math.random() < 0.01; // 1% chance
      setWorthiness(isWorthy ? 'worthy' : 'unworthy');
    }, 1500);
  };

  return (
    <>
      {/* WORTHINESS TEST */}
      <section id="worthy" className="relative min-h-[100vh] w-full flex flex-col items-center justify-center px-8 z-10 bg-gradient-to-t from-brand-bg via-transparent to-transparent">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-xl"
        >
          <h2 className="text-4xl md:text-5xl font-cinzel text-brand-primary mb-12">Are You Worthy?</h2>
          
          <div className="relative h-24 flex justify-center items-center">
            <AnimatePresence mode="wait">
              {worthiness === null && (
                <motion.button
                  key="lift"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleLift}
                  className="px-12 py-5 bg-brand-primary text-brand-bg hover:bg-brand-accent transition-colors duration-300 font-cinzel tracking-widest text-lg shadow-[0_0_30px_rgba(245,242,235,0.1)] hover:shadow-[0_0_40px_rgba(184,154,93,0.3)]"
                >
                  LIFT THE HAMMER
                </motion.button>
              )}
              
              {worthiness === 'checking' && (
                <motion.div
                  key="checking"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-brand-secondary font-inter tracking-[0.2em] animate-pulse"
                >
                  JUDGING WORTH...
                </motion.div>
              )}
              
              {worthiness === 'unworthy' && (
                <motion.div
                  key="unworthy"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-brand-secondary font-cinzel text-2xl tracking-widest"
                >
                  NOT WORTHY.
                </motion.div>
              )}

              {worthiness === 'worthy' && (
                <motion.div
                  key="worthy"
                  initial={{ opacity: 0, scale: 0.9, filter: "brightness(2)" }}
                  animate={{ opacity: 1, scale: 1, filter: "brightness(1)" }}
                  className="text-brand-accent font-cinzel text-2xl tracking-widest text-shadow-glow"
                >
                  YOU POSSESS THE POWER OF THOR.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </section>

      {/* FINAL CTA */}
      <section className="relative min-h-[80vh] w-full flex flex-col items-center justify-center px-8 z-10 bg-brand-bg text-center pb-24 border-b border-brand-border/50">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <h2 className="text-5xl md:text-7xl font-cinzel text-brand-primary mb-6">Claim Your Legend</h2>
          <p className="text-brand-secondary text-xl font-cormorant mb-12">
            Legends are not born.<br />
            They are forged.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button className="w-full sm:w-auto px-10 py-4 bg-brand-accent text-brand-bg hover:bg-white transition-colors duration-300 font-cinzel tracking-widest">
              BECOME THOR
            </button>
            <button className="w-full sm:w-auto px-10 py-4 bg-transparent border border-brand-border text-brand-primary hover:border-brand-primary transition-colors duration-300 font-cinzel tracking-widest">
              EXPLORE THE REALM
            </button>
          </div>
        </motion.div>
      </section>
    </>
  );
}
