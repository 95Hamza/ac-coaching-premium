import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { collection, query, orderBy, onSnapshot, Timestamp } from 'firebase/firestore';
import { db, auth } from '../../lib/firebase';
import { CourseSession } from '../../types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { cn } from '../../lib/utils';
import { BookingService } from '../../services/BookingService';
import toast from 'react-hot-toast';

export default function Planning() {
  const [sessions, setSessions] = useState<CourseSession[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'sessions'),
      orderBy('startTime', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snap) => {
      const data = snap.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as CourseSession[];
      setSessions(data);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleBook = async (session: CourseSession) => {
    if (!auth.currentUser) {
      toast.error("Veuillez vous connecter pour réserver.");
      return;
    }

    try {
      await BookingService.bookSession(auth.currentUser.uid, session.id);
      toast.success("Réservation confirmée !");
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <section id="planning" className="py-24 md:py-40 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-10 h-[1px] bg-brand-gold" />
            <span className="font-condensed text-xs font-bold tracking-[0.4em] text-brand-gold uppercase">
              Le Planning
            </span>
            <div className="w-10 h-[1px] bg-brand-gold" />
          </div>
          <h2 className="text-5xl md:text-7xl font-display leading-[0.95]">
            Vos <span className="text-brand-gold">Prochains</span> Cours
          </h2>
        </div>

        {loading ? (
          <div className="flex justify-center p-20">
            <div className="w-10 h-10 border-2 border-brand-gold border-t-transparent rounded-full animate-spin" />
          </div>
        ) : sessions.length === 0 ? (
          <div className="text-center p-20 border border-white/5 bg-brand-dark rounded-xl">
             <p className="font-condensed text-brand-white/40 tracking-widest uppercase mb-6">
               Aucun cours planifié pour le moment.
             </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessions.map((session, i) => {
              const startsAt = (session.startTime as Timestamp).toDate();
              const isFull = session.attendees.length >= (session.maxCapacity || 8);
              const isAlreadyBooked = auth.currentUser && session.attendees.includes(auth.currentUser.uid);

              return (
                <motion.div
                  key={session.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={cn(
                    "bg-white/5 p-6 border-l-2 flex flex-col justify-between min-h-[160px] group transition-all",
                    isFull ? "border-white/20 opacity-50" : "border-brand-gold"
                  )}
                >
                  <div>
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-brand-gold font-condensed text-xs font-bold tracking-widest">
                         {format(startsAt, "HH:mm")} — {format(new Date(startsAt.getTime() + 3600000), "HH:mm")}
                       </span>
                       <span className="text-[10px] bg-white/5 px-2 py-1 uppercase tracking-tighter text-brand-white/40">
                         {format(startsAt, "dd MMM", { locale: fr })}
                       </span>
                    </div>
                    <h3 className="text-2xl font-black italic uppercase leading-none tracking-tight group-hover:text-brand-gold transition-colors">
                      {session.title}
                    </h3>
                  </div>

                  <div className="flex justify-between items-end mt-6">
                    <div className="text-[10px] text-brand-white/40 font-bold uppercase tracking-widest">
                       Coach: {session.instructor || 'Antoine'}
                    </div>

                    {isAlreadyBooked ? (
                      <span className="text-[10px] bg-green-500/20 text-green-500 px-3 py-1 font-black uppercase italic">
                        INSCRIT
                      </span>
                    ) : isFull ? (
                      <span className="text-[10px] bg-red-500/20 text-red-500 px-3 py-1 font-black uppercase italic border border-red-500/20">
                        COMPLET
                      </span>
                    ) : (
                      <button
                        onClick={() => handleBook(session)}
                        className="text-[10px] bg-brand-gold text-brand-black px-4 py-1.5 font-black uppercase italic hover:bg-brand-white transition-colors"
                      >
                        RÉSERVER ({session.attendees.length}/{session.maxCapacity || 8})
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
