"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { WashingMachine, Menu, X, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../ui/Button';
import { useSession, signOut } from 'next-auth/react';
import { usePathname } from 'next/navigation';

const Navbar = () => {
  const { data: session, status } = useSession();
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  // Don't show navbar on admin pages - moved after hooks to prevent React error
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'Paano \'to?', href: '/#how-it-works' },
    { name: 'Presyo', href: '/#pricing' },
  ];

  // Only show Admin/Dashboard if authenticated as admin
  if (session?.user && (session.user as any).role === 'admin') {
    navLinks.push({ name: 'Dashboard', href: '/admin' });
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${
      isScrolled 
        ? 'bg-white/90 backdrop-blur-xl shadow-lg py-3 border-b border-black/5' 
        : 'bg-white/40 backdrop-blur-md py-5 border-b border-white/10'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 relative z-[60]">
            <div className="bg-primary p-2 rounded-xl shadow-lg shadow-primary/20">
              <WashingMachine className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-gray-900">
              Laundro<span className="text-primary">Link</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name}
                href={link.href} 
                className="relative text-gray-700 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
            
            <div className="flex items-center gap-4 ml-4">
              {status === 'authenticated' ? (
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => signOut()}
                    className="text-gray-500 hover:text-red-500 font-bold text-[10px] uppercase tracking-widest transition-colors"
                  >
                    Logout
                  </button>
                  <Link href="/book">
                    <Button size="sm" className="px-8 font-black shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
                      Pa-Book Na!
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-6">
                  <Link href="/login" className="text-gray-700 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest">
                    Login
                  </Link>
                  <Link href="/book">
                    <Button size="sm" className="px-8 font-black shadow-lg shadow-primary/25 hover:scale-105 transition-transform">
                      Pa-Book Na!
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center relative z-[60]">
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`p-3 rounded-2xl transition-all duration-300 ${isMobileMenuOpen ? 'bg-primary text-white scale-110 rotate-90' : 'bg-gray-100 text-gray-600'}`}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Premium Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-0 z-50 bg-white/95 backdrop-blur-2xl flex flex-col justify-center px-8 h-screen"
          >
            <div className="space-y-8 flex flex-col items-center text-center">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + (i * 0.1) }}
                >
                  <Link 
                    href={link.href} 
                    className="text-4xl font-black text-gray-900 tracking-tighter hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="w-full pt-8"
              >
                <Link href="/book" onClick={() => setIsMobileMenuOpen(false)}>
                  <Button className="w-full py-6 text-xl font-black rounded-3xl shadow-2xl shadow-primary/20 bg-primary">
                    Pa-Book Na!
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="w-full flex flex-col gap-4 mt-4"
              >
                {status === 'authenticated' ? (
                  <button 
                    onClick={() => { signOut(); setIsMobileMenuOpen(false); }}
                    className="text-slate-400 font-black text-sm uppercase tracking-widest py-4 bg-slate-50 rounded-2xl border border-slate-100"
                  >
                    Logout System
                  </button>
                ) : (
                  <Link 
                    href="/login" 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-slate-900 font-black text-sm uppercase tracking-widest py-4 bg-slate-50 rounded-2xl border border-slate-100"
                  >
                    Staff Login
                  </Link>
                )}
              </motion.div>
            </div>

            {/* Decorative element for mobile menu */}
            <div className="absolute bottom-12 left-0 w-full text-center text-[10px] font-black uppercase tracking-[0.5em] text-gray-300 pointer-events-none">
              LaundroLink Premium ✨
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
