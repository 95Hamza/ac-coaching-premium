import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { TrialRequest } from '../types';

export class TrialService {
  static async requestTrial(data: Omit<TrialRequest, 'id' | 'status' | 'createdAt'>) {
    const colRef = collection(db, 'trial_requests');
    return addDoc(colRef, {
      ...data,
      status: 'pending',
      createdAt: serverTimestamp()
    });
  }
}
