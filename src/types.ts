export type UserRole = 'user' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  credits: number;
  role: UserRole;
  phone?: string;
  createdAt: string;
}

export type SessionType = 'HIIT' | 'Strength' | 'Cardio' | 'Bootcamp';

export interface CourseSession {
  id: string;
  title: string;
  type: SessionType;
  startTime: any; // Firestore Timestamp
  endTime: any;   // Firestore Timestamp
  maxCapacity: number;
  attendees: string[]; // Array of UIDs
  instructor: string;
}

export type BookingStatus = 'confirmed' | 'cancelled';

export interface Booking {
  id?: string;
  sessionId: string;
  userId: string;
  status: BookingStatus;
  createdAt: any;
}

export type TrialStatus = 'pending' | 'contacted' | 'completed';

export interface TrialRequest {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  objective: string;
  message?: string;
  status: TrialStatus;
  createdAt: any;
}
