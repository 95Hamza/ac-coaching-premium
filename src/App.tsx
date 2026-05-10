import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/layout/Navbar';
import Hero from './components/home/Hero';
import About from './components/home/About';
import Services from './components/home/Services';
import Planning from './components/home/Planning';
import Pricing from './components/home/Pricing';
import Contact from './components/home/Contact';
import BookingModal from './components/home/BookingModal';
import { useAuth } from './hooks/useAuth';

function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <main className="relative">
      <Hero onOpenBooking={() => setIsBookingOpen(true)} />
      <About />
      <Services />
      <Planning />
      <Pricing />
      <Contact />
      
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </main>
  );
}

export default function App() {
  const { loading } = useAuth();

  if (loading) {
    return (
      <div className="h-screen w-screen bg-brand-black flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-brand-gold border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen bg-brand-black text-brand-white selection:bg-brand-gold selection:text-brand-black">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          {/* Future routes for Profile and Admin can go here */}
        </Routes>
        
        <footer className="py-12 border-t border-white/5 text-center text-brand-white/40 font-condensed text-xs tracking-widest uppercase">
          <p>© {new Date().getFullYear()} AC COACHING — ANTOINE CHAPUT. TOUS DROITS RÉSERVÉS.</p>
        </footer>

        <Toaster position="bottom-right" toastOptions={{
          style: {
            background: '#111',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)'
          }
        }} />
      </div>
    </Router>
  );
}
