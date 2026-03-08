import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart } from 'lucide-react';

import logoImage from '../assets/logo.jpg';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#' },
        { name: 'About Us', href: '#' },
        { name: 'Blog', href: '#' },
        { name: 'Gallery', href: '#' },
        { name: 'Contact Us', href: '#' },
    ];

    return (
        <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'glass-effect py-2 shadow-md' : 'bg-transparent py-2 md:py-4'} ${isOpen ? 'bg-white/90 backdrop-blur-md' : ''}`}>
            <div className="container flex justify-between items-center">
                <div className="flex items-center gap-2">
                    <img
                        src={logoImage}
                        alt="શ્રી જલારામ ગૌ સેવા ટ્રસ્ટ"
                        className="h-12 md:h-16 w-auto object-contain rounded-full shadow-md transition-all duration-300"
                    />
                </div>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="font-semibold text-text-dark hover:text-primary transition-colors"
                        >
                            {link.name}
                        </a>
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
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-lg font-semibold text-text-dark"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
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
