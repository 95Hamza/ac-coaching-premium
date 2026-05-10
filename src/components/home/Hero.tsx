import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export default function Hero({ onOpenBooking }: { onOpenBooking: () => void }) {
  return (
    <section id="home" className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/60 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920&q=80"
          alt="Studio Training"
          className="w-full h-full object-cover filter brightness-[0.4] saturate-[0.8]"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-2 mb-6"
          >
            <div className="w-12 h-[2px] bg-brand-gold" />
            <span className="font-condensed text-xs font-bold tracking-[0.4em] text-brand-gold uppercase">
              Elite Coaching Experience
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-8xl md:text-[9rem] font-black italic uppercase leading-[0.9] mb-8"
          >
            Forge ton<br />
            <span className="text-brand-gold">Destin.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-white/40 text-lg md:text-xl font-medium leading-relaxed max-w-md mb-10"
          >
            Un studio premium dédié à la performance. Accompagnement personnalisé, petit groupes de 8 personnes maximum et infrastructure de pointe.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={onOpenBooking}
              className="px-10 py-4 bg-brand-gold text-brand-black font-condensed font-black tracking-widest uppercase hover:scale-105 transition-transform"
            >
              Séance d'essai gratuite
            </button>
            <a
              href="#services"
              className="px-10 py-4 border border-white/20 text-brand-white font-condensed font-black tracking-widest uppercase hover:bg-brand-white hover:text-brand-black transition-all"
            >
              Nos Programmes
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Stats */}
      <div className="absolute bottom-0 right-0 bg-brand-gold p-10 hidden md:grid grid-cols-2 gap-8 text-brand-black z-20">
        <div className="flex flex-col">
          <span className="text-4xl font-black italic tracking-tighter">500+</span>
          <span className="text-[10px] uppercase font-bold tracking-tighter opacity-70">Membres Actifs</span>
        </div>
        <div className="flex flex-col">
          <span className="text-4xl font-black italic tracking-tighter">08</span>
          <span className="text-[10px] uppercase font-bold tracking-tighter opacity-70">Max / Séance</span>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-white/20"
      >
        <span className="font-condensed text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-gold to-transparent" />
      </motion.div>
    </section>
  );
}
