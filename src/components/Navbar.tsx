import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Scissors, User, LogOut, ChevronDown, Calendar } from 'lucide-react';
import { cn } from '../lib/utils';
import Button from './Button';
import { useAuth } from '../lib/AuthContext';
import { auth } from '../lib/firebase';
import { signOut } from 'firebase/auth';
import AuthModal from './AuthModal';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMessage, setAuthModalMessage] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    setIsUserMenuOpen(false);
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
    ...(user ? [{ name: 'My Bookings', path: '/my-bookings' }] : []),
    ...(user?.email && ['kumarshubh8750@gmail.com'].includes(user.email.toLowerCase()) ? [{ name: 'Admin', path: '/admin' }] : []),
  ];

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-500',
        isScrolled ? 'glass py-4' : 'bg-transparent py-6'
      )}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 border border-gold flex items-center justify-center rounded-sm rotate-45 group-hover:rotate-0 transition-transform duration-500 bg-luxury-black">
            <Scissors className="w-5 h-5 text-gold -rotate-45 group-hover:rotate-0 transition-transform duration-500" />
          </div>
          <span className="text-2xl font-serif tracking-tighter uppercase gold-text-gradient font-bold">
            Aureum
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                'text-sm uppercase tracking-widest transition-colors relative group',
                location.pathname === link.path ? 'text-gold' : 'text-gray-400 hover:text-white'
              )}
            >
              {link.name}
              <span className={cn(
                'absolute -bottom-1 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full',
                location.pathname === link.path && 'w-full'
              )} />
            </Link>
          ))}

          <div className="flex items-center space-x-6">
            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-3 text-gold hover:text-white transition-colors group"
                >
                  <div className="w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center bg-gold/10 overflow-hidden">
                    <User size={16} />
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] font-bold max-w-[100px] truncate">
                    {user.displayName || 'Client'}
                  </span>
                  <ChevronDown size={14} className={cn('transition-transform', isUserMenuOpen && 'rotate-180')} />
                </button>

                <AnimatePresence>
                  {isUserMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute right-0 mt-4 w-48 glass border border-gold/20 p-2 shadow-xl"
                    >
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-red-400 transition-colors text-xs uppercase tracking-widest font-bold"
                      >
                        <LogOut size={16} />
                        <span>Logout</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <button 
                onClick={() => setIsAuthModalOpen(true)}
                className="text-xs uppercase tracking-[0.2em] font-bold text-gray-400 hover:text-gold transition-colors"
              >
                Sign In
              </button>
            )}

            <Button 
              size="sm" 
              onClick={() => {
                if (!user) {
                  setAuthModalMessage('First sign up then booking luxury experience will be possible');
                  setIsAuthModalOpen(true);
                } else {
                  navigate('/services');
                }
              }}
            >
              Book Now
            </Button>
          </div>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gold p-2"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => {
          setIsAuthModalOpen(false);
          setAuthModalMessage('');
        }} 
        message={authModalMessage}
      />

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[72px] bg-luxury-black z-40 md:hidden flex flex-col items-center justify-center space-y-8 p-6"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  'text-2xl font-serif uppercase tracking-widest',
                  location.pathname === link.path ? 'text-gold' : 'text-white'
                )}
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex flex-col items-center space-y-6 w-full max-w-xs pt-8 border-t border-gold/10">
              {user ? (
                <div className="flex flex-col items-center space-y-6 w-full">
                  <button
                    onClick={handleLogout}
                    className="text-gray-400 uppercase tracking-widest font-bold text-xl flex items-center space-x-3"
                  >
                    <LogOut size={20} />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsOpen(false);
                    setIsAuthModalOpen(true);
                  }}
                  className="text-gold uppercase tracking-widest font-bold text-xl"
                >
                  Sign In
                </button>
              )}

              <Button 
                size="lg" 
                className="w-full"
                onClick={() => {
                  setIsOpen(false);
                  if (!user) {
                    setAuthModalMessage('First sign up then booking luxury experience will be possible');
                    setIsAuthModalOpen(true);
                  } else {
                    navigate('/services');
                  }
                }}
              >
                Book Appointment
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
