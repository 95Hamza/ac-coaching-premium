import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc, Timestamp, getDocs, deleteDoc } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { addDays, setHours, setMinutes, startOfTomorrow } from 'date-fns';

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const SESSIONS = [
  { title: 'Full Body HIIT', type: 'HIIT', hour: 19, minute: 0, daysOffset: 1 },
  { title: 'Cardio & Mobilité', type: 'Cardio', hour: 7, minute: 30, daysOffset: 2 },
  { title: 'Strength & Conditioning', type: 'Strength', hour: 18, minute: 30, daysOffset: 4 },
  { title: 'Bootcamp Weekend', type: 'Bootcamp', hour: 9, minute: 0, daysOffset: 5 },
  { title: 'Full Body HIIT', type: 'HIIT', hour: 19, minute: 0, daysOffset: 8 },
];

async function seed() {
  console.log('Seeding sessions...');
  const colRef = collection(db, 'sessions');

  // Clear existing (optional)
  const existing = await getDocs(colRef);
  for (const doc of existing.docs) {
    await deleteDoc(doc.ref);
  }

  const tomorrow = startOfTomorrow();

  for (const s of SESSIONS) {
    const startTime = setMinutes(setHours(addDays(tomorrow, s.daysOffset), s.hour), s.minute);
    const endTime = addDays(startTime, 0); 
    // endTime is 1 hour later
    const end = new Date(startTime.getTime() + 60 * 60 * 1000);

    await addDoc(colRef, {
      title: s.title,
      type: s.type,
      startTime: Timestamp.fromDate(startTime),
      endTime: Timestamp.fromDate(end),
      maxCapacity: 8,
      attendees: [],
      instructor: 'Antoine Chaput'
    });
  }

  console.log('Done!');
  process.exit(0);
}

seed().catch(console.error);
