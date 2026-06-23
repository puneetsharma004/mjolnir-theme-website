import { motion } from 'framer-motion';

const craftFeatures = [
  { title: "Triquetra Symbol", desc: "Forged ancient symbol of interconnectedness." },
  { title: "Norse Knotwork", desc: "Elaborate Urnes style carvings binding the power." },
  { title: "Runic Inscriptions", desc: "Spells woven directly into the Uru metal." },
  { title: "Leather Bound Grip", desc: "Hand-wrapped for a god's perfect grip." }
];

const powerFeatures = [
  { title: "Storm Control", desc: "Command thunder, lightning, and hurricane winds." },
  { title: "Flight", desc: "Hurl it and hold on to cross realms." },
  { title: "Summoning", desc: "Always returns to the hand of the worthy." },
  { title: "Indestructibility", desc: "Withstands the heat of suns and force of titans." }
];

const FeatureCard = ({ title, desc }) => (
  <motion.div 
    whileHover={{ y: -5, backgroundColor: "rgba(23,23,23,0.8)" }}
    className="p-8 border border-brand-border bg-brand-surface/30 backdrop-blur-md rounded-2xl transition-all duration-300"
  >
    <h3 className="text-brand-primary font-cinzel text-xl mb-3">{title}</h3>
    <p className="text-brand-secondary font-inter text-sm leading-relaxed">{desc}</p>
  </motion.div>
);

export default function FeaturesSection() {
  return (
    <>
      {/* THE CRAFT */}
      <section id="craft" className="relative min-h-[150vh] w-full pt-32 px-8 md:px-24">
        <div className="max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            className="text-4xl md:text-6xl font-cinzel text-brand-primary mb-16"
          >
            The Craft
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {craftFeatures.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: idx * 0.1 }}
              >
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* THE ENCHANTMENT */}
      <section className="relative min-h-[100vh] w-full flex items-center justify-center px-8 text-center bg-brand-bg/80 backdrop-blur-sm z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.5 }}
          className="max-w-4xl"
        >
          <h2 className="text-brand-accent tracking-[0.3em] text-sm uppercase mb-12 font-inter">The Enchantment</h2>
          <p className="text-3xl md:text-5xl font-cormorant italic text-brand-primary leading-snug">
            "Whosoever holds this hammer, if they be worthy, shall possess the power of Thor."
          </p>
        </motion.div>
      </section>

      {/* POWERS */}
      <section className="relative min-h-[150vh] w-full pt-32 px-8 md:px-24 flex justify-end">
        <div className="max-w-2xl w-full">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            className="text-4xl md:text-6xl font-cinzel text-brand-primary mb-16 text-right"
          >
            Capabilities
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {powerFeatures.map((feature, idx) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10%" }}
                transition={{ delay: idx * 0.1 }}
              >
                <FeatureCard {...feature} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
