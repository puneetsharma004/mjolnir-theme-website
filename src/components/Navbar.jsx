import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="fixed top-0 left-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference"
    >
      <div className="font-cinzel text-xl tracking-[0.2em] font-medium text-brand-primary">
        NIDAVELLIR
      </div>
      <div className="flex gap-8 text-sm tracking-widest text-brand-secondary font-inter">
        <a href="#legend" className="hover:text-brand-primary transition-colors">LEGEND</a>
        <a href="#craft" className="hover:text-brand-primary transition-colors">CRAFT</a>
        <a href="#worthy" className="hover:text-brand-primary transition-colors">WORTHY</a>
      </div>
    </motion.nav>
  );
}
