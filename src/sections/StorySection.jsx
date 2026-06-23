import { motion } from 'framer-motion';

export default function StorySection() {
  return (
    <section id="legend" className="relative min-h-[150vh] w-full flex items-center justify-end px-8 md:px-24">
      <div className="max-w-xl text-right">
        <motion.h2 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-cinzel text-brand-primary mb-12 tracking-wider"
        >
          The Legend
        </motion.h2>
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1, delay: 0.3 }}
          className="space-y-8 text-brand-secondary text-lg md:text-xl font-cormorant leading-relaxed"
        >
          <p>
            Long before heroes walked Midgard, the dwarven smiths of Nidavellir forged a weapon unlike any other.
          </p>
          <p>
            Born from cosmic metal and bound by ancient enchantments, Mjolnir became a symbol of power, protection and worthiness.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
