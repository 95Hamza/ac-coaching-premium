import { motion } from 'motion/react';
import { Home, Building2, Users } from 'lucide-react';

const SERVICES = [
  {
    num: '01',
    icon: <Home size={40} className="text-brand-gold" />,
    name: 'Coaching à Domicile',
    desc: 'Je viens chez vous, où que vous soyez. Entraînements adaptés à votre espace, planning flexible, et le même niveau d’excellence.',
    href: '#contact'
  },
  {
    num: '02',
    icon: <Building2 size={40} className="text-brand-gold" />,
    name: 'Coaching en Entreprise',
    desc: 'Boostez la performance et le bien-être de vos équipes. Sessions en entreprise, pause sport, team building sportif.',
    href: '#contact'
  },
  {
    num: '03',
    icon: <Users size={40} className="text-brand-gold" />,
    name: 'Cours Collectifs',
    desc: 'Petits groupes limités à 8 personnes. Énergie collective, coaching personnalisé dans un cadre de groupe.',
    href: '#pricing'
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 md:py-40 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-brand-gold" />
              <span className="font-condensed text-xs font-bold tracking-[0.4em] text-brand-gold uppercase">
                Ce que nous proposons
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-display leading-[0.95]">
              Nos <span className="text-brand-gold">Services</span>
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-3 divide-x divide-white/5 border border-white/5">
          {SERVICES.map((service, i) => (
            <motion.a
              key={service.name}
              href={service.href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="group p-10 md:p-16 bg-brand-dark hover:bg-brand-dark2 transition-all relative overflow-hidden block"
            >
              <div className="absolute top-8 right-8 font-display text-8xl text-white/[0.03] group-hover:text-brand-gold/[0.05] transition-colors">
                {service.num}
              </div>
              
              <div className="relative z-10">
                <div className="mb-10 transform group-hover:scale-110 transition-transform origin-left">
                  {service.icon}
                </div>
                <h3 className="text-3xl font-display mb-4 group-hover:text-brand-gold transition-colors">
                  {service.name}
                </h3>
                <p className="text-brand-white/40 font-light leading-relaxed mb-10 text-sm">
                  {service.desc}
                </p>
                <div className="inline-flex items-center gap-3 text-brand-gold font-condensed text-xs font-bold tracking-widest uppercase transition-all group-hover:gap-6">
                  Découvrir <span>→</span>
                </div>
              </div>

              <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-brand-gold group-hover:w-full transition-all duration-500" />
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
