import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp, query, where, getDocs, orderBy } from 'firebase/firestore';

export interface BookingData {
  serviceId: string;
  serviceName: string;
  userId: string;
  userEmail: string;
  userName: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  price: string;
}

export const createBooking = async (booking: Omit<BookingData, 'status'>) => {
  try {
    const docRef = await addDoc(collection(db, 'bookings'), {
      ...booking,
      status: 'pending',
      createdAt: serverTimestamp()
    });
    return docRef.id;
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
};

export const getUserBookings = async (userId: string) => {
  try {
    const q = query(
      collection(db, 'bookings'),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error('Error getting bookings:', error);
    throw error;
  }
};
