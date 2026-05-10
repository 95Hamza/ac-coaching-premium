import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronDown, User, LogOut } from 'lucide-react';
import { cn } from '../../lib/utils';
import { auth } from '../../lib/firebase';
import { signOut } from 'firebase/auth';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState(auth.currentUser);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    const unsubscribe = auth.onAuthStateChanged((u) => setUser(u));
    return () => {
      window.removeEventListener('scroll', handleScroll);
      unsubscribe();
    };
  }, []);

  const navLinks = [
    { name: 'Accueil', href: '#home' },
    { name: 'À propos', href: '#about' },
    { name: 'Studio', href: '#studio' },
    { name: 'Tarifs', href: '#pricing' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
      isScrolled ? "bg-brand-black/95 backdrop-blur-md border-bottom border-white/5 py-3" : "bg-transparent"
    )}>
      {/* Logo */}
      <a href="#home" className="flex items-center gap-3 group">
        <div className="w-10 h-10 bg-brand-gold flex items-center justify-center rotate-45">
          <div className="-rotate-45 font-black text-brand-black text-xl italic">
            X
          </div>
        </div>
        <span className="font-display text-2xl font-bold tracking-tighter uppercase italic text-brand-white group-hover:text-brand-gold transition-colors">
          AURA<span className="text-brand-gold">STUDIO</span>
        </span>
      </a>

      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="font-condensed text-xs font-bold tracking-[0.2em] text-brand-white/70 hover:text-brand-gold transition-colors uppercase"
          >
            {link.name}
          </a>
        ))}

        {user ? (
          <div className="flex items-center gap-4">
            <a href="/profile" className="flex items-center gap-2 text-brand-white hover:text-brand-gold transition-colors">
              <User size={16} />
              <span className="font-condensed text-xs font-bold uppercase tracking-widest">Profil</span>
            </a>
            <button onClick={() => signOut(auth)} className="text-brand-white/50 hover:text-red-500 transition-colors">
              <LogOut size={16} />
            </button>
          </div>
        ) : (
          <a
            href="#contact"
            className="px-8 py-2 bg-brand-gold text-brand-black font-condensed font-black text-xs tracking-widest uppercase hover:bg-brand-white transition-all rounded-full"
          >
            Réservation
          </a>
        )}
      </div>

      {/* Mobile Menu Toggle */}
      <button
        className="md:hidden text-brand-white"
        onClick={() => setIsMobileMenuOpen(true)}
      >
        <Menu size={28} />
      </button>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-brand-black flex flex-col items-center justify-center gap-8"
          >
            <button
              className="absolute top-6 right-6 text-brand-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="font-display text-4xl text-brand-white hover:text-brand-gold transition-colors"
              >
                {link.name}
              </a>
            ))}

            {!user && (
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-4 px-10 py-3 bg-brand-gold text-brand-black font-condensed font-bold text-lg tracking-widest uppercase"
              >
                Réserver une séance
              </a>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
