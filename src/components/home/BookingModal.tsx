import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2, Mail, Phone, User, Target, MessageSquare, LogIn, ChevronDown } from 'lucide-react';
import { auth } from '../../lib/firebase';
import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { TrialService } from '../../services/TrialService';
import toast from 'react-hot-toast';
import { useAuth } from '../../hooks/useAuth';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const { user } = useAuth();
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    objective: 'Sélectionnez votre objectif',
    message: ''
  });

  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success("Connecté avec succès !");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.objective === 'Sélectionnez votre objectif') {
      toast.error("Veuillez sélectionner un objectif.");
      return;
    }

    setLoading(true);
    try {
      await TrialService.requestTrial(formData);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          objective: 'Sélectionnez votre objectif',
          message: ''
        });
      }, 3000);
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-brand-black/90 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-brand-dark border border-white/10 p-8 md:p-12 overflow-y-auto max-h-[90vh]"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-brand-white/40 hover:text-brand-white transition-colors"
            >
              <X size={24} />
            </button>

            {isSuccess ? (
              <div className="py-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-20 h-20 bg-brand-gold rounded-full flex items-center justify-center mx-auto mb-8"
                >
                  <CheckCircle2 size={40} className="text-brand-black" />
                </motion.div>
                <h2 className="text-4xl font-display mb-4 italic tracking-widest text-brand-gold">C'est Réservé !</h2>
                <p className="text-brand-white/60 font-light max-w-sm mx-auto">
                  Nous vous recontacterons sous 24h pour confirmer votre séance découverte. Préparez-vous à vous transformer.
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-[1px] bg-brand-gold" />
                  <span className="font-condensed text-xs font-bold tracking-[0.4em] text-brand-gold uppercase">
                    Séance découverte offerte
                  </span>
                </div>
                
                <h2 className="text-5xl md:text-6xl font-display leading-[0.9] mb-4">
                  Réservez<br />Votre <span className="text-brand-gold">Séance</span>
                </h2>
                <p className="text-brand-white/40 font-light mb-10 text-sm">
                  Sans engagement. Juste des résultats. Nous vous recontactons sous 24h.
                </p>

                {!user && (
                    <div className="mb-10 p-6 bg-brand-gold/5 border border-brand-gold/20 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <div className="font-condensed text-xs font-bold tracking-widest text-brand-gold uppercase mb-1">
                                Déjà client ?
                            </div>
                            <p className="text-brand-white/40 text-xs">Connectez-vous pour gérer vos séances existantes.</p>
                        </div>
                        <button 
                            onClick={handleGoogleLogin}
                            className="flex items-center gap-2 px-6 py-2 bg-brand-gold text-brand-black font-condensed font-bold text-xs tracking-widest uppercase hover:bg-brand-gold-light transition-all"
                        >
                            <LogIn size={14} />
                            Se Connecter
                        </button>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase pl-1">Prénom</label>
                    <div className="relative">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                      <input
                        required
                        type="text"
                        placeholder="Jean"
                        className="w-full bg-brand-black border border-white/5 p-4 pl-12 text-sm outline-none focus:border-brand-gold transition-colors"
                        value={formData.firstName}
                        onChange={e => setFormData({ ...formData, firstName: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase pl-1">Nom</label>
                    <div className="relative">
                      <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                      <input
                        required
                        type="text"
                        placeholder="Dupont"
                        className="w-full bg-brand-black border border-white/5 p-4 pl-12 text-sm outline-none focus:border-brand-gold transition-colors"
                        value={formData.lastName}
                        onChange={e => setFormData({ ...formData, lastName: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase pl-1">Email</label>
                    <div className="relative">
                      <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                      <input
                        required
                        type="email"
                        placeholder="vous@email.com"
                        className="w-full bg-brand-black border border-white/5 p-4 pl-12 text-sm outline-none focus:border-brand-gold transition-colors"
                        value={formData.email}
                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase pl-1">Téléphone</label>
                    <div className="relative">
                      <Phone size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50" />
                      <input
                        required
                        type="tel"
                        placeholder="+33 6 12 34 56 78"
                        className="w-full bg-brand-black border border-white/5 p-4 pl-12 text-sm outline-none focus:border-brand-gold transition-colors"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase pl-1">Votre Objectif</label>
                    <div className="relative">
                      <Target size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/50 z-10" />
                      <select
                        required
                        className="w-full bg-brand-black border border-white/5 p-4 pl-12 text-sm outline-none focus:border-brand-gold transition-colors appearance-none"
                        value={formData.objective}
                        onChange={e => setFormData({ ...formData, objective: e.target.value })}
                      >
                        <option disabled>Sélectionnez votre objectif</option>
                        <option>Perte de poids</option>
                        <option>Prise de muscle</option>
                        <option>Performance sportive</option>
                        <option>Rééducation / Mobilité</option>
                        <option>Forme générale</option>
                      </select>
                      <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none" />
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <label className="font-condensed text-[10px] tracking-widest text-brand-white/40 uppercase pl-1">Message (optionnel)</label>
                    <div className="relative">
                      <MessageSquare size={16} className="absolute left-4 top-4 text-brand-gold/50" />
                      <textarea
                        rows={3}
                        placeholder="Parlez-nous de vos objectifs..."
                        className="w-full bg-brand-black border border-white/5 p-4 pl-12 text-sm outline-none focus:border-brand-gold transition-colors resize-none"
                        value={formData.message}
                        onChange={e => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>
                  </div>
                  
                  <button
                    disabled={loading}
                    type="submit"
                    className="md:col-span-2 mt-4 px-10 py-5 bg-brand-gold text-brand-black font-condensed font-black tracking-[0.2em] uppercase hover:bg-brand-gold-light transition-all transform hover:-translate-y-1 disabled:opacity-50 disabled:translate-y-0"
                  >
                    {loading ? 'Traitement...' : 'Confirmer ma séance offerte →'}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
