import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube, Send } from 'lucide-react';
import { TrialService } from '../../services/TrialService';
import toast from 'react-hot-toast';

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    objective: 'Sélectionnez un service',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await TrialService.requestTrial(formData);
      toast.success("Message envoyé ! Nous vous recontacterons bientôt.");
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        objective: 'Sélectionnez un service',
        message: ''
      });
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { icon: <MapPin size={20} />, label: 'Localisation', val: 'Chalon-sur-Saône, Bourgogne' },
    { icon: <Phone size={20} />, label: 'Téléphone', val: '+33 6 12 34 56 78' },
    { icon: <Mail size={20} />, label: 'Email', val: 'contact@accoaching.fr' }
  ];

  return (
    <section id="contact" className="py-24 md:py-40 bg-brand-dark">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-[1px] bg-brand-gold" />
              <span className="font-condensed text-xs font-bold tracking-[0.4em] text-brand-gold uppercase">
                Nous contacter
              </span>
            </div>
            <h2 className="text-5xl md:text-7xl font-display leading-[0.95] mb-8">
              Commençons<br />Votre <span className="text-brand-gold">Parcours</span>
            </h2>
            <p className="text-brand-white/50 font-light leading-relaxed mb-12 max-w-md">
              Prêt(e) à faire le premier pas ? Contactez-nous et nous vous réserverons votre séance d'introduction gratuite. 
              Pas de pression — juste une conversation sur vos objectifs.
            </p>

            <div className="space-y-8 mb-12">
              {contactInfo.map((info) => (
                <div key={info.label} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-gold/10 flex items-center justify-center text-brand-gold">
                    {info.icon}
                  </div>
                  <div>
                    <div className="font-condensed text-[10px] tracking-widest text-brand-white/20 uppercase mb-1">{info.label}</div>
                    <div className="text-lg font-condensed tracking-widest">{info.val}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-4">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 bg-white/5 border border-white/5 flex items-center justify-center text-brand-white/40 hover:bg-brand-gold hover:text-brand-black hover:border-brand-gold transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-brand-black p-10 border border-white/5"
          >
            <div className="flex items-center gap-3 mb-8">
              <span className="font-condensed text-xs font-bold tracking-[0.2em] text-brand-gold uppercase">
                Envoyer un message
              </span>
              <div className="flex-1 h-[1px] bg-white/5" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase">Prénom</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-brand-dark border border-white/5 p-4 text-sm outline-none focus:border-brand-gold transition-colors"
                    value={formData.firstName}
                    onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase">Nom</label>
                  <input
                    required
                    type="text"
                    className="w-full bg-brand-dark border border-white/5 p-4 text-sm outline-none focus:border-brand-gold transition-colors"
                    value={formData.lastName}
                    onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase">Email</label>
                <input
                  required
                  type="email"
                  className="w-full bg-brand-dark border border-white/5 p-4 text-sm outline-none focus:border-brand-gold transition-colors"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase">Intéressé(e) par</label>
                <select
                  className="w-full bg-brand-dark border border-white/5 p-4 text-sm outline-none focus:border-brand-gold transition-colors appearance-none"
                  value={formData.objective}
                  onChange={e => setFormData({ ...formData, objective: e.target.value })}
                >
                  <option>Sélectionnez un service</option>
                  <option>Coaching en Studio</option>
                  <option>Coaching à Domicile</option>
                  <option>Coaching en Entreprise</option>
                  <option>Cours Collectifs</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase">Votre Message</label>
                <textarea
                  rows={4}
                  className="w-full bg-brand-dark border border-white/5 p-4 text-sm outline-none focus:border-brand-gold transition-colors resize-none"
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                />
              </div>
              
              <button
                disabled={loading}
                className="w-full py-5 bg-brand-gold text-brand-black font-condensed font-black tracking-widest uppercase hover:bg-brand-gold-light transition-all flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? 'Envoi...' : (
                  <>
                    Envoyer le message <Send size={14} />
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
