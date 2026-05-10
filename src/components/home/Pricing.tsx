import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

const PLANS = [
  {
    name: 'Séance Découverte',
    price: '0',
    unit: 'Offre d\'introduction unique',
    features: [
      'Séance intro de 45 minutes',
      'Bilan forme & objectifs',
      'Consultation définition d\'objectifs',
      'Aperçu programme personnalisé'
    ],
    cta: 'Réserver ma séance',
    featured: false
  },
  {
    name: 'Séance Unique',
    price: '60',
    unit: 'Par séance · 60 minutes',
    features: [
      '60 min de coaching privé',
      'Programme personnalisé du jour',
      'Coaching technique & retours',
      'Notes de progression incluses'
    ],
    cta: 'Réserver',
    featured: false
  },
  {
    name: 'Pack 10 Séances',
    price: '550',
    unit: '55€/séance · Économisez 8%',
    features: [
      '10 × 60 min de coaching privé',
      'Programme personnalisé complet',
      'Conseils nutritionnels',
      'Suivi hebdomadaire des progrès',
      'Support WhatsApp inclus'
    ],
    cta: 'Obtenir le pack',
    featured: true
  },
  {
    name: 'Cours Collectif',
    price: '20',
    unit: 'Par cours · Max 8 personnes',
    features: [
      'Séance collective de 55 min',
      'Encadré & motivé par le coach',
      '3 cours/semaine disponibles',
      'Tous niveaux bienvenus'
    ],
    cta: 'Rejoindre un cours',
    featured: false
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24 md:py-40 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-[1px] bg-brand-gold" />
            <span className="font-condensed text-xs font-bold tracking-[0.4em] text-brand-gold uppercase">
              Tarifs transparents
            </span>
            <div className="w-10 h-[1px] bg-brand-gold" />
          </div>
          <h2 className="text-5xl md:text-7xl font-display leading-[0.95]">
            Des <span className="text-brand-gold">Tarifs</span> Simples
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border-gold-faint overflow-hidden">
          {PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={cn(
                "p-10 flex flex-col bg-brand-dark transition-colors relative",
                plan.featured ? "bg-brand-dark2 border-t-4 border-brand-gold" : ""
              )}
            >
              {plan.featured && (
                <div className="absolute top-0 right-8 bg-brand-gold text-brand-black font-condensed text-[10px] font-black tracking-widest px-4 py-1.5 -translate-y-full italic">
                  PLUS POPULAIRE
                </div>
              )}
              
              <div className="font-condensed text-[10px] font-black tracking-[0.3em] text-brand-white/30 uppercase mb-6">
                {plan.name}
              </div>

              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-7xl font-black italic">{plan.price}</span>
                <span className="text-brand-gold text-4xl font-black italic">€</span>
              </div>
              <div className="font-condensed text-[10px] font-bold tracking-[0.2em] text-brand-gold uppercase mb-8">
                {plan.unit}
              </div>

              <div className="w-full h-px bg-white/5 mb-8" />

              <div className="flex-1 space-y-4 mb-12">
                {plan.features.map((feature) => (
                  <div key={feature} className="flex gap-3">
                    <Check size={14} className="text-brand-gold flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-brand-white/40 tracking-tight leading-relaxed font-medium">{feature}</span>
                  </div>
                ))}
              </div>

              <button className={cn(
                "w-full py-4 font-condensed font-black text-sm tracking-widest uppercase italic transition-all",
                plan.featured 
                  ? "bg-brand-gold text-brand-black hover:bg-brand-white" 
                  : "border border-white/10 text-brand-white hover:border-brand-gold hover:text-brand-gold"
              )}>
                {plan.cta}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
