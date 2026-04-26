import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Mail, Lock, User, Loader2 } from 'lucide-react';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth } from '../lib/firebase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
  message?: string;
}

export default function AuthModal({ isOpen, onClose, onSuccess, message }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: ''
  });

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError('');
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    
    try {
      await signInWithPopup(auth, provider);
      onSuccess?.();
      onClose();
    } catch (err: any) {
      console.error('Google Auth Error:', err);
      let friendlyMessage = 'Google Sign-In failed.';
      
      if (err.code === 'auth/popup-blocked') {
        friendlyMessage = 'Popup was blocked by your browser. Please allow popups for this site.';
        setError(friendlyMessage);
      } else if (err.code === 'auth/cancelled-popup-request' || err.code === 'auth/popup-closed-by-user') {
        // Silent handle - user just closed the popup
        setError('');
      } else if (err.code === 'auth/unauthorized-domain') {
        friendlyMessage = `Domain not authorized. Please add "${window.location.hostname}" to Authorized Domains in Firebase Console.`;
        setError(friendlyMessage);
      } else if (err.code === 'auth/operation-not-allowed') {
        friendlyMessage = 'Google provider is not enabled in Firebase Console.';
        setError(friendlyMessage);
      } else if (err.code === 'auth/invalid-credential') {
        friendlyMessage = 'Authentication failed. This typically means your Firebase configuration is incorrect or the "Authorized Domains" for your project do not include this app\'s domain. \n\nPlease verify: \n1. Your apiKey and appId match your Firebase project. \n2. This domain is added to "Authorized domains" in your Firebase Auth settings.';
        setError(friendlyMessage);
      } else {
        friendlyMessage = `Error: ${err.code || err.message}`;
        setError(friendlyMessage);
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    if (!formData.email) {
      setError('Please enter your email address first to reset your password.');
      return;
    }
    
    setLoading(true);
    setError('');
    try {
      await sendPasswordResetEmail(auth, formData.email);
      setError('Password reset email sent! Please check your inbox.');
    } catch (err: any) {
      console.error('Reset Password Error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    
    setLoading(true);
    setError('');

    // Increased timeout for slow cold starts
    const startTime = Date.now();
    const timeoutId = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (elapsed > 20000) {
        setError('The authentication request is taking longer than usual. This often happens if "Email/Password" sign-in hasn\'t been enabled in your Firebase Console (Authentication > Sign-in method). Please verify your console settings if this persists.');
        setLoading(false);
        clearInterval(timeoutId);
      }
    }, 1000);

    try {
      console.log('Attempting auth with Project:', auth.app.options.projectId);
      if (isLogin) {
        await signInWithEmailAndPassword(auth, formData.email.trim(), formData.password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, formData.email.trim(), formData.password);
        // We can try to update profile but we don't necessarily need to block the whole UI if it's slow
        updateProfile(userCredential.user, { displayName: formData.name })
          .then(() => userCredential.user.reload())
          .catch(updateErr => console.warn('Profile update failed but user was created:', updateErr));
      }
      clearInterval(timeoutId);
      onSuccess?.();
      onClose();
    } catch (err: any) {
      clearInterval(timeoutId);
      console.error('Auth Error:', err);
      let friendlyMessage = err.message;
      
      if (err.code === 'auth/operation-not-allowed') {
        friendlyMessage = 'Email/Password sign-in is not enabled in Firebase Console. Please enable it in Authentication > Sign-in method.';
      } else if (err.code === 'auth/invalid-credential') {
        friendlyMessage = 'Incorrect credentials or auth method disabled. (Error Code: auth/invalid-credential). Ensure "Email/Password" is enabled and your password is correct.';
      } else if (err.code === 'auth/user-not-found') {
        friendlyMessage = 'No account found with this email. Please sign up first.';
      } else if (err.code === 'auth/wrong-password') {
        friendlyMessage = 'Incorrect password. Please try again.';
      } else if (err.code === 'auth/email-already-in-use') {
        friendlyMessage = 'This email is already registered. Please sign in instead.';
      } else if (err.code === 'auth/weak-password') {
        friendlyMessage = 'Password should be at least 6 characters.';
      } else if (err.code === 'auth/network-request-failed') {
        friendlyMessage = 'Network error. Please check your connection.';
      } else if (err.code === 'auth/too-many-requests') {
        friendlyMessage = 'Too many failed attempts. Please try again later.';
      } else {
        friendlyMessage = `Error [${err.code}]: ${err.message}`;
      }
      
      setError(friendlyMessage);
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
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md glass border border-gold/20 p-8"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-500 hover:text-gold transition-colors"
            >
              <X size={24} />
            </button>

            {message && (
              <div className="mb-6 p-4 bg-gold/10 border border-gold/30 gold-text-gradient text-xs uppercase tracking-widest font-bold text-center">
                {message}
              </div>
            )}

            <h2 className="text-3xl font-serif italic mb-2 gold-text-gradient">
              {isLogin ? 'Sign In' : 'Create Account'}
            </h2>
            <p className="text-gray-400 text-sm mb-8">
              {isLogin 
                ? 'Sign in to access your bookings. If you haven\'t registered yet, please create an account.' 
                : 'Create your luxury account to start booking services.'}
            </p>

            {error && (
              <div className="mb-6 p-3 bg-red-500/10 border border-red-500/20 text-red-500 text-xs text-center flex flex-col items-center">
                <p>{error}</p>
                <button 
                  onClick={() => setError('')} 
                  className="mt-2 text-[10px] uppercase underline tracking-widest font-bold hover:text-white transition-colors"
                >
                  Clear & Retry
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {!isLogin && (
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    className="w-full bg-luxury-black/50 border border-gold/10 px-10 py-3 text-white text-sm focus:border-gold/50 outline-none transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              )}

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  className="w-full bg-luxury-black/50 border border-gold/10 px-10 py-3 text-white text-sm focus:border-gold/50 outline-none transition-all"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gold/50" size={18} />
                <input
                  type="password"
                  required
                  placeholder="Password"
                  className="w-full bg-luxury-black/50 border border-gold/10 px-10 py-3 text-white text-sm focus:border-gold/50 outline-none transition-all"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    className="text-[10px] uppercase tracking-widest text-gold/60 hover:text-gold transition-colors font-bold"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading || googleLoading}
                className="w-full bg-gold hover:bg-white text-luxury-black font-bold py-4 transition-colors relative flex items-center justify-center space-x-2 mt-6"
              >
                {(loading || googleLoading) && <Loader2 className="animate-spin" size={18} />}
                <span>{isLogin ? 'Sign In' : 'Sign Up'}</span>
              </button>
            </form>

            <div className="mt-6 flex items-center space-x-4">
              <div className="flex-1 h-[1px] bg-gold/10"></div>
              <span className="text-[10px] text-gray-500 uppercase tracking-widest">or continue with</span>
              <div className="flex-1 h-[1px] bg-gold/10"></div>
            </div>

            <button
              onClick={handleGoogleSignIn}
              disabled={loading || googleLoading}
              className="w-full mt-6 bg-white/5 hover:bg-white/10 border border-gold/20 text-white font-bold py-4 transition-colors flex items-center justify-center space-x-3 group"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span className="text-sm">Sign in with Google</span>
            </button>

            <div className="mt-8 pt-8 border-t border-gold/10 text-center">
              <p className="text-gray-400 text-sm">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-gold hover:underline font-bold transition-all"
                >
                  {isLogin ? 'Create Account' : 'Sign In'}
                </button>
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
