import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 md:py-40 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="aspect-[3/4] relative z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=700&q=80"
                alt="Antoine Chaput"
                className="w-full h-full object-cover filter brightness-75 contrast-125 grayscale-[20%]"
              />
              <div className="absolute inset-0 border-[20px] border-brand-gold/10 -m-5 -z-10" />
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-10 -right-10 w-64 aspect-square hidden lg:block"
            >
              <img
                src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400&q=80"
                alt="Training view"
                className="w-full h-full object-cover border-8 border-brand-black"
              />
            </motion.div>

            <div className="absolute top-10 -left-6 bg-brand-gold p-6 hidden md:block">
              <div className="font-display text-4xl text-brand-black leading-none">10</div>
              <div className="font-condensed text-[10px] text-brand-black/60 font-bold uppercase tracking-wider">
                Années<br />d'expérience
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-brand-gold" />
              <span className="font-condensed text-xs font-bold tracking-[0.4em] text-brand-gold uppercase">
                À propos du coach
              </span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-display leading-[0.95] mb-8">
              Entraînez-vous<br />avec les <span className="text-brand-gold">Meilleurs</span>
            </h2>

            <div className="space-y-6 text-brand-white/60 font-light leading-relaxed">
              <p>
                Passionné de sport depuis mon plus jeune âge, j'ai décidé d'allier ma profession à ma passion. 
                Diplômé de STAPS, de préparation physique et d'État, j'ai débuté mon activité de coach 
                sportif en 2016.
              </p>
              <p>
                De nombreux athlètes préparés, de nombreuses personnes coachées, mon parcours a été riche 
                depuis mes débuts. Coach sportif dans plusieurs salles de sport d'élite, j'ai fondé 
                AC Coaching pour offrir un accompagnement sans compromis.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-10">
              {['Diplômé STAPS', 'Préparateur physique', 'Nutrition personnalisée', 'Suivi élite'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-brand-gold rounded-full" />
                  <span className="font-condensed text-sm uppercase tracking-widest text-brand-white/80">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 text-brand-gold italic text-3xl font-light opacity-50">
              Antoine Chaput
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
