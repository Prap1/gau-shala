import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

import logoImage from '../assets/logo.jpg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu when route changes
    useEffect(() => {
        setIsOpen(false);
    }, [location.pathname]);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Blog', path: '/blog' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact Us', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-effect py-2 shadow-md' : 'bg-transparent py-2 md:py-4'} ${isOpen ? 'bg-white/90 backdrop-blur-md' : ''}`}>
            <div className="container flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <Link to="/">
                        <img
                            src={logoImage}
                            alt="શ્રી જલારામ ગૌ સેવા ટ્રસ્ટ"
                            className="h-12 md:h-16 w-auto object-contain rounded-full shadow-md transition-all duration-300 hover:scale-105"
                        />
                    </Link>
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`font-semibold transition-colors ${isActive(link.path) ? 'text-primary' : 'text-text-dark hover:text-primary'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-primary text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-primary-hover transition-colors"
                    >
                        Donate Now
                    </motion.button>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-text-dark" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden glass-effect border-t border-glass-border overflow-hidden absolute top-full left-0 w-full shadow-lg"
                    >
                        <div className="container py-6 flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`text-lg font-semibold ${isActive(link.path) ? 'text-primary' : 'text-text-dark'}`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <button className="bg-primary text-white px-6 py-3 rounded-full font-bold shadow-lg mt-2">
                                Donate Now
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx>{`
        nav {
          height: ${scrolled ? '60px' : '80px'};
          display: flex;
          align-items: center;
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
