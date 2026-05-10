import {
  collection,
  doc,
  runTransaction,
  serverTimestamp,
  query,
  where,
  getDocs,
  Timestamp
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { CourseSession, Booking } from '../types';

export class BookingService {
  /**
   * Book a session for a user
   */
  static async bookSession(userId: string, sessionId: string) {
    const userRef = doc(db, 'users', userId);
    const sessionRef = doc(db, 'sessions', sessionId);
    const bookingRef = doc(collection(db, 'bookings'));

    return runTransaction(db, async (transaction) => {
      const userSnap = await transaction.get(userRef);
      const sessionSnap = await transaction.get(sessionRef);

      if (!userSnap.exists() || !sessionSnap.exists()) {
        throw new Error("User or Session not found");
      }

      const userData = userSnap.data();
      const sessionData = sessionSnap.data() as CourseSession;

      // 1. Check credits
      if (userData.credits <= 0) {
        throw new Error("Crédits insuffisants. Veuillez recharger votre compte.");
      }

      // 2. Check capacity
      if (sessionData.attendees.length >= (sessionData.maxCapacity || 8)) {
        throw new Error("Ce cours est complet (max 8 personnes).");
      }

      // 3. Check if already booked
      if (sessionData.attendees.includes(userId)) {
        throw new Error("Vous êtes déjà inscrit à ce cours.");
      }

      // 4. Perform updates
      transaction.update(userRef, {
        credits: userData.credits - 1
      });

      transaction.update(sessionRef, {
        attendees: [...sessionData.attendees, userId]
      });

      transaction.set(bookingRef, {
        userId,
        sessionId,
        status: 'confirmed',
        createdAt: serverTimestamp()
      });

      return { success: true };
    });
  }

  /**
   * Cancel a booking
   */
  static async cancelBooking(userId: string, sessionId: string, bookingId: string) {
    const userRef = doc(db, 'users', userId);
    const sessionRef = doc(db, 'sessions', sessionId);
    const bookingRef = doc(db, 'bookings', bookingId);

    return runTransaction(db, async (transaction) => {
      const userSnap = await transaction.get(userRef);
      const sessionSnap = await transaction.get(sessionRef);
      const bookingSnap = await transaction.get(bookingRef);

      if (!userSnap.exists() || !sessionSnap.exists() || !bookingSnap.exists()) {
        throw new Error("Record missing");
      }

      const sessionData = sessionSnap.data() as CourseSession;
      const bookingData = bookingSnap.data() as Booking;

      if (bookingData.status === 'cancelled') {
        throw new Error("Réservation déjà annulée.");
      }

      // Check 24h rule
      const now = new Date();
      const sessionStart = sessionData.startTime.toDate();
      const diffMs = sessionStart.getTime() - now.getTime();
      const diffHours = diffMs / (1000 * 60 * 60);

      const shouldRefund = diffHours >= 24;

      // Update Session attendees
      transaction.update(sessionRef, {
        attendees: sessionData.attendees.filter(id => id !== userId)
      });

      // Update Booking status
      transaction.update(bookingRef, {
        status: 'cancelled',
        cancelledAt: serverTimestamp(),
        refunded: shouldRefund
      });

      // Refund credits if 24h rule met
      if (shouldRefund) {
        transaction.update(userRef, {
          credits: userSnap.data()?.credits + 1
        });
      }

      return { success: true, refunded: shouldRefund };
    });
  }
}
