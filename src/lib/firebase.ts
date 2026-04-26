import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = firebaseConfig.projectId.includes('gen-lang-client') 
  ? getFirestore(app, (firebaseConfig as any).firestoreDatabaseId)
  : getFirestore(app);

// Critical: Connection test to detect early if Firebase is not reachable
export const testConnection = async () => {
  try {
    await getDocFromServer(doc(db, '_connection_test_', 'ping'));
    console.log('Firebase Connected Successfully');
    return true;
  } catch (error: any) {
    console.error('Firebase Connection Failed:', error);
    if (error.message?.includes('offline')) {
      return 'Offline';
    }
    return error.message || 'Connection Error';
  }
};
